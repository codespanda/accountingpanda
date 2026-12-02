import { useEffect, useState, type FormEvent } from "react"
import { Link, Navigate, useNavigate, useSearchParams } from "react-router-dom"
import { CheckCircle2, Loader2, LogIn, MailCheck, TriangleAlert, UserPlus } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Seo } from "@/components/Seo"
import { safeNext, useAuth } from "@/lib/useAuth"
import { cn } from "@/lib/utils"

type Mode = "signin" | "signup" | "forgot"

const field =
  "mt-1.5 w-full rounded-xl border border-gray-200 bg-white px-3.5 py-2.5 text-sm text-brand-heading outline-none focus:border-brand-green focus:ring-2 focus:ring-brand-green/20"

const MIN_PASSWORD = 8

/** Sign in, create an account, or reset a forgotten password. */
export function Login() {
  const { enabled, loading, user, profile, linkError, signIn, signUp, sendPasswordReset } = useAuth()
  const [params] = useSearchParams()
  const navigate = useNavigate()
  const next = safeNext(params.get("next"))
  const [mode, setMode] = useState<Mode>(params.get("mode") === "signup" ? "signup" : "signin")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [confirm, setConfirm] = useState("")
  const [agreed, setAgreed] = useState(false)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [notice, setNotice] = useState<string | null>(null)

  useEffect(() => {
    if (linkError) setError(linkError)
  }, [linkError])

  // Already signed in (or just confirmed by email link): carry on.
  useEffect(() => {
    if (!loading && user) navigate(profile?.fullName ? next : `/account?next=${encodeURIComponent(next)}`, { replace: true })
  }, [loading, user, profile, next, navigate])

  if (!enabled) return <Navigate to="/learning" replace />

  const switchMode = (m: Mode) => {
    setMode(m)
    setError(null)
    setNotice(null)
  }

  const submit = async (e: FormEvent) => {
    e.preventDefault()
    setError(null)
    setNotice(null)
    const cleanEmail = email.trim()
    if (mode === "signup") {
      if (password.length < MIN_PASSWORD) return setError(`Use a password of at least ${MIN_PASSWORD} characters.`)
      if (password !== confirm) return setError("The two passwords don't match.")
      if (!agreed) return setError("Please confirm you're 18 or older and agree to how we use your details.")
    }
    setBusy(true)
    try {
      if (mode === "signin") {
        await signIn(cleanEmail, password)
      } else if (mode === "signup") {
        const signedIn = await signUp(cleanEmail, password)
        if (!signedIn) {
          setNotice(`We've sent a confirmation link to ${cleanEmail}. Open it to activate your account, then come back to sign in.`)
          setPassword("")
          setConfirm("")
        }
      } else {
        await sendPasswordReset(cleanEmail)
        setNotice(`If an account exists for ${cleanEmail}, we've sent a link to reset the password. Check your inbox.`)
      }
    } catch (err) {
      setError((err as Error).message)
    } finally {
      setBusy(false)
    }
  }

  const title = mode === "signin" ? "Sign in to learn" : mode === "signup" ? "Create your learner account" : "Reset your password"

  return (
    <>
      <Seo title={title} description="Sign in to AccountingPanda Learning to take courses and earn certificates." path="/login" noIndex />

      <section className="container-px pt-4 pb-4">
        <div className="mx-auto max-w-md rounded-[28px] bg-white px-6 py-10 sm:px-10">
          <h1 className="text-2xl font-bold text-brand-heading sm:text-3xl">{title}</h1>
          <p className="mt-2 text-sm text-gray-500">
            {mode === "forgot"
              ? "Enter your account email and we'll send you a link to choose a new password."
              : "Your account keeps your name for course certificates. Course pages, tests and certificates need you to be signed in."}
          </p>

          {mode !== "forgot" && (
            <div className="mt-6 flex gap-1 rounded-full bg-bento-canvas p-1" role="tablist">
              {(
                [
                  ["signin", "Sign in"],
                  ["signup", "Create account"],
                ] as const
              ).map(([m, label]) => (
                <button
                  key={m}
                  type="button"
                  role="tab"
                  aria-selected={mode === m}
                  onClick={() => switchMode(m)}
                  className={cn(
                    "flex-1 rounded-full py-2 text-sm font-semibold transition-colors",
                    mode === m ? "bg-bento-forest text-white" : "text-gray-600 hover:bg-white"
                  )}
                >
                  {label}
                </button>
              ))}
            </div>
          )}

          {notice ? (
            <div className="mt-6 flex items-start gap-3 rounded-xl bg-bento-mint px-4 py-3 text-sm text-bento-forest" role="status">
              <MailCheck className="mt-0.5 h-5 w-5 shrink-0" />
              <p>{notice}</p>
            </div>
          ) : (
            <form onSubmit={submit} className="mt-6 space-y-4">
              <label className="block text-sm font-semibold text-brand-heading">
                Email
                <input
                  type="email"
                  required
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className={field}
                />
              </label>

              {mode !== "forgot" && (
                <label className="block text-sm font-semibold text-brand-heading">
                  Password
                  <input
                    type="password"
                    required
                    minLength={mode === "signup" ? MIN_PASSWORD : undefined}
                    autoComplete={mode === "signup" ? "new-password" : "current-password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className={field}
                  />
                </label>
              )}

              {mode === "signup" && (
                <label className="block text-sm font-semibold text-brand-heading">
                  Confirm password
                  <input
                    type="password"
                    required
                    autoComplete="new-password"
                    value={confirm}
                    onChange={(e) => setConfirm(e.target.value)}
                    className={field}
                  />
                  <span className="mt-1 block text-xs font-normal text-gray-500">At least {MIN_PASSWORD} characters.</span>
                </label>
              )}

              {mode === "signup" && (
                <div className="rounded-xl border border-gray-200 bg-brand-bg px-3.5 py-3 text-xs leading-relaxed text-gray-600">
                  <p className="font-semibold text-brand-heading">How we use your details</p>
                  <ul className="mt-1.5 list-disc space-y-1 pl-4">
                    <li>
                      <span className="font-medium text-brand-heading">Email and password:</span> to create your account, sign
                      you in and send account emails (confirmation and password reset). Your password is stored only in
                      encrypted (hashed) form.
                    </li>
                    <li>
                      <span className="font-medium text-brand-heading">Full name</span> (added next): printed on your
                      certificates.
                    </li>
                    <li>
                      <span className="font-medium text-brand-heading">Certificates you earn:</span> your name, the course,
                      score and dates, kept so anyone you share the certificate number with can verify it.
                    </li>
                  </ul>
                  <p className="mt-1.5">
                    Stored with our provider Supabase. Course progress stays in your browser. You can see your data, correct
                    your name or delete your account any time from My account, which withdraws your consent. Questions or
                    grievances: contact@accountingpanda.com. You can also complain to the Data Protection Board of India.
                    Details in our{" "}
                    <Link to="/privacy-policy" target="_blank" className="font-semibold text-brand-green underline">
                      Privacy Policy
                    </Link>
                    .
                  </p>
                </div>
              )}

              {mode === "signup" && (
                <label className="flex items-start gap-2.5 text-sm text-brand-heading">
                  <input
                    type="checkbox"
                    checked={agreed}
                    onChange={(e) => setAgreed(e.target.checked)}
                    className="mt-0.5 h-4 w-4 shrink-0 accent-brand-green"
                  />
                  <span>I'm 18 or older and I agree to AccountingPanda using my details as described above.</span>
                </label>
              )}

              {error && (
                <p className="flex items-start gap-2 rounded-xl bg-red-50 px-3.5 py-2.5 text-sm text-red-800" role="alert">
                  <TriangleAlert className="mt-0.5 h-4 w-4 shrink-0" />
                  {error}
                </p>
              )}

              <Button type="submit" className="w-full" disabled={busy || loading || (mode === "signup" && !agreed)}>
                {busy ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : mode === "signup" ? (
                  <UserPlus className="h-4 w-4" />
                ) : mode === "signin" ? (
                  <LogIn className="h-4 w-4" />
                ) : (
                  <CheckCircle2 className="h-4 w-4" />
                )}
                {mode === "signin" ? "Sign in" : mode === "signup" ? "Create account" : "Send reset link"}
              </Button>
            </form>
          )}

          <div className="mt-6 flex flex-wrap justify-between gap-2 text-sm">
            {mode === "signin" && (
              <button type="button" onClick={() => switchMode("forgot")} className="font-semibold text-brand-green hover:underline">
                Forgot password?
              </button>
            )}
            {mode === "forgot" && (
              <button type="button" onClick={() => switchMode("signin")} className="font-semibold text-brand-green hover:underline">
                Back to sign in
              </button>
            )}
            {notice && mode === "signup" && (
              <button type="button" onClick={() => switchMode("signin")} className="font-semibold text-brand-green hover:underline">
                Go to sign in
              </button>
            )}
            <Link to="/learning" className="text-gray-500 hover:underline">
              Browse courses
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
