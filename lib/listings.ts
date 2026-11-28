import { demoListings } from './demo-listings';
import { getSupabaseServerClient } from './supabase/server';
import type { Listing } from './types';

export type ListingFilters = {
  q?: string;
  make?: string;
  location?: string;
  body?: string;
  minPrice?: number;
  maxPrice?: number;
};

function filterDemo(filters: ListingFilters): Listing[] {
  return demoListings.filter((listing) => {
    const search = filters.q?.toLowerCase().trim();
    const matchesText = !search || `${listing.title} ${listing.make} ${listing.model} ${listing.location}`.toLowerCase().includes(search);
    const matchesMake = !filters.make || listing.make.toLowerCase() === filters.make.toLowerCase();
    const matchesLocation = !filters.location || listing.location.toLowerCase() === filters.location.toLowerCase();
    const matchesBody = !filters.body || listing.body_type.toLowerCase() === filters.body.toLowerCase();
    const matchesMin = filters.minPrice === undefined || listing.price_aed >= filters.minPrice;
    const matchesMax = filters.maxPrice === undefined || listing.price_aed <= filters.maxPrice;
    return matchesText && matchesMake && matchesLocation && matchesBody && matchesMin && matchesMax;
  });
}

function mapDatabaseListing(row: Record<string, unknown>): Listing {
  return {
    ...row,
    id: String(row.id ?? row.public_id ?? row.slug),
    public_id: String(row.public_id ?? row.id ?? ''),
    slug: String(row.slug ?? row.public_id ?? row.id),
    title: String(row.title ?? `${row.year ?? ''} ${row.make_name ?? row.make ?? ''} ${row.model_name ?? row.model ?? ''}`.trim()),
    make: String(row.make_name ?? row.make ?? ''),
    model: String(row.model_name ?? row.model ?? ''),
    year: Number(row.year ?? 0),
    price_aed: Number(row.price_aed ?? 0),
    mileage_km: Number(row.mileage_km ?? 0),
    location: String(row.location_name ?? row.location ?? 'UAE'),
    regional_spec: String(row.regional_spec ?? 'Not specified'),
    transmission: String(row.transmission ?? 'Not specified'),
    fuel_type: String(row.fuel_type ?? 'Not specified'),
    body_type: String(row.body_type ?? 'Other'),
    description: String(row.description ?? ''),
    image_url: String(row.image_url ?? 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1200&q=80'),
    seller_type: row.seller_type === 'dealer' ? 'dealer' : 'private',
    status: row.status === 'sold' ? 'sold' : 'published',
    published_at: String(row.published_at ?? row.created_at ?? new Date().toISOString())
  } as Listing;
}

export async function getListings(filters: ListingFilters = {}): Promise<Listing[]> {
  const supabase = getSupabaseServerClient();
  if (!supabase) return filterDemo(filters);
  try {
    let query = supabase.from('listings').select('*').eq('status', 'published').order('published_at', { ascending: false }).limit(100);
    if (filters.make) query = query.ilike('make_name', filters.make);
    if (filters.location) query = query.ilike('location_name', filters.location);
    if (filters.minPrice !== undefined) query = query.gte('price_aed', filters.minPrice);
    if (filters.maxPrice !== undefined) query = query.lte('price_aed', filters.maxPrice);
    if (filters.body) query = query.ilike('body_type', filters.body);
    if (filters.q) query = query.ilike('title', `%${filters.q.replace(/[,%()]/g, '')}%`);
    const { data, error } = await query;
    if (error || !data) return [];
    return data.map((row) => mapDatabaseListing(row as Record<string, unknown>));
  } catch {
    return [];
  }
}

export async function getListingBySlug(slug: string): Promise<Listing | null> {
  const supabase = getSupabaseServerClient();
  if (supabase) {
    try {
      const { data, error } = await supabase.from('listings').select('*').eq('slug', slug).eq('status', 'published').maybeSingle();
      if (!error && data) return mapDatabaseListing(data as Record<string, unknown>);
    } catch { /* demo fallback below */ }
  }
  if (supabase) return null;
  return demoListings.find((listing) => listing.slug === slug || listing.public_id === slug) ?? null;
}
