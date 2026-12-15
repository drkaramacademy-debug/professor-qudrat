-- بروفيسور القدرات: Supabase schema (run once in SQL Editor)

-- 1) Profiles (one per auth user)
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  name text not null,
  email text not null,
  phone text not null,
  created_at timestamptz not null default now()
);
create unique index if not exists profiles_phone_uq on public.profiles(phone);
create unique index if not exists profiles_name_uq on public.profiles(lower(trim(name)));
create unique index if not exists profiles_email_uq on public.profiles(lower(email));

-- 2) Editors (doctor + assistants). email, when set, must also match the account email.
create table if not exists public.editors (
  phone text primary key,
  name text not null,
  email text
);
insert into public.editors(phone, name, email)
values ('966563033593', 'د. كرم علي', 'drkaram.academy@gmail.com')
on conflict (phone) do nothing;

-- 3) Public site content (courses, lessons, sessions, homework, exams, quiz, videos)
create table if not exists public.site (
  id int primary key default 1 check (id = 1),
  content jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);
insert into public.site(id) values (1) on conflict do nothing;

-- 4) Course registrations
create table if not exists public.regs (
  id bigint generated always as identity primary key,
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  course text not null,
  name text, phone text, email text,
  at text,
  created_at timestamptz not null default now(),
  unique (user_id, course)
);

-- 5) Homework submissions
create table if not exists public.subs (
  id text primary key,
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  hw text not null,
  name text, phone text,
  text text, file_name text, img text,
  at text,
  grade text, note text,
  created_at timestamptz not null default now()
);

-- 6) Per-student data: lesson progress, session bookings, quiz attempt
create table if not exists public.student_data (
  user_id uuid primary key default auth.uid() references auth.users(id) on delete cascade,
  phone text not null,
  progress jsonb not null default '{}'::jsonb,
  bookings jsonb not null default '[]'::jsonb,
  attempt jsonb,
  updated_at timestamptz not null default now()
);

-- Helpers ---------------------------------------------------------------
create or replace function public.is_editor() returns boolean
language sql stable security definer set search_path = public as $$
  select exists (
    select 1 from profiles p join editors e on e.phone = p.phone
    join auth.users u on u.id = p.id
    where p.id = auth.uid()
      and (e.email is null or lower(e.email) = lower(u.email))
  );
$$;

-- Create the profile from sign-up metadata (name, phone)
create or replace function public.handle_new_user() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  insert into profiles(id, name, email, phone)
  values (new.id, trim(coalesce(new.raw_user_meta_data->>'name', '')), lower(new.email),
          regexp_replace(coalesce(new.raw_user_meta_data->>'phone', ''), '\D', '', 'g'));
  return new;
end; $$;
drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users
  for each row execute function public.handle_new_user();

-- Which of name/email/phone are already used (for friendly sign-up errors)
create or replace function public.signup_taken(p_name text, p_email text, p_phone text)
returns text[] language sql stable security definer set search_path = public as $$
  select array_remove(array[
    case when exists(select 1 from profiles where lower(trim(name)) = lower(trim(p_name))) then 'name' end,
    case when exists(select 1 from profiles where lower(email) = lower(trim(p_email))) then 'email' end,
    case when exists(select 1 from profiles where phone = p_phone) then 'phone' end
  ], null);
$$;

-- Log in by name: returns the account email for that name
create or replace function public.login_email(p_id text)
returns text language sql stable security definer set search_path = public as $$
  select email from profiles where lower(trim(name)) = lower(trim(p_id)) or lower(email) = lower(trim(p_id)) limit 1;
$$;

grant execute on function public.is_editor() to anon, authenticated;
grant execute on function public.signup_taken(text, text, text) to anon, authenticated;
grant execute on function public.login_email(text) to anon, authenticated;

-- Row level security ------------------------------------------------------
alter table public.profiles enable row level security;
alter table public.editors enable row level security;
alter table public.site enable row level security;
alter table public.regs enable row level security;
alter table public.subs enable row level security;
alter table public.student_data enable row level security;

drop policy if exists "profiles read" on public.profiles;
create policy "profiles read" on public.profiles for select using (id = auth.uid() or public.is_editor());

drop policy if exists "editors read" on public.editors;
create policy "editors read" on public.editors for select using (public.is_editor());
drop policy if exists "editors write" on public.editors;
create policy "editors write" on public.editors for all using (public.is_editor()) with check (public.is_editor());

drop policy if exists "site read" on public.site;
create policy "site read" on public.site for select using (true);
drop policy if exists "site write" on public.site;
create policy "site write" on public.site for update using (public.is_editor()) with check (public.is_editor());

drop policy if exists "regs read" on public.regs;
create policy "regs read" on public.regs for select using (user_id = auth.uid() or public.is_editor());
drop policy if exists "regs add" on public.regs;
create policy "regs add" on public.regs for insert with check (user_id = auth.uid());

drop policy if exists "subs read" on public.subs;
create policy "subs read" on public.subs for select using (user_id = auth.uid() or public.is_editor());
drop policy if exists "subs add" on public.subs;
create policy "subs add" on public.subs for insert with check (user_id = auth.uid() and grade is null);
drop policy if exists "subs grade" on public.subs;
create policy "subs grade" on public.subs for update using (public.is_editor()) with check (public.is_editor());

drop policy if exists "sd read" on public.student_data;
create policy "sd read" on public.student_data for select using (user_id = auth.uid() or public.is_editor());
drop policy if exists "sd add" on public.student_data;
create policy "sd add" on public.student_data for insert with check (user_id = auth.uid());
drop policy if exists "sd own" on public.student_data;
create policy "sd own" on public.student_data for update using (user_id = auth.uid() or public.is_editor()) with check (user_id = auth.uid() or public.is_editor());

-- API access (project created with "grant API access automatically" off)
grant usage on schema public to anon, authenticated;
grant select on public.site to anon, authenticated;
grant update on public.site to authenticated;
grant select, insert, update, delete on public.editors to authenticated;
grant select on public.profiles to authenticated;
grant select, insert on public.regs to authenticated;
grant select, insert, update on public.subs to authenticated;
grant select, insert, update on public.student_data to authenticated;
