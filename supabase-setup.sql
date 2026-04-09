create table if not exists public.profiles (
  id uuid primary key,
  email text unique not null,
  name text not null,
  premium boolean not null default false,
  plan text not null default 'free',
  created_at timestamptz not null default now()
);

alter table public.profiles enable row level security;

drop policy if exists "profiles insert own" on public.profiles;
create policy "profiles insert own"
on public.profiles
for insert
to anon, authenticated
with check (true);

drop policy if exists "profiles select all temp" on public.profiles;
create policy "profiles select all temp"
on public.profiles
for select
to anon, authenticated
using (true);

drop policy if exists "profiles update temp" on public.profiles;
create policy "profiles update temp"
on public.profiles
for update
to anon, authenticated
using (true)
with check (true);
