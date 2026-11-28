import type { Listing } from './types';

export const demoListings: Listing[] = [
  {
    id: 'demo-001', public_id: '10001', slug: '2023-toyota-land-cruiser-vxr-dubai-10001',
    title: '2023 Toyota Land Cruiser VXR', make: 'Toyota', model: 'Land Cruiser VXR', year: 2023,
    price_aed: 249000, mileage_km: 28000, location: 'Dubai', regional_spec: 'GCC', transmission: 'Automatic', fuel_type: 'Petrol', body_type: 'SUV',
    description: 'Well-presented Land Cruiser VXR with premium equipment. Contact the seller to confirm specification, condition and availability.',
    image_url: 'https://images.unsplash.com/photo-1519647814693-4b3c5a4f2a4d?auto=format&fit=crop&w=1200&q=80', seller_type: 'dealer', status: 'published', published_at: '2026-11-20T09:00:00Z'
  },
  {
    id: 'demo-002', public_id: '10002', slug: '2022-nissan-patrol-platinum-abu-dhabi-10002',
    title: '2022 Nissan Patrol Platinum', make: 'Nissan', model: 'Patrol Platinum', year: 2022,
    price_aed: 189000, mileage_km: 41000, location: 'Abu Dhabi', regional_spec: 'GCC', transmission: 'Automatic', fuel_type: 'Petrol', body_type: 'SUV',
    description: 'Nissan Patrol Platinum listing. Please contact the seller for inspection appointments and additional vehicle information.',
    image_url: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=1200&q=80', seller_type: 'private', status: 'published', published_at: '2026-11-19T09:00:00Z'
  },
  {
    id: 'demo-003', public_id: '10003', slug: '2024-bmw-x5-xdrive40i-sharjah-10003',
    title: '2024 BMW X5 xDrive40i', make: 'BMW', model: 'X5 xDrive40i', year: 2024,
    price_aed: 315000, mileage_km: 16500, location: 'Sharjah', regional_spec: 'GCC', transmission: 'Automatic', fuel_type: 'Petrol', body_type: 'SUV',
    description: 'BMW X5 listing with modern comfort and technology. Seller details and vehicle condition should be verified before purchase.',
    image_url: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=1200&q=80', seller_type: 'dealer', status: 'published', published_at: '2026-11-18T09:00:00Z'
  },
  {
    id: 'demo-004', public_id: '10004', slug: '2021-mercedes-benz-g63-amg-dubai-10004',
    title: '2021 Mercedes-Benz G63 AMG', make: 'Mercedes-Benz', model: 'G63 AMG', year: 2021,
    price_aed: 649000, mileage_km: 33000, location: 'Dubai', regional_spec: 'GCC', transmission: 'Automatic', fuel_type: 'Petrol', body_type: 'SUV',
    description: 'Mercedes-Benz G63 AMG offered for sale. Contact the seller to confirm options, service history and availability.',
    image_url: 'https://images.unsplash.com/photo-1520031441872-2653d5e4a8a5?auto=format&fit=crop&w=1200&q=80', seller_type: 'dealer', status: 'published', published_at: '2026-11-17T09:00:00Z'
  },
  {
    id: 'demo-005', public_id: '10005', slug: '2023-tesla-model-y-long-range-dubai-10005',
    title: '2023 Tesla Model Y Long Range', make: 'Tesla', model: 'Model Y Long Range', year: 2023,
    price_aed: 159000, mileage_km: 22000, location: 'Dubai', regional_spec: 'GCC', transmission: 'Automatic', fuel_type: 'Electric', body_type: 'SUV',
    description: 'Electric SUV listing. Confirm battery details, charging equipment, warranty and vehicle history directly with the seller.',
    image_url: 'https://images.unsplash.com/photo-1617788138017-80ad40613f67?auto=format&fit=crop&w=1200&q=80', seller_type: 'private', status: 'published', published_at: '2026-11-16T09:00:00Z'
  },
  {
    id: 'demo-006', public_id: '10006', slug: '2022-porsche-911-carrera-dubai-10006',
    title: '2022 Porsche 911 Carrera', make: 'Porsche', model: '911 Carrera', year: 2022,
    price_aed: 459000, mileage_km: 19000, location: 'Dubai', regional_spec: 'GCC', transmission: 'Automatic', fuel_type: 'Petrol', body_type: 'Coupe',
    description: 'Porsche 911 Carrera listing. Verify the specification and service documentation with the seller.',
    image_url: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1200&q=80', seller_type: 'dealer', status: 'published', published_at: '2026-11-15T09:00:00Z'
  }
];
