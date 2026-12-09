-- SkillPlay — migração para contas de responsáveis e RLS
-- Use SOMENTE quando o piloto deixar o modo anônimo. Execute em um banco sem
-- dados reais antigos, ou preencha guardian_id dos registros existentes antes
-- de tornar a coluna obrigatória.

alter table public.children add column if not exists guardian_id uuid references auth.users(id) on delete cascade;
alter table public.children alter column guardian_id set default auth.uid();
create index if not exists idx_children_guardian_id on public.children(guardian_id);

-- Remove as políticas abertas do ambiente de teste.
drop policy if exists "skillplay_test_children" on public.children;
drop policy if exists "skillplay_test_progress" on public.progress;
drop policy if exists "skillplay_test_choice_logs" on public.child_choice_logs;

revoke all on table public.children, public.progress, public.child_choice_logs from anon;
grant usage on schema public to authenticated;
grant select, insert, update, delete on table public.children, public.progress, public.child_choice_logs to authenticated;

drop policy if exists "guardian_owns_children" on public.children;
create policy "guardian_owns_children" on public.children
  for all to authenticated
  using (guardian_id = auth.uid())
  with check (guardian_id = auth.uid());

drop policy if exists "guardian_owns_progress" on public.progress;
create policy "guardian_owns_progress" on public.progress
  for all to authenticated
  using (exists (select 1 from public.children where children.id = progress.child_id and children.guardian_id = auth.uid()))
  with check (exists (select 1 from public.children where children.id = progress.child_id and children.guardian_id = auth.uid()));

drop policy if exists "guardian_owns_choice_logs" on public.child_choice_logs;
create policy "guardian_owns_choice_logs" on public.child_choice_logs
  for all to authenticated
  using (exists (select 1 from public.children where children.id = child_choice_logs.child_id and children.guardian_id = auth.uid()))
  with check (exists (select 1 from public.children where children.id = child_choice_logs.child_id and children.guardian_id = auth.uid()));

-- Depois de migrar dados legados, ative esta restrição:
-- alter table public.children alter column guardian_id set not null;
