-- Run once in Supabase: SQL Editor > New query > paste > Run.
-- One row per learner: onboarding answers and a backup of their progress.
create table if not exists public.learners (
  id uuid primary key references auth.users (id) on delete cascade,
  profile jsonb,
  state jsonb,
  updated_at timestamptz not null default now()
);

alter table public.learners enable row level security;

-- Each learner can read and write only their own row.
create policy "own row read" on public.learners for select using (auth.uid() = id);
create policy "own row insert" on public.learners for insert with check (auth.uid() = id);
create policy "own row update" on public.learners for update using (auth.uid() = id);
