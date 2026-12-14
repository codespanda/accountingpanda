import { useCallback, useEffect, useRef, useState } from "react"
import { Bot, CheckCircle2, ExternalLink, Loader2, Pause, Play, RefreshCw, Sparkles, TriangleAlert, XCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const WORKFLOW = "auto-blog-post.yml"

type Run = {
  id: number
  status: string
  conclusion: string | null
  created_at: string
  html_url: string
  event: string
}

type State =
  | { status: "loading" }
  | { status: "ok"; active: boolean; runs: Run[] }
  | { status: "missing" }
  | { status: "error"; message: string }

async function call<T>(token: string, path: string, method = "GET", body?: unknown): Promise<T> {
  const res = await fetch(`https://api.github.com${path}`, {
    method,
    cache: "no-store",
    headers: {
      Accept: "application/vnd.github+json",
      Authorization: `Bearer ${token}`,
      "X-GitHub-Api-Version": "2022-11-28",
      ...(body ? { "Content-Type": "application/json" } : {}),
    },
    body: body ? JSON.stringify(body) : undefined,
  })
  if (!res.ok) {
    let detail = ""
    try {
      detail = ((await res.json()) as { message?: string }).message ?? ""
    } catch {
      // No JSON body.
    }
    const error = new Error(detail || `GitHub ${res.status}`) as Error & { status: number }
    error.status = res.status
    throw error
  }
  return (res.status === 204 ? undefined : await res.json()) as T
}

const when = (iso: string) =>
  new Date(iso).toLocaleString(undefined, { weekday: "short", day: "numeric", month: "short", hour: "numeric", minute: "2-digit" })

function RunStatus({ run }: { run: Run }) {
  if (run.status !== "completed")
    return (
      <span className="inline-flex items-center gap-1 font-semibold text-bento-butter-text">
        <Loader2 className="h-3.5 w-3.5 animate-spin" />
        Writing…
      </span>
    )
  if (run.conclusion === "success")
    return (
      <span className="inline-flex items-center gap-1 font-semibold text-brand-green">
        <CheckCircle2 className="h-3.5 w-3.5" />
        Post scheduled
      </span>
    )
  return (
    <span className="inline-flex items-center gap-1 font-semibold text-red-700">
      <XCircle className="h-3.5 w-3.5" />
      {run.conclusion === "cancelled" ? "Cancelled" : "Failed"}
    </span>
  )
}

/** Blog Studio panel for the Mon/Wed/Fri automatic post workflow: status, recent runs, run now, pause. */
export function AutoPostsPanel({
  token,
  owner,
  repo,
  onPostWritten,
}: {
  token: string
  owner: string
  repo: string
  /** Called when a run finishes, so the post list can be reloaded. */
  onPostWritten: () => void
}) {
  const [state, setState] = useState<State>({ status: "loading" })
  const [busy, setBusy] = useState<"run" | "toggle" | null>(null)
  const [notice, setNotice] = useState<string | null>(null)
  const base = `/repos/${owner}/${repo}/actions/workflows/${WORKFLOW}`

  const load = useCallback(async () => {
    try {
      const [workflow, runs] = await Promise.all([
        call<{ state: string }>(token, base),
        call<{ workflow_runs: Run[] }>(token, `${base}/runs?per_page=5`),
      ])
      setState({ status: "ok", active: workflow.state === "active", runs: runs.workflow_runs })
    } catch (err) {
      const e = err as Error & { status?: number }
      if (e.status === 404) setState({ status: "missing" })
      else if (e.status === 403)
        setState({
          status: "error",
          message: "Your token can't read GitHub Actions. Edit the token and set Actions → Read and write.",
        })
      else setState({ status: "error", message: e.message })
    }
  }, [token, base])

  useEffect(() => {
    void load()
  }, [load])

  // While a run is in progress, check every 20 seconds and reload posts when it ends.
  const running = state.status === "ok" && state.runs.some((r) => r.status !== "completed")
  useEffect(() => {
    if (!running) return
    const id = setInterval(() => void load(), 20000)
    return () => clearInterval(id)
  }, [running, load])
  const wasRunning = useRef(false)
  useEffect(() => {
    if (wasRunning.current && !running) onPostWritten()
    wasRunning.current = running
  }, [running, onPostWritten])

  const runNow = async () => {
    setBusy("run")
    setNotice(null)
    try {
      await call(token, `${base}/dispatches`, "POST", { ref: "main" })
      setNotice("Started. Writing a post takes about 3–6 minutes; it will appear below as Scheduled.")
      setTimeout(() => void load(), 4000)
    } catch (err) {
      setNotice(`Couldn't start it — ${(err as Error).message}`)
    } finally {
      setBusy(null)
    }
  }

  const toggle = async (active: boolean) => {
    setBusy("toggle")
    setNotice(null)
    try {
      await call(token, `${base}/${active ? "disable" : "enable"}`, "PUT")
      await load()
    } catch (err) {
      setNotice(`Couldn't change it — ${(err as Error).message}`)
    } finally {
      setBusy(null)
    }
  }

  return (
    <div className="mx-auto max-w-4xl rounded-[28px] bg-white px-6 py-8 sm:px-10 lg:px-14">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="flex items-center gap-2 text-lg font-bold text-brand-heading">
          <Bot className="h-5 w-5 text-brand-green" />
          Automatic posts
          {state.status === "ok" && (
            <span
              className={cn(
                "rounded-full px-2.5 py-0.5 text-xs font-semibold",
                state.active ? "bg-bento-mint text-bento-forest" : "bg-gray-100 text-gray-600"
              )}
            >
              {state.active ? "On" : "Paused"}
            </span>
          )}
        </h2>
        <div className="flex gap-1.5">
          <Button variant="outline" size="sm" onClick={() => void load()} disabled={state.status === "loading"}>
            <RefreshCw className={cn("h-4 w-4", state.status === "loading" && "animate-spin")} />
            Refresh
          </Button>
          {state.status === "ok" && (
            <>
              <Button variant="outline" size="sm" onClick={() => void toggle(state.active)} disabled={busy !== null}>
                {state.active ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                {state.active ? "Pause" : "Turn on"}
              </Button>
              <Button size="sm" onClick={() => void runNow()} disabled={busy !== null || running}>
                {busy === "run" ? <Loader2 className="h-4 w-4 animate-spin" /> : <Sparkles className="h-4 w-4" />}
                Write a post now
              </Button>
            </>
          )}
        </div>
      </div>

      <p className="mt-2 text-sm leading-relaxed text-gray-600">
        Every <strong>Monday, Wednesday and Friday at 6:00 am IST</strong>, Claude searches for trending accounting, tax and
        compliance news, checks the facts against official sources and writes a post with a cover image. It appears
        below as <strong>Scheduled</strong> and goes live about <strong>4 hours later</strong> — edit or delete it before
        then if anything needs changing.
      </p>

      {notice && <p className="mt-3 rounded-xl bg-brand-bg px-3.5 py-2.5 text-sm text-gray-700">{notice}</p>}

      {state.status === "missing" && (
        <p className="mt-4 flex items-start gap-2 rounded-xl bg-bento-butter px-3.5 py-2.5 text-sm text-bento-butter-text">
          <TriangleAlert className="mt-0.5 h-4 w-4 shrink-0" />
          The automatic post workflow isn't on the main branch yet.
        </p>
      )}
      {state.status === "error" && (
        <p className="mt-4 flex items-start gap-2 rounded-xl bg-red-50 px-3.5 py-2.5 text-sm text-red-800">
          <TriangleAlert className="mt-0.5 h-4 w-4 shrink-0" />
          {state.message}
        </p>
      )}

      {state.status === "ok" && (
        <>
          <h3 className="mt-5 text-sm font-semibold text-brand-heading">Recent runs</h3>
          {state.runs.length === 0 ? (
            <p className="mt-1 text-sm text-gray-500">No runs yet.</p>
          ) : (
            <ul className="mt-2 divide-y divide-gray-100 rounded-xl border border-gray-200 text-sm">
              {state.runs.map((run) => (
                <li key={run.id} className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5">
                  <span className="text-gray-700">
                    {when(run.created_at)}
                    <span className="ml-2 text-xs text-gray-400">{run.event === "schedule" ? "scheduled" : "manual"}</span>
                  </span>
                  <span className="flex items-center gap-3">
                    <RunStatus run={run} />
                    <a
                      href={run.html_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-0.5 text-xs font-semibold text-brand-green hover:underline"
                    >
                      Details
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  </span>
                </li>
              ))}
            </ul>
          )}
          <p className="mt-3 text-xs leading-relaxed text-gray-500">
            Needs an Anthropic API key saved as the repository secret <strong>ANTHROPIC_API_KEY</strong> in{" "}
            <a
              href={`https://github.com/${owner}/${repo}/settings/secrets/actions`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-0.5 font-semibold text-brand-green hover:underline"
            >
              GitHub → Settings → Secrets → Actions
              <ExternalLink className="h-3 w-3" />
            </a>
            . A failed run usually means the key is missing or out of credit — open Details to see why.
          </p>
        </>
      )}
    </div>
  )
}
