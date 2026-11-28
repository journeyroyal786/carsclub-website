-- Initial marketplace schema. Review and test all policies in your own Supabase project before production.
create extension if not exists pgcrypto;

create table if not exists public.listings (
  id uuid primary key default gen_random_uuid(),
  public_id text unique,
  slug text not null unique,
  title text not null,
  make_name text not null,
  model_name text not null,
  year integer not null check (year >= 1950 and year <= 2100),
  price_aed numeric(12,2) check (price_aed is null or price_aed >= 0),
  mileage_km integer check (mileage_km is null or mileage_km >= 0),
  location_name text,
  regional_spec text,
  transmission text,
  fuel_type text,
  body_type text,
  description text,
  image_url text,
  seller_type text not null default 'private' check (seller_type in ('dealer','private')),
  status text not null default 'draft' check (status in ('draft','pending_review','approved','published','rejected','paused','sold','expired','archived')),
  verification_status text not null default 'unverified' check (verification_status in ('unverified','submitted','in_review','verified','rejected')),
  published_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.leads (
  id uuid primary key default gen_random_uuid(),
  lead_type text not null default 'general',
  buyer_name text not null,
  buyer_phone text not null,
  buyer_email text,
  message text,
  source text default 'website',
  source_page text,
  status text not null default 'new' check (status in ('new','contacted','qualified','viewing_scheduled','negotiating','won','lost','spam')),
  vehicle_make text,
  vehicle_model text,
  vehicle_year integer,
  price_aed numeric(12,2),
  location_name text,
  created_at timestamptz not null default now()
);

create index if not exists listings_status_idx on public.listings(status);
create index if not exists listings_price_idx on public.listings(price_aed);
create index if not exists listings_year_idx on public.listings(year);
create index if not exists listings_make_model_idx on public.listings(make_name, model_name);
create index if not exists listings_location_idx on public.listings(location_name);
create index if not exists listings_published_idx on public.listings(published_at desc);
create index if not exists leads_created_idx on public.leads(created_at desc);

alter table public.listings enable row level security;
alter table public.leads enable row level security;

-- Public visitors may read published listings only. Write access is intended to be server-mediated.
drop policy if exists "Published listings are publicly readable" on public.listings;
create policy "Published listings are publicly readable" on public.listings
for select using (status = 'published');

-- Lead inserts are server-side in this starter. Do not add a broad anonymous INSERT policy.
-- Service-role server API can insert; service-role key must never be exposed to clients.
