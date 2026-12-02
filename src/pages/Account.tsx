import { useEffect, useState, type FormEvent } from "react"
import { Link, Navigate, useNavigate, useSearchParams } from "react-router-dom"
import { Award, CheckCircle2, Loader2, LogOut, TriangleAlert } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Seo } from "@/components/Seo"
import { safeNext, useAuth } from "@/lib/useAuth"

const field =
  "mt-1.5 w-full rounded-xl border border-gray-200 bg-white px-3.5 py-2.5 text-sm text-brand-heading outline-none focus:border-brand-green focus:ring-2 focus:ring-brand-green/20"

/** The learner's profile: the name printed on their certificates. */
export function Account() {
  const { enabled, loading, user, profile, saveProfile, signOut } = useAuth()
  const [params] = useSearchParams()
  const navigate = useNavigate()
  const next = params.get("next") ? safeNext(params.get("next")) : null
  const firstTime = !profile?.fullName
  const [fullName, setFullName] = useState("")
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [saved, setSaved] = useState(false)

  useEffect(() => {
    if (profile?.fullName) setFullName(profile.fullName)
  }, [profile?.fullName])

  if (!enabled) return <Navigate to="/learning" replace />
  if (!loading && !user) return <Navigate to={`/login?next=${encodeURIComponent("/account")}`} replace />

  const submit = async (e: FormEvent) => {
    e.preventDefault()
    const name = fullName.trim().replace(/\s+/g, " ")
    if (name.length < 2) return setError("Please enter your full name.")
    setBusy(true)
    setError(null)
    setSaved(false)
    try {
      await saveProfile({ fullName: name })
      if (next) navigate(next, { replace: true })
      else setSaved(true)
    } catch (err) {
      setError((err as Error).message)
    } finally {
      setBusy(false)
    }
  }

  return (
    <>
      <Seo title="My account" description="Your AccountingPanda Learning account." path="/account" noIndex />

      <section className="container-px pt-4 pb-4">
        <div className="mx-auto max-w-md rounded-[28px] bg-white px-6 py-10 sm:px-10">
          {loading ? (
            <p className="flex items-center justify-center gap-2 py-10 text-sm text-gray-500">
              <Loader2 className="h-4 w-4 animate-spin" />
              Loading your account…
            </p>
          ) : (
            <>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-bento-mint px-3.5 py-2 text-[13px] font-bold text-bento-forest">
                <Award className="h-4 w-4" />
                Certificate details
              </span>
              <h1 className="mt-4 text-2xl font-bold text-brand-heading sm:text-3xl">
                {firstTime ? "Add your name to start learning" : "My account"}
              </h1>
              <p className="mt-2 text-sm text-gray-500">
                Enter your full name exactly as it should appear on your course e-certificates.
              </p>

              <form onSubmit={submit} className="mt-6 space-y-4">
                <label className="block text-sm font-semibold text-brand-heading">
                  Full name
                  <input
                    type="text"
                    required
                    autoComplete="name"
                    maxLength={80}
                    value={fullName}
                    onChange={(e) => {
                      setFullName(e.target.value)
                      setSaved(false)
                    }}
                    placeholder="e.g. Priya Sharma"
                    className={field}
                  />
                </label>
                <p className="text-xs text-gray-500">
                  Signed in as <span className="font-semibold text-brand-heading">{user?.email}</span>
                </p>

                {error && (
                  <p className="flex items-start gap-2 rounded-xl bg-red-50 px-3.5 py-2.5 text-sm text-red-800" role="alert">
                    <TriangleAlert className="mt-0.5 h-4 w-4 shrink-0" />
                    {error}
                  </p>
                )}
                {saved && (
                  <p className="flex items-center gap-2 text-sm font-medium text-bento-forest" role="status">
                    <CheckCircle2 className="h-4 w-4" />
                    Saved. Your certificates will show this name.
                  </p>
                )}

                <Button type="submit" className="w-full" disabled={busy}>
                  {busy && <Loader2 className="h-4 w-4 animate-spin" />}
                  {firstTime ? "Save and continue" : "Save name"}
                </Button>
              </form>

              <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-gray-100 pt-6 text-sm">
                <Link to="/learning" className="font-semibold text-brand-green hover:underline">
                  Go to courses
                </Link>
                <button
                  type="button"
                  onClick={() => void signOut().then(() => navigate("/learning"))}
                  className="flex items-center gap-1.5 text-gray-500 hover:text-brand-heading"
                >
                  <LogOut className="h-4 w-4" />
                  Sign out
                </button>
              </div>
            </>
          )}
        </div>
      </section>
    </>
  )
}
