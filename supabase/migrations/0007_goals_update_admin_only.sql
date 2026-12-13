-- N5 (user-testing-machine finding, sev 3, 2026-12-13): any signed-in user
-- could update any Transformation Goal — the original policy had no role
-- check at all, unlike insert/delete on the same table. Restricting to
-- admins only for now; the goal-library's own owner/people-leader field
-- (see docs/TO_AIM_PROJECT_programs_2026-12-13.md §5b) doesn't exist yet,
-- so "or the goal's owner" isn't enforceable until that's built.

drop policy "goals_update_authenticated" on public.transformation_goals;

create policy "goals_update_admin" on public.transformation_goals
  for update to authenticated
  using (public.current_role() in ('superadmin', 'hradmin'))
  with check (public.current_role() in ('superadmin', 'hradmin'));
