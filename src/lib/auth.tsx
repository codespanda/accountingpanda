// Learner accounts with Supabase (email and password), talking to Supabase's
// Auth and REST APIs directly so the site needs no extra library.
//
// The session is kept in this browser's localStorage and refreshed before it
// expires. Each learner has one row in the "profiles" table (see
// supabase/schema.sql) holding the full name printed on certificates.

import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from "react"
import { AUTH_ENABLED, SUPABASE_ANON_KEY, SUPABASE_URL } from "@/lib/supabaseConfig"
import {
  AuthContext,
  CONSENT_VERSION,
  toIssuedCertificate,
  type AuthState,
  type AuthUser,
  type CertificateRequest,
  type CertificateRow,
  type Profile,
} from "@/lib/useAuth"

type Session = {
  accessToken: string
  refreshToken: string
  /** Unix seconds. */
  expiresAt: number
  user: AuthUser
}

const SESSION_KEY = "ap-auth:session"

/** A readable message from a Supabase error response. */
async function errorMessage(res: Response) {
  try {
    const body = (await res.json()) as Record<string, unknown>
    const msg = body.msg ?? body.error_description ?? body.message ?? body.error
    if (typeof msg === "string" && msg) return friendly(msg)
  } catch {
    // No JSON body.
  }
  return `Something went wrong (${res.status}). Please try again.`
}

function friendly(message: string) {
  if (/invalid login credentials/i.test(message)) return "That email and password don't match an account."
  if (/email not confirmed/i.test(message)) return "Please confirm your email first — check your inbox for the link we sent."
  if (/user already registered/i.test(message)) return "An account with this email already exists. Sign in instead."
  if (/password should be at least/i.test(message)) return message.replace(/^.*(Password should be at least \d+ characters).*$/i, "$1.")
  if (/rate limit|too many/i.test(message)) return "Too many attempts. Please wait a few minutes and try again."
  return message
}

async function authFetch(path: string, init: RequestInit & { token?: string } = {}) {
  const { token, ...rest } = init
  return fetch(`${SUPABASE_URL}${path}`, {
    ...rest,
    headers: {
      apikey: SUPABASE_ANON_KEY,
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...(rest.headers ?? {}),
    },
  })
}

type TokenResponse = {
  access_token: string
  refresh_token: string
  expires_in?: number
  expires_at?: number
  user: { id: string; email?: string }
}

function toSession(t: TokenResponse): Session {
  return {
    accessToken: t.access_token,
    refreshToken: t.refresh_token,
    expiresAt: t.expires_at ?? Math.floor(Date.now() / 1000) + (t.expires_in ?? 3600),
    user: { id: t.user.id, email: t.user.email ?? "" },
  }
}

function loadSession(): Session | null {
  try {
    const raw = window.localStorage.getItem(SESSION_KEY)
    return raw ? (JSON.parse(raw) as Session) : null
  } catch {
    return null
  }
}

function storeSession(session: Session | null) {
  try {
    if (session) window.localStorage.setItem(SESSION_KEY, JSON.stringify(session))
    else window.localStorage.removeItem(SESSION_KEY)
  } catch {
    // Storage blocked — the learner stays signed in only until the page closes.
  }
}

/** Where email links (confirmation, password reset) send the learner back to. */
function siteUrl(path: string) {
  return `${window.location.origin}${import.meta.env.BASE_URL.replace(/\/$/, "")}${path}`
}

/** The learner's saved certificate name, or null if they haven't added one. */
async function fetchProfile(s: Session): Promise<Profile | null> {
  const res = await authFetch(`/rest/v1/profiles?id=eq.${s.user.id}&select=full_name`, { token: s.accessToken })
  if (!res.ok) return null
  const rows = (await res.json()) as { full_name: string | null }[]
  const name = rows[0]?.full_name?.trim()
  return name ? { fullName: name } : null
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<Session | null>(null)
  const [profile, setProfile] = useState<Profile | null>(null)
  const [loading, setLoading] = useState(AUTH_ENABLED)
  const [recovering, setRecovering] = useState(false)
  const [linkError, setLinkError] = useState<string | null>(null)
  const refreshTimer = useRef<number | undefined>(undefined)

  const applySession = useCallback((next: Session | null) => {
    storeSession(next)
    setSession(next)
  }, [])

  const refresh = useCallback(
    async (current: Session) => {
      const res = await authFetch("/auth/v1/token?grant_type=refresh_token", {
        method: "POST",
        body: JSON.stringify({ refresh_token: current.refreshToken }),
      })
      if (!res.ok) {
        applySession(null)
        return null
      }
      const next = toSession((await res.json()) as TokenResponse)
      applySession(next)
      return next
    },
    [applySession]
  )

  const loadProfile = useCallback(async (s: Session) => setProfile(await fetchProfile(s)), [])

  // Restore the session on load, including one handed back by an email link.
  useEffect(() => {
    if (!AUTH_ENABLED) return
    let cancelled = false
    ;(async () => {
      const hash = new URLSearchParams(window.location.hash.replace(/^#/, ""))
      let s: Session | null = null
      if (hash.get("error_description") || hash.get("error")) {
        setLinkError(
          /expired|invalid/i.test(hash.get("error_description") ?? "")
            ? "That email link has expired or was already used. Please request a new one."
            : (hash.get("error_description") ?? "That email link didn't work. Please try again.").replace(/\+/g, " ")
        )
        window.history.replaceState(null, "", window.location.pathname + window.location.search)
      } else if (hash.get("access_token") && hash.get("refresh_token")) {
        const accessToken = hash.get("access_token")!
        const userRes = await authFetch("/auth/v1/user", { token: accessToken })
        if (userRes.ok) {
          const user = (await userRes.json()) as { id: string; email?: string }
          s = toSession({
            access_token: accessToken,
            refresh_token: hash.get("refresh_token")!,
            expires_at: Number(hash.get("expires_at")) || undefined,
            expires_in: Number(hash.get("expires_in")) || undefined,
            user,
          })
          applySession(s)
          if (hash.get("type") === "recovery") setRecovering(true)
        }
        window.history.replaceState(null, "", window.location.pathname + window.location.search)
      } else {
        s = loadSession()
        if (s && s.expiresAt - 60 < Date.now() / 1000) s = await refresh(s)
        else if (s) setSession(s)
      }
      if (s && !cancelled) await loadProfile(s)
      if (!cancelled) setLoading(false)
    })()
    return () => {
      cancelled = true
    }
  }, [applySession, loadProfile, refresh])

  // Refresh the access token a minute before it expires.
  useEffect(() => {
    window.clearTimeout(refreshTimer.current)
    if (!session) return
    const ms = Math.max(5_000, (session.expiresAt - 60) * 1000 - Date.now())
    refreshTimer.current = window.setTimeout(() => void refresh(session), ms)
    return () => window.clearTimeout(refreshTimer.current)
  }, [session, refresh])

  const signIn = useCallback(
    async (email: string, password: string) => {
      const res = await authFetch("/auth/v1/token?grant_type=password", {
        method: "POST",
        body: JSON.stringify({ email, password }),
      })
      if (!res.ok) throw new Error(await errorMessage(res))
      const s = toSession((await res.json()) as TokenResponse)
      // Load the name first so the session and profile arrive together.
      const prof = await fetchProfile(s)
      applySession(s)
      setProfile(prof)
    },
    [applySession]
  )

  const signUp = useCallback(
    async (email: string, password: string) => {
      const res = await authFetch(`/auth/v1/signup?redirect_to=${encodeURIComponent(siteUrl("/login/"))}`, {
        method: "POST",
        body: JSON.stringify({
          email,
          password,
          // Record of consent (DPDP Act): when, to which notice, and the age declaration.
          data: { consent_at: new Date().toISOString(), consent_notice: CONSENT_VERSION, age_18_plus: true },
        }),
      })
      if (!res.ok) throw new Error(await errorMessage(res))
      const body = (await res.json()) as Partial<TokenResponse>
      if (body.access_token && body.refresh_token && body.user) {
        const s = toSession(body as TokenResponse)
        const prof = await fetchProfile(s)
        applySession(s)
        setProfile(prof)
        return true
      }
      return false
    },
    [applySession]
  )

  const signOut = useCallback(async () => {
    const current = session
    applySession(null)
    setProfile(null)
    setRecovering(false)
    if (current) await authFetch("/auth/v1/logout", { method: "POST", token: current.accessToken }).catch(() => undefined)
  }, [session, applySession])

  const sendPasswordReset = useCallback(async (email: string) => {
    const res = await authFetch(`/auth/v1/recover?redirect_to=${encodeURIComponent(siteUrl("/reset-password/"))}`, {
      method: "POST",
      body: JSON.stringify({ email }),
    })
    if (!res.ok) throw new Error(await errorMessage(res))
  }, [])

  const updatePassword = useCallback(
    async (password: string) => {
      if (!session) throw new Error("Your reset link has expired. Please request a new one.")
      const res = await authFetch("/auth/v1/user", {
        method: "PUT",
        token: session.accessToken,
        body: JSON.stringify({ password }),
      })
      if (!res.ok) throw new Error(await errorMessage(res))
      setRecovering(false)
    },
    [session]
  )

  const saveProfile = useCallback(
    async (next: Profile) => {
      if (!session) throw new Error("Please sign in again.")
      const res = await authFetch("/rest/v1/profiles", {
        method: "POST",
        token: session.accessToken,
        headers: { Prefer: "resolution=merge-duplicates,return=minimal" },
        body: JSON.stringify({ id: session.user.id, full_name: next.fullName.trim(), updated_at: new Date().toISOString() }),
      })
      if (!res.ok) throw new Error(await errorMessage(res))
      setProfile({ fullName: next.fullName.trim() })
    },
    [session]
  )

  // A current access token, refreshed first if it's about to expire.
  const freshSession = useCallback(async () => {
    if (!session) throw new Error("Please sign in again.")
    if (session.expiresAt - 30 > Date.now() / 1000) return session
    const next = await refresh(session)
    if (!next) throw new Error("Your session has ended. Please sign in again.")
    return next
  }, [session, refresh])

  const issueCertificate = useCallback(
    async (r: CertificateRequest) => {
      const s = await freshSession()
      const res = await authFetch("/rest/v1/rpc/issue_certificate", {
        method: "POST",
        token: s.accessToken,
        body: JSON.stringify({
          p_course_path: r.coursePath,
          p_course_title: r.courseTitle,
          p_total_modules: r.totalModules,
          p_score_pct: Math.round(r.scorePct),
          p_completed_at: r.completedAt,
        }),
      })
      if (!res.ok) throw new Error(await errorMessage(res))
      return toIssuedCertificate((await res.json()) as CertificateRow)
    },
    [freshSession]
  )

  const listCertificates = useCallback(async () => {
    const s = await freshSession()
    const res = await authFetch("/rest/v1/certificates?select=*&order=issued_at.desc", { token: s.accessToken })
    if (!res.ok) throw new Error(await errorMessage(res))
    return ((await res.json()) as CertificateRow[]).map(toIssuedCertificate)
  }, [freshSession])

  const deleteAccount = useCallback(async () => {
    const s = await freshSession()
    const res = await authFetch("/rest/v1/rpc/delete_my_account", { method: "POST", token: s.accessToken, body: "{}" })
    if (!res.ok) throw new Error(await errorMessage(res))
    applySession(null)
    setProfile(null)
  }, [freshSession, applySession])

  const value = useMemo<AuthState>(
    () => ({
      enabled: AUTH_ENABLED,
      loading,
      user: session?.user ?? null,
      profile,
      recovering,
      linkError,
      signIn,
      signUp,
      signOut,
      sendPasswordReset,
      updatePassword,
      saveProfile,
      issueCertificate,
      listCertificates,
      deleteAccount,
    }),
    [
      loading,
      session,
      profile,
      recovering,
      linkError,
      signIn,
      signUp,
      signOut,
      sendPasswordReset,
      updatePassword,
      saveProfile,
      issueCertificate,
      listCertificates,
      deleteAccount,
    ]
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
