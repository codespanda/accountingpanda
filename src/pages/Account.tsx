import { useEffect, useState, type FormEvent } from "react"
import { Link, Navigate, useNavigate, useSearchParams } from "react-router-dom"
import { Award, BadgeCheck, CheckCircle2, Loader2, LogOut, Trash2, TriangleAlert } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Seo } from "@/components/Seo"
import { safeNext, useAuth, type IssuedCertificate } from "@/lib/useAuth"
import { certificateVerifyUrl, formatCertificateDate } from "@/lib/certificateLink"

const field =
  "mt-1.5 w-full rounded-xl border border-gray-200 bg-white px-3.5 py-2.5 text-sm text-brand-heading outline-none focus:border-brand-green focus:ring-2 focus:ring-brand-green/20"

/** The learner's profile: the name printed on their certificates. */
export function Account() {
  const { enabled, loading, user, profile, saveProfile, signOut, listCertificates, deleteAccount } = useAuth()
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

  const [certificates, setCertificates] = useState<IssuedCertificate[] | null>(null)
  const [deleting, setDeleting] = useState(false)
  const [deleteError, setDeleteError] = useState<string | null>(null)
  useEffect(() => {
    if (!user || !profile?.fullName) return
    let cancelled = false
    listCertificates()
      .then((list) => !cancelled && setCertificates(list))
      .catch(() => !cancelled && setCertificates([]))
    return () => {
      cancelled = true
    }
  }, [user, profile?.fullName, listCertificates])

  const removeAccount = async () => {
    const ok = window.confirm(
      "Delete your account permanently? Your sign-in, your name and all your certificates will be erased, and certificate links you've shared will stop verifying. This can't be undone."
    )
    if (!ok) return
    setDeleting(true)
    setDeleteError(null)
    try {
      await deleteAccount()
      navigate("/learning", { replace: true })
    } catch (err) {
      setDeleteError((err as Error).message)
      setDeleting(false)
    }
  }

  if (!enabled) return <Navigate to="/learning" replace />
  // After deleting the account, go to the courses rather than the sign-in page.
  if (!loading && !user) return <Navigate to={deleting ? "/learning" : `/login?next=${encodeURIComponent("/account")}`} replace />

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

              {!firstTime && (
                <div className="mt-8 border-t border-gray-100 pt-6">
                  <h2 className="text-base font-bold text-brand-heading">Your certificates</h2>
                  {certificates === null ? (
                    <p className="mt-2 flex items-center gap-2 text-sm text-gray-500">
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Loading…
                    </p>
                  ) : certificates.length === 0 ? (
                    <p className="mt-2 text-sm text-gray-500">
                      None yet. Finish a course and pass its final test to earn one.
                    </p>
                  ) : (
                    <ul className="mt-3 space-y-2">
                      {certificates.map((c) => (
                        <li key={c.certNo} className="rounded-xl border border-gray-200 px-3.5 py-2.5 text-sm">
                          <p className="font-semibold text-brand-heading">{c.courseTitle}</p>
                          <p className="mt-0.5 flex flex-wrap items-center gap-x-2 text-xs text-gray-500">
                            <BadgeCheck className="h-3.5 w-3.5 text-bento-forest" />
                            No. {c.certNo} · Issued {formatCertificateDate(c.issuedAt)} ·{" "}
                            <a href={certificateVerifyUrl(c.certNo)} className="font-semibold text-brand-green hover:underline">
                              View
                            </a>
                          </p>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              )}

              {!firstTime && (
                <div className="mt-8 border-t border-gray-100 pt-6 text-sm">
                  <h2 className="text-base font-bold text-brand-heading">Your data</h2>
                  <p className="mt-2 text-gray-600">
                    We hold your email ({user?.email}), your password in encrypted (hashed) form, your full name, the
                    certificates above and the date you agreed to our notice. They're stored with our provider Supabase and
                    used only for your learning account and certificates. Course progress stays in this browser. See
                    the{" "}
                    <Link to="/privacy-policy" className="font-semibold text-brand-green hover:underline">
                      Privacy Policy
                    </Link>{" "}
                    for your rights, or email contact@accountingpanda.com.
                  </p>
                  {deleteError && (
                    <p className="mt-3 flex items-start gap-2 rounded-xl bg-red-50 px-3.5 py-2.5 text-red-800" role="alert">
                      <TriangleAlert className="mt-0.5 h-4 w-4 shrink-0" />
                      {deleteError}
                    </p>
                  )}
                  <Button variant="outline" size="sm" className="mt-4 text-red-700 hover:text-red-800" onClick={removeAccount} disabled={deleting}>
                    {deleting ? <Loader2 className="h-4 w-4 animate-spin" /> : <Trash2 className="h-4 w-4" />}
                    Delete my account
                  </Button>
                  <p className="mt-2 text-xs text-gray-500">
                    Erases your account, name and certificates and withdraws your consent. This can't be undone.
                  </p>
                </div>
              )}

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
