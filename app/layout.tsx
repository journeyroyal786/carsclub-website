import type { Metadata } from 'next';
import './globals.css';
import type { ReactNode } from 'react';
import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { absoluteUrl, defaultDescription, siteName, hasSupabaseConfig } from '@/lib/seo';

export const metadata: Metadata = {
  metadataBase: new URL(absoluteUrl('/')),
  title: { default: 'Cars for Sale in UAE | UAE Auto Marketplace', template: '%s | UAE Auto Marketplace' },
  description: defaultDescription,
  applicationName: siteName,
  openGraph: { type: 'website', siteName, title: 'Cars for Sale in UAE | UAE Auto Marketplace', description: defaultDescription, url: absoluteUrl('/') },
  robots: { index: hasSupabaseConfig, follow: hasSupabaseConfig }
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return <html lang="en"><body><Header/><main>{children}</main><Footer/></body></html>;
}
