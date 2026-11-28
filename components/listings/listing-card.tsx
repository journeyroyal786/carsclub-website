import Image from 'next/image';
import Link from 'next/link';
import type { Listing } from '@/lib/types';

const money = new Intl.NumberFormat('en-AE', { maximumFractionDigits: 0 });

export function ListingCard({ listing }: { listing: Listing }) {
  return <article className="listing-card"><Link href={`/used-cars/${listing.slug}/`} className="listing-image" aria-label={`View ${listing.title}`}><Image src={listing.image_url} alt={listing.title} fill sizes="(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 33vw" priority={false}/><span className="listing-badge">{listing.regional_spec}</span></Link><div className="listing-body"><div className="listing-price">AED {money.format(listing.price_aed)}</div><Link href={`/used-cars/${listing.slug}/`} className="listing-title">{listing.title}</Link><div className="listing-specs"><span>{listing.year}</span><span>{money.format(listing.mileage_km)} km</span><span>{listing.transmission}</span></div><div className="listing-location">{listing.location} · {listing.seller_type === 'dealer' ? 'Dealer' : 'Private seller'}</div><Link className="listing-link" href={`/used-cars/${listing.slug}/`}>View details <span aria-hidden="true">→</span></Link></div></article>;
}
