-- FleetFlow Supabase Schema
-- Run this in the Supabase SQL Editor (Project → SQL Editor)

-- ============================================================
-- PROFILES (extends auth.users)
-- ============================================================
create table public.profiles (
  id          uuid primary key references auth.users(id) on delete cascade,
  full_name   text not null,
  role        text not null check (role in ('manager','dispatcher','safety_officer','financial_analyst')),
  created_at  timestamptz default now()
);
alter table public.profiles enable row level security;
create policy "Users can read own profile" on public.profiles for select using (auth.uid() = id);
create policy "Users can update own profile" on public.profiles for update using (auth.uid() = id);

-- Auto-create profile on signup
create or replace function public.handle_new_user()
returns trigger language plpgsql security definer as $$
begin
  insert into public.profiles (id, full_name, role)
  values (new.id, new.raw_user_meta_data->>'full_name', coalesce(new.raw_user_meta_data->>'role','dispatcher'));
  return new;
end;
$$;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- ============================================================
-- VEHICLES
-- ============================================================
create table public.vehicles (
  id               uuid primary key default gen_random_uuid(),
  name             text not null,
  license_plate    text not null unique,
  capacity         numeric not null,
  odometer         numeric default 0,
  acquisition_cost numeric default 0,
  status           text not null default 'available'
                     check (status in ('available','on_trip','in_shop','retired')),
  created_at       timestamptz default now()
);
alter table public.vehicles enable row level security;
create policy "Authenticated users can read vehicles" on public.vehicles for select to authenticated using (true);
create policy "Managers can insert vehicles" on public.vehicles for insert to authenticated with check (
  (select role from public.profiles where id = auth.uid()) in ('manager')
);
create policy "Managers/dispatchers can update vehicles" on public.vehicles for update to authenticated using (
  (select role from public.profiles where id = auth.uid()) in ('manager','dispatcher','safety_officer')
);
create policy "Managers can delete vehicles" on public.vehicles for delete to authenticated using (
  (select role from public.profiles where id = auth.uid()) = 'manager'
);

-- ============================================================
-- DRIVERS
-- ============================================================
create table public.drivers (
  id              uuid primary key default gen_random_uuid(),
  name            text not null,
  license_expiry  date not null,
  safety_score    numeric default 100 check (safety_score >= 0 and safety_score <= 100),
  status          text not null default 'available'
                    check (status in ('available','on_duty','suspended')),
  created_at      timestamptz default now()
);
alter table public.drivers enable row level security;
create policy "Authenticated users can read drivers" on public.drivers for select to authenticated using (true);
create policy "Managers can insert drivers" on public.drivers for insert to authenticated with check (
  (select role from public.profiles where id = auth.uid()) in ('manager')
);
create policy "Managers/dispatchers can update drivers" on public.drivers for update to authenticated using (
  (select role from public.profiles where id = auth.uid()) in ('manager','dispatcher','safety_officer')
);
create policy "Managers can delete drivers" on public.drivers for delete to authenticated using (
  (select role from public.profiles where id = auth.uid()) = 'manager'
);

-- ============================================================
-- TRIPS
-- ============================================================
create table public.trips (
  id                uuid primary key default gen_random_uuid(),
  vehicle_id        uuid references public.vehicles(id) on delete set null,
  driver_id         uuid references public.drivers(id) on delete set null,
  cargo_weight      numeric not null,
  expected_distance numeric not null,
  revenue           numeric default 0,
  status            text not null default 'draft'
                      check (status in ('draft','dispatched','completed','cancelled')),
  created_at        timestamptz default now()
);
alter table public.trips enable row level security;
create policy "Authenticated users can read trips" on public.trips for select to authenticated using (true);
create policy "Managers/dispatchers can insert trips" on public.trips for insert to authenticated with check (
  (select role from public.profiles where id = auth.uid()) in ('manager','dispatcher')
);
create policy "Managers/dispatchers can update trips" on public.trips for update to authenticated using (
  (select role from public.profiles where id = auth.uid()) in ('manager','dispatcher')
);

-- ============================================================
-- EXPENSES
-- ============================================================
create table public.expenses (
  id         uuid primary key default gen_random_uuid(),
  vehicle_id uuid references public.vehicles(id) on delete cascade,
  type       text not null check (type in ('fuel','maintenance')),
  cost       numeric not null check (cost >= 0),
  liters     numeric default 0,
  date       date not null,
  notes      text default '',
  created_at timestamptz default now()
);
alter table public.expenses enable row level security;
create policy "Authenticated users can read expenses" on public.expenses for select to authenticated using (true);
create policy "Managers/safety can insert expenses" on public.expenses for insert to authenticated with check (
  (select role from public.profiles where id = auth.uid()) in ('manager','safety_officer')
);
create policy "Managers/safety can update expenses" on public.expenses for update to authenticated using (
  (select role from public.profiles where id = auth.uid()) in ('manager','safety_officer')
);
