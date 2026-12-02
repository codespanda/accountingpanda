// Learner account state and actions — provided by AuthProvider in auth.tsx.

import { createContext, useContext } from "react"

/** Version of the sign-up privacy notice; stored with each account as a record of consent. */
export const CONSENT_VERSION = "2026-12-02"

export type AuthUser = { id: string; email: string }
export type Profile = { fullName: string }

/** A certificate issued and stored in the learner's account. */
export type IssuedCertificate = {
  certNo: string
  fullName: string
  courseTitle: string
  coursePath: string
  totalModules: number
  scorePct: number
  completedAt: string
  issuedAt: string
}

export type CertificateRequest = {
  coursePath: string
  courseTitle: string
  totalModules: number
  scorePct: number
  completedAt: string
}

export type AuthState = {
  /** Login is configured for this site. */
  enabled: boolean
  /** Still restoring the session or loading the profile. */
  loading: boolean
  user: AuthUser | null
  profile: Profile | null
  /** Set after arriving from a password-reset email link. */
  recovering: boolean
  /** An error passed back in an email link (e.g. an expired link). */
  linkError: string | null
  signIn: (email: string, password: string) => Promise<void>
  /** Returns true if the learner is signed in straight away, false if they must confirm their email first. */
  signUp: (email: string, password: string) => Promise<boolean>
  signOut: () => Promise<void>
  sendPasswordReset: (email: string) => Promise<void>
  updatePassword: (password: string) => Promise<void>
  saveProfile: (profile: Profile) => Promise<void>
  /** Issues (or returns the already-issued) certificate for a completed course. */
  issueCertificate: (request: CertificateRequest) => Promise<IssuedCertificate>
  listCertificates: () => Promise<IssuedCertificate[]>
  /** Permanently deletes the learner's account, name and certificates. */
  deleteAccount: () => Promise<void>
}

type CertificateRow = {
  cert_no: string
  full_name: string
  course_title: string
  course_path: string
  total_modules: number
  score_pct: number
  completed_at: string
  issued_at: string
}

export const toIssuedCertificate = (r: CertificateRow): IssuedCertificate => ({
  certNo: r.cert_no,
  fullName: r.full_name,
  courseTitle: r.course_title,
  coursePath: r.course_path,
  totalModules: r.total_modules,
  scorePct: r.score_pct,
  completedAt: r.completed_at,
  issuedAt: r.issued_at,
})

export type { CertificateRow }

export const AuthContext = createContext<AuthState | null>(null)

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error("useAuth must be used inside AuthProvider")
  return ctx
}

/** Course pages that need a signed-in learner with a completed profile. */
export function isProtectedLearningPath(pathname: string) {
  return /^\/learning\/.+\/(modules\/\d+|final-test|assignment|certificate|progress)\/?$/.test(pathname)
}

/** Only follow "next" links that stay on this site. */
export function safeNext(value: string | null, fallback = "/learning") {
  return value && value.startsWith("/") && !value.startsWith("//") ? value : fallback
}
