-- SkillPlay — banco para ambiente fechado de testes
-- Execute este arquivo no SQL Editor de um projeto Supabase NOVO e vazio.
-- Não use dados pessoais de crianças enquanto as políticas abaixo forem anônimas.

create extension if not exists "uuid-ossp";

create table if not exists public.children (
  id uuid primary key default uuid_generate_v4(),
  name text not null check (char_length(trim(name)) between 1 and 24),
  age integer not null check (age between 5 and 12),
  native_language text not null default 'ES'
    check (native_language in ('ES', 'EN', 'PT', 'OUTRO')),
  avatar text not null default 'capivara',
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create table if not exists public.progress (
  id uuid primary key default uuid_generate_v4(),
  child_id uuid not null unique references public.children(id) on delete cascade,
  xp integer not null default 0 check (xp >= 0),
  streak integer not null default 0 check (streak >= 0),
  completed_stories integer not null default 0 check (completed_stories >= 0),
  communication_score integer not null default 0 check (communication_score between 0 and 100),
  portuguese_comp_score integer not null default 0 check (portuguese_comp_score between 0 and 100),
  socialization_score integer not null default 0 check (socialization_score between 0 and 100),
  updated_at timestamptz not null default timezone('utc', now())
);

create table if not exists public.child_choice_logs (
  id uuid primary key default uuid_generate_v4(),
  child_id uuid not null references public.children(id) on delete cascade,
  child_name text not null,
  story_id text not null,
  story_title text not null,
  scene_title text not null,
  choice_text text not null,
  badge_type text not null check (badge_type in ('positive', 'hesitation')),
  competency_tag text not null,
  pedagogical_feedback text not null,
  xp_gained integer not null default 0 check (xp_gained >= 0),
  created_at timestamptz not null default timezone('utc', now())
);

create index if not exists idx_choice_logs_child_created
  on public.child_choice_logs(child_id, created_at desc);
create index if not exists idx_progress_child_id
  on public.progress(child_id);

create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = timezone('utc', now());
  return new;
end;
$$;

drop trigger if exists children_set_updated_at on public.children;
create trigger children_set_updated_at
before update on public.children
for each row execute function public.set_updated_at();

drop trigger if exists progress_set_updated_at on public.progress;
create trigger progress_set_updated_at
before update on public.progress
for each row execute function public.set_updated_at();

-- Ambiente fechado de teste: o app atual usa somente a Anon Key, sem login.
-- Portanto, estas políticas permitem acesso anônimo APENAS neste projeto isolado.
alter table public.children enable row level security;
alter table public.progress enable row level security;
alter table public.child_choice_logs enable row level security;

grant usage on schema public to anon;
grant select, insert, update, delete on table public.children to anon;
grant select, insert, update, delete on table public.progress to anon;
grant select, insert, update, delete on table public.child_choice_logs to anon;

drop policy if exists "skillplay_test_children" on public.children;
create policy "skillplay_test_children" on public.children
  for all to anon using (true) with check (true);

drop policy if exists "skillplay_test_progress" on public.progress;
create policy "skillplay_test_progress" on public.progress
  for all to anon using (true) with check (true);

drop policy if exists "skillplay_test_choice_logs" on public.child_choice_logs;
create policy "skillplay_test_choice_logs" on public.child_choice_logs
  for all to anon using (true) with check (true);
