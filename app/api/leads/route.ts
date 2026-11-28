import { z } from 'zod';
import { NextResponse } from 'next/server';
import { getSupabaseServerClient } from '@/lib/supabase/server';

const leadSchema = z.object({
  lead_type: z.string().max(40).optional(),
  name: z.string().trim().min(2).max(100),
  phone: z.string().trim().min(7).max(25),
  email: z.string().trim().email().max(200).or(z.literal('')).optional(),
  make: z.string().trim().max(80).optional(),
  model: z.string().trim().max(80).optional(),
  year: z.coerce.number().int().min(1950).max(new Date().getFullYear() + 1).optional(),
  price_aed: z.preprocess((value) => value === '' ? undefined : value, z.coerce.number().min(0).max(100000000).optional()),
  location: z.string().trim().max(80).optional(),
  message: z.string().trim().max(2000).optional(),
  website: z.string().max(300).optional()
});

export async function POST(request: Request) {
  try {
    const body: unknown = await request.json();
    const parsed = leadSchema.safeParse(body);
    if (!parsed.success) return NextResponse.json({ error: 'Please check the required fields and try again.' }, { status: 400 });
    // Simple honeypot: silently accept bot submissions without storing them.
    if (parsed.data.website) return NextResponse.json({ ok: true });
    const data = parsed.data;
    const supabase = getSupabaseServerClient();
    if (supabase) {
      const { error } = await supabase.from('leads').insert({
        lead_type: data.lead_type || 'general', buyer_name: data.name, buyer_phone: data.phone,
        buyer_email: data.email || null, message: data.message || null,
        source: 'website', source_page: '/sell-your-car/', status: 'new',
        vehicle_make: data.make || null, vehicle_model: data.model || null,
        vehicle_year: data.year || null, price_aed: data.price_aed || null, location_name: data.location || null
      });
      if (error) return NextResponse.json({ error: 'We could not save your enquiry. Please try again later.' }, { status: 503 });
      return NextResponse.json({ ok: true, persisted: true }, { status: 201 });
    }
    // Demo mode intentionally does not persist user data.
    return NextResponse.json({ ok: true, persisted: false, mode: 'demo' }, { status: 201 });
  } catch {
    return NextResponse.json({ error: 'Invalid request. Please try again.' }, { status: 400 });
  }
}
