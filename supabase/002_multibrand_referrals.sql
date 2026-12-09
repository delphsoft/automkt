-- BYD Drivers Argentina — catálogo multimarca, referentes, leads, puntos.
-- Ranking público: solo nombre/inicial, ciudad y nivel.
-- Perfiles: email, teléfono y CUIT no se exponen a SELECT público.

create table if not exists public.brands (
  slug text primary key,
  name text not null,
  program_active boolean not null default false
);

create table if not exists public.models (
  slug text primary key,
  brand_slug text not null references public.brands(slug),
  name text not null,
  powertrain text not null,
  price_usd integer not null,
  commission_usd integer not null default 0,
  points integer not null default 0,
  program_active boolean not null default false,
  reserve_usd integer not null default 500
);

create table if not exists public.referrers (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade,
  code text unique not null,
  display_name text not null,
  city text,
  level text not null default 'bronce',
  sales_count integer not null default 0,
  points_balance integer not null default 0,
  payout_alias_cipher text,
  created_at timestamptz not null default now()
);

create table if not exists public.leads (
  id uuid primary key default gen_random_uuid(),
  name text,
  email text,
  phone text,
  city text,
  model_slug text references public.models(slug),
  referrer_id uuid references public.referrers(id),
  stage text not null default 'lead',
  profile jsonb default '{}'::jsonb,
  summary text,
  created_at timestamptz not null default now(),
  check (stage in ('lead','test_drive','reserva','venta','entrega','reversada'))
);

create table if not exists public.sales (
  id uuid primary key default gen_random_uuid(),
  lead_id uuid references public.leads(id),
  referrer_id uuid references public.referrers(id),
  model_slug text references public.models(slug),
  delivered_at timestamptz,
  reversed_at timestamptz,
  commission_usd integer not null default 0,
  created_at timestamptz not null default now()
);

create table if not exists public.point_ledger (
  id bigserial primary key,
  referrer_id uuid not null references public.referrers(id),
  delta integer not null,
  reason text not null,
  sale_id uuid references public.sales(id),
  created_at timestamptz not null default now()
);

create table if not exists public.rewards (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  points integer not null
);

create table if not exists public.redemptions (
  id uuid primary key default gen_random_uuid(),
  referrer_id uuid not null references public.referrers(id),
  reward_id uuid not null references public.rewards(id),
  created_at timestamptz not null default now()
);

alter table public.brands enable row level security;
alter table public.models enable row level security;
alter table public.referrers enable row level security;
alter table public.leads enable row level security;
alter table public.sales enable row level security;
alter table public.point_ledger enable row level security;
alter table public.rewards enable row level security;
alter table public.redemptions enable row level security;

create policy brands_read on public.brands for select using (true);
create policy models_read on public.models for select using (true);
create policy rewards_read on public.rewards for select using (true);

-- Ranking público: no exponer PII de profiles.
create or replace view public.ranking_public as
  select left(display_name, 1) || '.' as initial,
         city,
         level,
         sales_count
  from public.referrers;

grant select on public.ranking_public to anon, authenticated;

-- Corrección PII: profiles no deben ser públicos (email, teléfono, CUIT).
do $$
begin
  if exists (select 1 from pg_tables where schemaname = 'public' and tablename = 'profiles') then
    execute 'drop policy if exists "Users can view all profiles" on public.profiles';
    execute 'create policy profiles_self_select on public.profiles for select using (auth.uid() = id)';
  end if;
end $$;

create or replace function public.become_referrer(
  p_display_name text,
  p_city text,
  p_model_slug text
) returns text
language plpgsql
security definer
set search_path = public
as $$
declare
  v_code text;
begin
  if auth.uid() is null then
    raise exception 'auth required';
  end if;
  v_code := 'BYD-' || upper(substr(replace(gen_random_uuid()::text, '-', ''), 1, 6));
  insert into public.referrers (user_id, code, display_name, city)
  values (auth.uid(), v_code, p_display_name, p_city)
  on conflict do nothing;
  return v_code;
end;
$$;

create or replace function public.create_lead(
  p_name text,
  p_email text,
  p_phone text,
  p_city text,
  p_model_slug text,
  p_referrer_code text,
  p_profile jsonb,
  p_summary text
) returns uuid
language plpgsql
security definer
set search_path = public
as $$
declare
  v_id uuid;
  v_ref uuid;
begin
  select id into v_ref from public.referrers where code = upper(coalesce(p_referrer_code, '')) limit 1;
  insert into public.leads (name, email, phone, city, model_slug, referrer_id, profile, summary)
  values (p_name, p_email, p_phone, p_city, p_model_slug, v_ref, coalesce(p_profile, '{}'::jsonb), p_summary)
  returning id into v_id;
  return v_id;
end;
$$;

create or replace function public.redeem_reward(p_reward_id uuid) returns boolean
language plpgsql
security definer
set search_path = public
as $$
declare
  v_ref uuid;
  v_pts integer;
  v_need integer;
begin
  select id, points_balance into v_ref, v_pts from public.referrers where user_id = auth.uid();
  if v_ref is null then raise exception 'not a referrer'; end if;
  select points into v_need from public.rewards where id = p_reward_id;
  if v_need is null or v_pts < v_need then return false; end if;
  insert into public.point_ledger (referrer_id, delta, reason) values (v_ref, -v_need, 'redeem');
  update public.referrers set points_balance = points_balance - v_need where id = v_ref;
  insert into public.redemptions (referrer_id, reward_id) values (v_ref, p_reward_id);
  return true;
end;
$$;

insert into public.brands (slug, name, program_active) values
  ('byd', 'BYD', true)
on conflict (slug) do update set program_active = excluded.program_active;

insert into public.models (slug, brand_slug, name, powertrain, price_usd, commission_usd, points, program_active) values
  ('dolphin-mini', 'byd', 'BYD Dolphin Mini', 'BEV', 22990, 690, 1100, true),
  ('yuan-pro', 'byd', 'BYD Yuan Pro', 'BEV', 29990, 900, 1500, true),
  ('atto-2', 'byd', 'BYD Atto 2 DM-i', 'PHEV', 31990, 960, 1600, true),
  ('song-pro', 'byd', 'BYD Song Pro DM-i', 'PHEV', 34990, 1050, 1800, true),
  ('shark', 'byd', 'BYD Shark', 'PHEV', 59990, 1800, 3000, true),
  ('seal-5', 'byd', 'BYD Seal 5 DM-i', 'PHEV', 31990, 960, 1600, true),
  ('seal-u', 'byd', 'BYD Seal U DM-i', 'PHEV', 47990, 1440, 2200, true)
on conflict (slug) do update set
  price_usd = excluded.price_usd,
  commission_usd = excluded.commission_usd,
  points = excluded.points,
  program_active = excluded.program_active;

insert into public.rewards (name, points) values
  ('Service oficial de 10.000 km', 1500),
  ('Accesorios oficiales', 2500),
  ('Bonificación en el seguro', 4000),
  ('Service completo y revisión de batería', 7000),
  ('Crédito para el próximo BYD', 12000)
on conflict do nothing;
