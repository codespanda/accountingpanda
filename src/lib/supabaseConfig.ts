// Supabase project settings for learner accounts. Both values are public by
// design (the anon key only allows what the database's row level security
// policies permit), so they can live in the site's code.
//
// Find them in Supabase → Project Settings → API (the Project URL and the
// publishable key; never the secret key). Set them to "" to turn
// learner login off: the learning pages then stay open as before.
// They can also be set at build time with VITE_SUPABASE_URL and
// VITE_SUPABASE_ANON_KEY.

export const SUPABASE_URL: string = (import.meta.env.VITE_SUPABASE_URL as string | undefined) ?? "https://aktqzqpxegpldimkletj.supabase.co"
export const SUPABASE_ANON_KEY: string = (import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined) ?? "sb_publishable_n3WWz2en0hFlHZBPHyFs_A_-yONdfcX"

/** Learner login is on only when both settings are present. */
export const AUTH_ENABLED = Boolean(SUPABASE_URL && SUPABASE_ANON_KEY)
