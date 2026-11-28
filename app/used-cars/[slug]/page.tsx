import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getListingBySlug, getListings } from '@/lib/listings';
import { absoluteUrl } from '@/lib/seo';

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const listing = await getListingBySlug(slug);
  if (!listing) return { title: 'Vehicle not found', robots: { index: false, follow: false } };
  return {
    title: `${listing.title} for Sale in ${listing.location} | AED ${listing.price_aed.toLocaleString('en-AE')}`,
    description: `${listing.title} for sale in ${listing.location}. ${listing.year}, ${listing.mileage_km.toLocaleString('en-AE')} km, ${listing.regional_spec} specification. Contact seller to confirm details.`,
    alternates: { canonical: absoluteUrl(`/used-cars/${listing.slug}/`) },
    openGraph: { title: listing.title, description: listing.description, images: [listing.image_url], type: 'website' }
  };
}

export default async function VehiclePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const listing = await getListingBySlug(slug);
  if (!listing) notFound();
  const related = (await getListings()).filter((l) => l.id !== listing.id && (l.make === listing.make || l.body_type === listing.body_type)).slice(0, 3);
  const productSchema = {
    '@context': 'https://schema.org', '@type': 'Product', name: listing.title, description: listing.description,
    image: [listing.image_url], brand: { '@type': 'Brand', name: listing.make }, model: listing.model,
    vehicleModelDate: String(listing.year), mileageFromOdometer: { '@type': 'QuantitativeValue', value: listing.mileage_km, unitCode: 'KMT' },
    offers: { '@type': 'Offer', price: String(listing.price_aed), priceCurrency: 'AED', availability: 'https://schema.org/InStock', url: absoluteUrl(`/used-cars/${listing.slug}/`) }
  };
  return <div className="content-wrap container"><div className="breadcrumbs"><Link href="/">Home</Link> / <Link href="/cars-for-sale/">Cars for sale</Link> / {listing.make} / {listing.title}</div><div className="detail-layout"><div><div className="detail-image"><Image src={listing.image_url} alt={listing.title} fill sizes="(max-width: 700px) 100vw, 70vw" priority/></div><h1 className="page-title" style={{marginTop:20}}>{listing.title}</h1><div className="detail-price">AED {listing.price_aed.toLocaleString('en-AE')}</div><div className="detail-specs">{[['Year',listing.year],['Mileage',`${listing.mileage_km.toLocaleString('en-AE')} km`],['Location',listing.location],['Spec',listing.regional_spec],['Transmission',listing.transmission],['Fuel',listing.fuel_type]].map(([label,value])=><div className="spec-box" key={label}><small>{label}</small><strong>{value}</strong></div>)}</div><h2>Vehicle description</h2><p>{listing.description}</p><h2>Listing information</h2><p>Demo inventory is illustrative. Verify seller identity, availability, vehicle condition, specification and documentation before making a purchase decision.</p></div><aside className="seller-panel"><h3>Interested in this car?</h3><p>Contact the seller to ask questions or arrange a viewing.</p><a className="btn btn-primary" href={`mailto:info@example.com?subject=${encodeURIComponent(`Enquiry: ${listing.title}`)}`}>Email enquiry</a><a className="btn btn-outline" href="/contact-us/">Contact marketplace</a><p className="footer-note">Demo contact link. Seller contact integration is not connected yet.</p></aside></div>{related.length>0&&<section className="section"><div className="section-head"><h2>Similar vehicles</h2></div><div className="listing-grid">{related.map((l)=><article key={l.id} className="listing-card"><Link href={`/used-cars/${l.slug}/`} className="listing-image"><Image src={l.image_url} alt={l.title} fill sizes="33vw"/></Link><div className="listing-body"><div className="listing-price">AED {l.price_aed.toLocaleString('en-AE')}</div><Link className="listing-title" href={`/used-cars/${l.slug}/`}>{l.title}</Link><div className="listing-specs">{l.year} · {l.mileage_km.toLocaleString()} km</div></div></article>)}</div></section>}<script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(productSchema).replace(/</g,'\\u003c')}}/></div>;
}
