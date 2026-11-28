import Link from 'next/link';
export default function NotFound(){return <div className="content-wrap container"><h1 className="page-title">Page not found</h1><p className="lead">The page may have moved or the listing may no longer be available.</p><Link className="btn btn-primary" href="/cars-for-sale/">Browse cars</Link></div>}
