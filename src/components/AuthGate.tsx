import type { ReactNode } from "react"
import { Navigate, useLocation } from "react-router-dom"
import { Loader2 } from "lucide-react"
import { isProtectedLearningPath, useAuth } from "@/lib/useAuth"

/**
 * Lets learners reach lessons, tests, assignments and certificates only when
 * they're signed in and have added their name. Course overview pages stay
 * public. Does nothing while learner login isn't configured.
 */
export function AuthGate({ children }: { children: ReactNode }) {
  const { enabled, loading, user, profile } = useAuth()
  const location = useLocation()

  if (!enabled || !isProtectedLearningPath(location.pathname)) return <>{children}</>

  if (loading) {
    return (
      <section className="container-px pt-4">
        <div className="mx-auto flex max-w-4xl items-center justify-center gap-2 rounded-[28px] bg-white px-6 py-20 text-sm text-gray-500">
          <Loader2 className="h-4 w-4 animate-spin" />
          Checking your account…
        </div>
      </section>
    )
  }

  const next = encodeURIComponent(location.pathname + location.search)
  if (!user) return <Navigate to={`/login?next=${next}`} replace />
  if (!profile?.fullName) return <Navigate to={`/account?next=${next}`} replace />
  return <>{children}</>
}

