-- Optional development seed data. The app has local demo fallback records too.
insert into public.listings (public_id, slug, title, make_name, model_name, year, price_aed, mileage_km, location_name, regional_spec, transmission, fuel_type, body_type, description, image_url, seller_type, status, verification_status, published_at)
values
('seed-001','2023-toyota-land-cruiser-vxr-dubai-seed-001','2023 Toyota Land Cruiser VXR','Toyota','Land Cruiser VXR',2023,249000,28000,'Dubai','GCC','Automatic','Petrol','SUV','Seed inventory only. Confirm actual details before publishing.','https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1200&q=80','dealer','published','unverified',now()),
('seed-002','2022-nissan-patrol-platinum-abu-dhabi-seed-002','2022 Nissan Patrol Platinum','Nissan','Patrol Platinum',2022,189000,41000,'Abu Dhabi','GCC','Automatic','Petrol','SUV','Seed inventory only. Confirm actual details before publishing.','https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=1200&q=80','private','published','unverified',now())
on conflict (slug) do nothing;
