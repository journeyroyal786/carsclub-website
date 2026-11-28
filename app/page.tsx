import Image from 'next/image';
import Link from 'next/link';
import { ListingCard } from '@/components/listings/listing-card';
import { SearchForm } from '@/components/listings/search-form';
import { getListings } from '@/lib/listings';
import { absoluteUrl } from '@/lib/seo';

export const revalidate = 60;

export default async function HomePage() {
  const listings = await getListings();
  const featured = listings.slice(0, 6);
  const siteSchema = { '@context': 'https://schema.org', '@type': 'WebSite', name: 'UAE Auto Marketplace', url: absoluteUrl('/'), potentialAction: { '@type': 'SearchAction', target: `${absoluteUrl('/cars-for-sale/')}?q={search_term_string}`, 'query-input': 'required name=search_term_string' } };
  return <>
    <section className="hero"><div className="container hero-inner"><div><span className="eyebrow">UAE car marketplace</span><h1>Find the car that<br/>fits your next chapter.</h1><p>Explore new and used cars from sellers across Dubai, Abu Dhabi, Sharjah and the UAE.</p><div className="search-panel"><SearchForm/></div></div><div className="hero-image"><Image src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1200&q=80" alt="Car on the road" fill sizes="(max-width: 900px) 100vw, 50vw" priority/></div></div></section>
    <section className="section container"><div className="section-head"><div><h2>Browse by category</h2><p>Start with the type of vehicle you want.</p></div></div><div className="category-grid">{[['🚙','SUVs','/suv-cars-for-sale/'],['🚘','Sedans','/cars-for-sale/?body=Sedan'],['🏎️','Sports cars','/sports-cars-for-sale/'],['⚡','Electric','/electric-cars-for-sale/'],['🛻','Pickup trucks','/pickup-trucks-for-sale/'],['✨','Luxury','/luxury-cars-for-sale/']].map(([icon,name,url])=><Link className="category-tile" href={url} key={name}><span className="category-icon">{icon}</span>{name}</Link>)}</div></section>
    <section className="section section-muted"><div className="container"><div className="section-head"><div><h2>Recently listed cars</h2><p>Explore sample inventory from across the UAE.</p></div><Link className="text-link" href="/cars-for-sale/">View all cars →</Link></div><div className="listing-grid">{featured.map((listing)=><ListingCard listing={listing} key={listing.id}/>)}</div></div></section>
    <section className="section container"><div className="section-head"><div><h2>Popular brands</h2><p>Browse vehicles by manufacturer.</p></div></div><div className="brand-grid">{['Toyota','Nissan','Mercedes-Benz','BMW','Lexus','Porsche','Land Rover','Honda','Tesla','Hyundai','Kia','Audi'].map((brand)=><Link className="brand-tile" href={`/cars-for-sale/?make=${encodeURIComponent(brand)}`} key={brand}>{brand}</Link>)}</div></section>
    <section className="section section-muted"><div className="container"><div className="section-head"><div><h2>Browse by emirate</h2><p>Find vehicles close to you.</p></div></div><div className="location-grid">{['Dubai','Abu Dhabi','Sharjah','Ajman','Ras Al Khaimah','Fujairah','Umm Al Quwain'].map((location)=><Link className="location-tile" href={`/cars-for-sale/?location=${encodeURIComponent(location)}`} key={location}>{location} <span>→</span></Link>)}</div></div></section>
    <section className="section container"><div className="promo"><div><h2>Ready to sell your car?</h2><p>Submit your vehicle details and connect with interested buyers.</p></div><Link className="btn" href="/sell-your-car/">List your car</Link></div></section>
    <section className="section container"><div className="section-head"><div><h2>Automotive tools</h2><p>Useful resources for your next vehicle decision.</p></div><Link href="/car-tools/" className="text-link">Explore tools →</Link></div><div className="info-grid">{[['Car valuation','Explore what influences a vehicle’s value.'],['Finance calculator','Estimate monthly repayments.'],['Inspection checklist','Review important checks before buying.']].map(([title,desc])=><div className="info-card" key={title}><h3>{title}</h3><p>{desc}</p></div>)}</div></section>
    <section className="section section-muted"><div className="container"><div className="section-head"><div><h2>UAE car buying guides</h2><p>Practical information for buyers and sellers.</p></div><Link className="text-link" href="/car-guides/">Browse guides →</Link></div><div className="info-grid">{[['Used car buying checklist','What to review before you purchase.'],['GCC specification explained','Understand regional vehicle specifications.'],['Selling a car in the UAE','Prepare your listing and documents.']].map(([title,desc])=><article className="info-card" key={title}><h3>{title}</h3><p>{desc}</p></article>)}</div></div></section>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(siteSchema).replace(/</g,'\\u003c')}}/>
  </>;
}
