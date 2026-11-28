import Link from 'next/link';

const nav = [
  ['Buy Cars', '/cars-for-sale/'], ['Sell Your Car', '/sell-your-car/'],
  ['Dealers', '/car-dealers/'], ['Tools', '/car-tools/'], ['Guides', '/car-guides/']
];

export function Header() {
  return (
    <header className="site-header">
      <div className="header-inner container">
        <Link href="/" className="brand" aria-label="UAE Auto Marketplace home"><span className="brand-mark">A</span><span>UAE<span className="brand-accent">AUTO</span></span></Link>
        <nav className="desktop-nav" aria-label="Main navigation">
          {nav.map(([label, href]) => <Link href={href} key={label}>{label}</Link>)}
        </nav>
        <div className="header-actions"><Link className="btn btn-outline btn-small" href="/sell-your-car/">Sell a car</Link><Link className="btn btn-dark btn-small" href="/car-dealers/">Dealer access</Link></div>
      </div>
      <nav className="mobile-nav container" aria-label="Mobile navigation">
        {nav.slice(0, 4).map(([label, href]) => <Link key={label} href={href}>{label}</Link>)}
      </nav>
    </header>
  );
}
