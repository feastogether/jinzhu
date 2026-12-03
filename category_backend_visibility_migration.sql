-- Run in Supabase SQL Editor. Existing categories remain available to staff.
begin;
alter table public.categories
  add column if not exists is_backend_visible boolean not null default true;
comment on column public.categories.is_backend_visible is
  'False hides this category from staff order-edit pickers only; independent of frontend is_visible.';
notify pgrst,'reload schema';
commit;
