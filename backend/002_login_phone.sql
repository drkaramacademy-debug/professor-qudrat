-- Log in by name, email or mobile number
drop function if exists public.login_email(text);
create or replace function public.login_email(p_id text, p_phone text default '')
returns text language sql stable security definer set search_path = public as $$
  select email from profiles
  where lower(trim(name)) = lower(trim(p_id))
     or lower(email) = lower(trim(p_id))
     or (length(coalesce(p_phone, '')) >= 9 and phone = p_phone)
  limit 1;
$$;
grant execute on function public.login_email(text, text) to anon, authenticated;
