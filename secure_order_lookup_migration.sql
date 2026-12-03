-- Run once in this project's Supabase SQL Editor as postgres.
-- Keeps INSERT and existing staff grants/policies unchanged; deletes no orders.
begin;

revoke select on table public.orders from anon, public;
-- Table revokes alone do not remove separately granted column privileges.
do $$
declare c record;
begin
  for c in select attname from pg_catalog.pg_attribute
    where attrelid='public.orders'::regclass and attnum>0 and not attisdropped
  loop
    execute format('revoke select (%I) on table public.orders from anon, public',c.attname);
  end loop;
end $$;

create or replace function public._jz_lookup_phone_v1(value text)
returns text language sql immutable set search_path = '' as $$
  select case
    when p ~ '^09[0-9]{8}$' then p
    when p ~ '^8869[0-9]{8}$' then '0'||substring(p from 4)
    else '' end
  from (select pg_catalog.regexp_replace(coalesce(value,''),'[[:space:]()+-]','','g') as p) normalized
$$;
revoke all on function public._jz_lookup_phone_v1(text) from public, anon, authenticated;

create or replace function public.customer_lookup_orders_v1(p_name text,p_phone text)
returns jsonb language plpgsql stable security definer set search_path = '' as $$
declare
  lookup_name text := pg_catalog.btrim(coalesce(p_name,''));
  lookup_phone text := public._jz_lookup_phone_v1(p_phone);
  result jsonb;
begin
  if lookup_name='' or pg_catalog.length(lookup_name)>80 or lookup_phone='' then
    return '[]'::jsonb;
  end if;
  select coalesce(pg_catalog.jsonb_agg(found.payload order by found.created_at desc),'[]'::jsonb)
    into result
  from (
    select o.created_at, pg_catalog.jsonb_build_object(
      'customer_name',o.customer_name,'phone',lookup_phone,'store_id',o.store_id,
      'order_content',o.order_content,'total_price',o.total_price,'status',o.status,
      'booking_date',o.booking_date,'created_at',o.created_at,
      'is_takeout',coalesce((pg_catalog.to_jsonb(o)->>'is_takeout')::boolean,false),
      'note',o.note
    ) as payload
    from public.orders o
    where pg_catalog.btrim(pg_catalog.regexp_replace(o.customer_name,'(（外帶）|\(外帶\))$',''))=lookup_name
      and public._jz_lookup_phone_v1(o.phone)=lookup_phone
    order by o.created_at desc
    limit 10
  ) found;
  return result;
end $$;
revoke all on function public.customer_lookup_orders_v1(text,text) from public;
grant execute on function public.customer_lookup_orders_v1(text,text) to anon, authenticated;
comment on function public.customer_lookup_orders_v1(text,text) is
  'Customer lookup: exact reservation name AND full mobile number. No substring, OR or wildcard search.';
notify pgrst,'reload schema';
commit;

-- Verification (both must be false):
select has_table_privilege('anon','public.orders','SELECT') as anonymous_table_read,
       has_any_column_privilege('anon','public.orders','SELECT') as anonymous_column_read;
