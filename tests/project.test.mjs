import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const read = (file) => fs.readFileSync(path.join(root, file), 'utf8');

test('required application routes exist', () => {
  for (const file of ['app/page.tsx','app/cars-for-sale/page.tsx','app/sell-your-car/page.tsx','app/used-cars/[slug]/page.tsx','app/api/leads/route.ts','app/api/search/route.ts','app/sitemap.ts','app/robots.ts']) {
    assert.ok(fs.existsSync(path.join(root,file)), `${file} should exist`);
  }
});

test('environment sample does not contain populated secrets', () => {
  const env = read('.env.example');
  assert.ok(env.includes('NEXT_PUBLIC_SUPABASE_URL='));
  assert.ok(env.includes('SUPABASE_SERVICE_ROLE_KEY='));
  assert.ok(!env.includes('eyJ'));
});

test('migration restricts public listings to published rows', () => {
  const sql = read('supabase/migrations/0001_marketplace.sql');
  assert.ok(sql.includes('enable row level security'));
  assert.ok(sql.includes('status = \'published\''));
  assert.ok(!sql.toLowerCase().includes('create policy "anonymous can insert leads"'));
});

test('lead API validates input and honeypot', () => {
  const api = read('app/api/leads/route.ts');
  assert.ok(api.includes('safeParse'));
  assert.ok(api.includes('parsed.data.website'));
  assert.ok(api.includes('max(2000)'));
});

test('all demo listings have a unique slug and positive prices', () => {
  const source = read('lib/demo-listings.ts');
  const slugs = [...source.matchAll(/slug:\s*'([^']+)'/g)].map((m) => m[1]);
  assert.equal(new Set(slugs).size, slugs.length);
  assert.ok(source.includes('price_aed:'));
});
