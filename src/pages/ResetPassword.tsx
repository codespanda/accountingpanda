import { useState, type FormEvent } from "react"
import { Link, Navigate, useNavigate } from "react-router-dom"
import { KeyRound, Loader2, TriangleAlert } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Seo } from "@/components/Seo"
import { useAuth } from "@/lib/useAuth"

const field =
  "mt-1.5 w-full rounded-xl border border-gray-200 bg-white px-3.5 py-2.5 text-sm text-brand-heading outline-none focus:border-brand-green focus:ring-2 focus:ring-brand-green/20"

/** Where the password-reset email link lands: choose a new password. */
export function ResetPassword() {
  const { enabled, loading, user, linkError, updatePassword } = useAuth()
  const navigate = useNavigate()
  const [password, setPassword] = useState("")
  const [confirm, setConfirm] = useState("")
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string | null>(null)

  if (!enabled) return <Navigate to="/learning" replace />

  const submit = async (e: FormEvent) => {
    e.preventDefault()
    if (password.length < 8) return setError("Use a password of at least 8 characters.")
    if (password !== confirm) return setError("The two passwords don't match.")
    setBusy(true)
    setError(null)
    try {
      await updatePassword(password)
      navigate("/account", { replace: true })
    } catch (err) {
      setError((err as Error).message)
    } finally {
      setBusy(false)
    }
  }

  return (
    <>
      <Seo title="Choose a new password" description="Reset your AccountingPanda Learning password." path="/reset-password" noIndex />
      <section className="container-px pt-4 pb-4">
        <div className="mx-auto max-w-md rounded-[28px] bg-white px-6 py-10 sm:px-10">
          <h1 className="text-2xl font-bold text-brand-heading sm:text-3xl">Choose a new password</h1>
          {loading ? (
            <p className="mt-6 flex items-center gap-2 text-sm text-gray-500">
              <Loader2 className="h-4 w-4 animate-spin" />
              Checking your link…
            </p>
          ) : !user ? (
            <div className="mt-6 space-y-4">
              <p className="flex items-start gap-2 rounded-xl bg-red-50 px-3.5 py-2.5 text-sm text-red-800">
                <TriangleAlert className="mt-0.5 h-4 w-4 shrink-0" />
                {linkError ?? "This reset link has expired or was already used. Please request a new one."}
              </p>
              <Button asChild>
                <Link to="/login">Back to sign in</Link>
              </Button>
            </div>
          ) : (
            <form onSubmit={submit} className="mt-6 space-y-4">
              <label className="block text-sm font-semibold text-brand-heading">
                New password
                <input
                  type="password"
                  required
                  minLength={8}
                  autoComplete="new-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className={field}
                />
              </label>
              <label className="block text-sm font-semibold text-brand-heading">
                Confirm new password
                <input
                  type="password"
                  required
                  autoComplete="new-password"
                  value={confirm}
                  onChange={(e) => setConfirm(e.target.value)}
                  className={field}
                />
              </label>
              {error && (
                <p className="flex items-start gap-2 rounded-xl bg-red-50 px-3.5 py-2.5 text-sm text-red-800" role="alert">
                  <TriangleAlert className="mt-0.5 h-4 w-4 shrink-0" />
                  {error}
                </p>
              )}
              <Button type="submit" className="w-full" disabled={busy}>
                {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : <KeyRound className="h-4 w-4" />}
                Save new password
              </Button>
            </form>
          )}
        </div>
      </section>
    </>
  )
}
