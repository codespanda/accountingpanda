// Learner account state and actions — provided by AuthProvider in auth.tsx.

import { createContext, useContext } from "react"

export type AuthUser = { id: string; email: string }
export type Profile = { fullName: string }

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
}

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
