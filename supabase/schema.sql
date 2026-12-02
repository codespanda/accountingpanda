-- AccountingPanda learner accounts — run once in Supabase → SQL Editor.
--
-- One profile row per learner, holding the full name printed on course
-- e-certificates. Row level security lets each signed-in learner read and
-- write only their own row; nobody else (including the public anon key)
-- can read other learners' names.

create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  full_name text not null check (char_length(trim(full_name)) between 2 and 80),
  updated_at timestamptz not null default now()
);

alter table public.profiles enable row level security;

-- Newer projects don't expose new tables to the API automatically.
grant select, insert, update on public.profiles to authenticated;

drop policy if exists "Learners can read their own profile" on public.profiles;
create policy "Learners can read their own profile"
  on public.profiles for select
  to authenticated
  using (auth.uid() = id);

drop policy if exists "Learners can create their own profile" on public.profiles;
create policy "Learners can create their own profile"
  on public.profiles for insert
  to authenticated
  with check (auth.uid() = id);

drop policy if exists "Learners can update their own profile" on public.profiles;
create policy "Learners can update their own profile"
  on public.profiles for update
  to authenticated
  using (auth.uid() = id)
  with check (auth.uid() = id);
