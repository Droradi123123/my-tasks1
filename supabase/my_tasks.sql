-- Record of the migration "my_tasks_app_table", already applied to the Supabase project.
create table public.my_tasks (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  title text not null check (char_length(btrim(title)) between 1 and 200),
  done boolean not null default false,
  created_at timestamptz not null default now()
);

comment on table public.my_tasks is 'Personal tasks app (repo my-tasks1). Each user sees only their own rows.';

create index my_tasks_user_created_idx on public.my_tasks (user_id, created_at desc);

alter table public.my_tasks enable row level security;

-- Signed-in users only, and only the columns the app needs to write.
revoke all on public.my_tasks from anon, authenticated;
grant select, delete on public.my_tasks to authenticated;
grant insert (title, done), update (title, done) on public.my_tasks to authenticated;

create policy "own tasks: read" on public.my_tasks
  for select to authenticated using (user_id = (select auth.uid()));
create policy "own tasks: add" on public.my_tasks
  for insert to authenticated with check (user_id = (select auth.uid()));
create policy "own tasks: change" on public.my_tasks
  for update to authenticated using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));
create policy "own tasks: delete" on public.my_tasks
  for delete to authenticated using (user_id = (select auth.uid()));
