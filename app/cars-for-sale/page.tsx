import type { Metadata } from 'next';
import { ListingCard } from '@/components/listings/listing-card';
import { SearchForm } from '@/components/listings/search-form';
import { getListings } from '@/lib/listings';

export const metadata: Metadata = { title: 'Cars for Sale in UAE', description: 'Browse cars for sale across the UAE. Filter by make, location and price and explore available vehicle listings.' };
type Params = { q?: string; make?: string; location?: string; maxPrice?: string; body?: string };
export default async function CarsPage({ searchParams }: { searchParams: Promise<Params> }) {
  const params = await searchParams;
  const maxPrice = params.maxPrice && Number.isFinite(Number(params.maxPrice)) ? Number(params.maxPrice) : undefined;
  const listings = await getListings({ q: params.q, make: params.make, location: params.location, maxPrice, body: params.body });
  return <div className="content-wrap container"><div className="breadcrumbs"><a href="/">Home</a> / Cars for Sale</div><h1 className="page-title">Cars for Sale in UAE</h1><p className="lead">Search vehicles by make, model, price and emirate. Demo inventory is shown when a database is not connected.</p><div className="search-panel"><SearchForm compact initialQuery={params.q ?? ''} initialMake={params.make ?? ''} initialLocation={params.location ?? ''} initialMaxPrice={params.maxPrice ?? ''}/></div><div className="result-tools"><span className="result-count">{listings.length} vehicles shown</span><span className="pill">Latest listings</span></div>{listings.length ? <div className="listing-grid">{listings.map((listing)=><ListingCard listing={listing} key={listing.id}/>)}</div> : <div className="empty-state">No vehicles matched these filters. Try clearing filters or searching another make or location.</div>}<section className="faq"><h2>Find cars across the UAE</h2><p>Browse cars in Dubai, Abu Dhabi, Sharjah and other emirates. Confirm price, vehicle condition, regional specification and seller details before arranging a viewing.</p></section></div>;
}
