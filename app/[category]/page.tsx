import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ListingCard } from '@/components/listings/listing-card';
import { getListings } from '@/lib/listings';

const categories: Record<string, { title: string; description: string; body?: string; keyword?: string }> = {
  'suv-cars-for-sale': { title: 'SUVs for Sale in UAE', description: 'Browse SUVs for sale across the UAE.', body: 'SUV' },
  'luxury-cars-for-sale': { title: 'Luxury Cars for Sale in UAE', description: 'Browse premium and luxury vehicles for sale across the UAE.' },
  'electric-cars-for-sale': { title: 'Electric Cars for Sale in UAE', description: 'Explore electric vehicles listed in the UAE.', keyword: 'Electric' },
  'sports-cars-for-sale': { title: 'Sports Cars for Sale in UAE', description: 'Discover sports cars and performance vehicles listed in the UAE.' },
  'pickup-trucks-for-sale': { title: 'Pickup Trucks for Sale in UAE', description: 'Browse pickup trucks for sale across the UAE.', body: 'Pickup' },
  'new-cars-for-sale': { title: 'New Cars for Sale in UAE', description: 'Explore new and recent model cars listed across the UAE.' },
  'cars-for-export': { title: 'Cars for Export from UAE', description: 'Explore vehicles and learn about the UAE export process.' },
  'motorcycles-for-sale': { title: 'Motorcycles for Sale in UAE', description: 'Browse motorcycles and motorbikes listed in the UAE.' },
  'number-plates-for-sale': { title: 'Number Plates for Sale in UAE', description: 'Explore UAE number plate listings and information.' }
};
export function generateMetadata({ params }: { params: Promise<{ category: string }> }): Promise<Metadata> {
  return params.then(({ category }) => categories[category] ? { title: categories[category].title, description: categories[category].description } : {});
}
export default async function CategoryLanding({ params }: { params: Promise<{ category: string }> }) {
  const { category } = await params;
  const config = categories[category];
  if (!config) notFound();
  const inventory = await getListings({ body: config.body, q: config.keyword });
  return <div className="content-wrap container"><h1 className="page-title">{config.title}</h1><p className="lead">{config.description} Confirm all vehicle details with sellers before purchase.</p>{inventory.length ? <div className="listing-grid">{inventory.map((item) => <ListingCard listing={item} key={item.id}/>)}</div> : <div className="empty-state">No demo inventory currently matches this category. Browse all cars to see available listings.</div>}</div>;
}
