import type { Metadata } from 'next';
import Link from 'next/link';
import { ListingCard } from '@/components/listings/listing-card';
import { getListings } from '@/lib/listings';
export const metadata: Metadata = { title: 'Used Cars for Sale in UAE', description: 'Browse used cars for sale in UAE. Compare available vehicles, price, year, mileage and location.' };
export default async function UsedCarsPage() {
 const listings=await getListings();
 return <div className="content-wrap container"><div className="breadcrumbs"><Link href="/">Home</Link> / Used Cars</div><h1 className="page-title">Used Cars for Sale in UAE</h1><p className="lead">Browse pre-owned cars and compare listing details across the UAE.</p><div className="listing-grid">{listings.map((l)=><ListingCard key={l.id} listing={l}/>)}</div><section className="faq"><h2>Buying a used car in the UAE</h2><p>Check service records, vehicle history, mileage, specifications, registration requirements and condition. Arrange an independent inspection when appropriate and verify the seller’s information.</p></section></div>;
}
