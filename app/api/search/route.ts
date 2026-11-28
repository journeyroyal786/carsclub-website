import { NextResponse } from 'next/server';
import { getListings } from '@/lib/listings';
export async function GET(request: Request) {
  const url = new URL(request.url);
  const maxRaw = url.searchParams.get('maxPrice');
  const maxPrice = maxRaw && Number.isFinite(Number(maxRaw)) && Number(maxRaw) >= 0 ? Number(maxRaw) : undefined;
  const listings = await getListings({ q: url.searchParams.get('q') || undefined, make: url.searchParams.get('make') || undefined, location: url.searchParams.get('location') || undefined, body: url.searchParams.get('body') || undefined, maxPrice });
  return NextResponse.json({ data: listings, count: listings.length }, { headers: { 'Cache-Control': 'public, s-maxage=30, stale-while-revalidate=60' } });
}
