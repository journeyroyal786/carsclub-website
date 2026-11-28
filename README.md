# UAE Automotive Marketplace Starter

A GitHub + Vercel-ready Next.js marketplace starter for the UAE. Includes responsive public pages, searchable demo inventory, listing detail pages, enquiry API, SEO metadata, sitemap/robots, Supabase schema and a sell-car form. Demo inventory is read-only and works without Supabase credentials.

## Requirements
- Node.js 20.9+ (Node 22 recommended)
- npm
- GitHub account
- Vercel account (deployment)
- Supabase project for persistent production data

## Run locally
1. Download/unzip this project.
2. Run `npm install`.
3. Copy `.env.example` to `.env.local`.
4. For demo mode, leave Supabase values blank.
5. Run `npm run dev` and open http://localhost:3000.

## Checks
- `npm run typecheck`
- `npm run lint`
- `npm test`
- `npm run build`

## Supabase setup
1. Create a Supabase project.
2. In Project Settings → API, copy the project URL and anon key into `.env.local`.
3. In SQL Editor, run the migration at `supabase/migrations/0001_marketplace.sql`.
4. Create a Storage bucket named `listing-images` (public images only; sensitive docs must use a private bucket).
5. The initial app reads public active listings. Demo cards are shown when the database is not configured or the query fails. Do not rely on demo fallback for production operations.

## GitHub
1. Create a repository (recommended private until launch).
2. Push this folder's contents to `main`.
3. Keep `.env.local` out of Git; `.gitignore` already excludes it.
4. Use pull requests for feature branches.

## Vercel
1. Import the GitHub repository into Vercel.
2. Framework should be detected as Next.js.
3. Set `NEXT_PUBLIC_SITE_URL` to the production canonical URL.
4. Set Supabase URL and anon key in Vercel Project → Settings → Environment Variables.
5. Deploy. Preview deployments use branch commits; production deploys from the production branch (usually `main`).
6. After domain setup, verify HTTPS, canonical redirects, Search Console and sitemap.

## Current implementation scope
- Homepage and responsive navigation
- Marketplace search/filtering using demo inventory or Supabase
- Listing detail pages
- Sell-car enquiry form (submits to API; email/CRM delivery is not configured yet)
- Dealers, guides and tools landing pages
- Metadata, Open Graph, canonical URLs, sitemap and robots
- JSON-LD for site identity and listing offers
- Supabase migration with RLS policies

## Production tasks still required
- Configure and verify Supabase project/auth and RLS in your environment
- Implement authenticated seller/dealer dashboards and listing CRUD
- Add listing moderation/admin UI
- Configure transactional email/WhatsApp provider and consent rules
- Integrate live VIN/valuation/vehicle data provider (do not display fabricated checks)
- Payment gateway and subscription workflows
- Search engine upgrade when inventory/traffic justifies it
- Legal documents, privacy/cookie consent, and UAE regulatory review
- Run the full test and deployment checklist on the actual environment

## Security notes
- Never expose the Supabase service-role key in browser code.
- Demo mode is not a production data store.
- Lead API currently validates and returns a success response but does not persist leads without a configured server-side integration. Configure persistence before launch.
- Protect API routes with rate limiting/CAPTCHA before public production traffic.


## Included technical blueprint

See `docs/WEBSITE_TECHNICAL_BLUEPRINT.pdf` for the architecture, URL plan, data model, SEO rules and deployment blueprint.
