-- ShadowStudio AI: Database Schema
-- Run this in the Supabase SQL Editor

-- Profiles table: tracks credits and tier per user
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text,
  credits integer not null default 5,
  studio_tier text not null default 'free',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.profiles enable row level security;

create policy "Users can read own profile"
  on public.profiles for select
  using (auth.uid() = id);

create policy "Users can update own profile"
  on public.profiles for update
  using (auth.uid() = id);

-- Auto-create a profile row when a new user signs up
create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, email)
  values (new.id, new.email);
  return new;
end;
$$ language plpgsql security definer;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- Studio scenes table: logs every render
create table if not exists public.studio_scenes (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  product_name text,
  source_image_url text,
  rendered_image_url text,
  selected_preset text,
  created_at timestamptz not null default now()
);

alter table public.studio_scenes enable row level security;

create policy "Users can read own scenes"
  on public.studio_scenes for select
  using (auth.uid() = user_id);

create policy "Users can insert own scenes"
  on public.studio_scenes for insert
  with check (auth.uid() = user_id);
