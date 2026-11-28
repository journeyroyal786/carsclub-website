import type { MetadataRoute } from 'next';
import { siteUrl, hasSupabaseConfig } from '@/lib/seo';
import { getListings } from '@/lib/listings';
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticPaths = ['', '/cars-for-sale/', '/used-cars-for-sale/', '/sell-your-car/', '/car-dealers/', '/car-tools/', '/car-guides/', '/about-us/', '/contact-us/'];
  const base = staticPaths.map((path) => ({ url: `${siteUrl}${path}`, lastModified: new Date(), changeFrequency: path === '' ? 'daily' as const : 'weekly' as const, priority: path === '' ? 1 : 0.7 }));
  const listings = hasSupabaseConfig ? await getListings() : [];
  const listingUrls = listings.map((listing) => ({ url: `${siteUrl}/used-cars/${listing.slug}/`, lastModified: new Date(listing.published_at), changeFrequency: 'weekly' as const, priority: 0.6 }));
  return [...base, ...listingUrls];
}
