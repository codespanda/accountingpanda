# Learner login (Supabase)

Course lessons, final tests, assignments and certificates need a signed-in
learner once Supabase is connected. Course overview pages stay public. Until the
two settings below are filled in, login is off and the learning pages stay open.

## One-time setup

1. **Create a project** at [supabase.com](https://supabase.com) (the free plan is
   enough). Pick a region close to your learners (for example Mumbai).
2. **Create the profiles table**: open **SQL Editor**, paste the contents of
   [`schema.sql`](schema.sql) and click **Run**.
3. **Email sign-in** (Authentication → Sign In / Providers → Email): keep
   **Email** enabled and **Confirm email** on, and set the **minimum password
   length to 8**.
4. **URLs** (Authentication → URL Configuration):
   - **Site URL:** `https://accountingpanda.com`
   - **Redirect URLs:** add `https://accountingpanda.com/login/` and
     `https://accountingpanda.com/reset-password/` (and
     `http://localhost:5173/**` if you want to test locally).
5. **Connect the site**: from **Project Settings → API**, copy the **Project URL**
   and the **anon public** key into [`src/lib/supabaseConfig.ts`](../src/lib/supabaseConfig.ts)
   (or set `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` when building).
   Both are public values — never use the `service_role` key on the site.

## Emails

Supabase's built-in email sender is limited to a few emails an hour and is
meant for testing. Before launching to learners, add your own SMTP (for
example Zoho Mail, Amazon SES or Brevo) under **Authentication → Emails → SMTP
Settings**, and adjust the confirmation and reset email templates there.

## What's stored

- **Supabase Auth:** each learner's email and (hashed) password.
- **`profiles` table:** the learner's full name for certificates.
- **This browser:** course progress, test results and the sign-in session
  (as before — progress isn't synced across devices yet).
