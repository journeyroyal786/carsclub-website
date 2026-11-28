'use client';

import { useRouter } from 'next/navigation';
import { useState, type FormEvent } from 'react';

export function SearchForm({ compact = false, initialQuery = '', initialMake = '', initialLocation = '', initialMaxPrice = '' }: { compact?: boolean; initialQuery?: string; initialMake?: string; initialLocation?: string; initialMaxPrice?: string }) {
  const router = useRouter();
  const [q, setQ] = useState(initialQuery);
  const [make, setMake] = useState(initialMake);
  const [location, setLocation] = useState(initialLocation);
  const [maxPrice, setMaxPrice] = useState(initialMaxPrice);
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const params = new URLSearchParams();
    if (q.trim()) params.set('q', q.trim());
    if (make) params.set('make', make);
    if (location) params.set('location', location);
    if (maxPrice) params.set('maxPrice', maxPrice);
    const query = params.toString();
    router.push(`/cars-for-sale/${query ? `?${query}` : ''}`);
  }
  return <form className={`search-form ${compact ? 'search-form-compact' : ''}`} onSubmit={submit}>
    <label className="search-field"><span>Keyword</span><input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Make, model or keyword" /></label>
    <label className="search-field"><span>Make</span><select value={make} onChange={(e) => setMake(e.target.value)}><option value="">Any make</option>{['Toyota','Nissan','BMW','Mercedes-Benz','Tesla','Porsche'].map((v) => <option key={v}>{v}</option>)}</select></label>
    <label className="search-field"><span>Location</span><select value={location} onChange={(e) => setLocation(e.target.value)}><option value="">Anywhere in UAE</option>{['Dubai','Abu Dhabi','Sharjah','Ajman','Ras Al Khaimah','Fujairah'].map((v) => <option key={v}>{v}</option>)}</select></label>
    <label className="search-field"><span>Maximum price</span><select value={maxPrice} onChange={(e) => setMaxPrice(e.target.value)}><option value="">Any price</option><option value="50000">AED 50,000</option><option value="100000">AED 100,000</option><option value="200000">AED 200,000</option><option value="500000">AED 500,000</option></select></label>
    <button className="btn btn-primary search-button" type="submit">Search cars</button>
  </form>;
}
