import type { Metadata } from 'next';
export const metadata:Metadata={title:'Contact Us',description:'Contact the UAE Auto Marketplace team.'};
export default function ContactPage(){return <div className="content-wrap container"><h1 className="page-title">Contact us</h1><p className="lead">This development build has no customer support mailbox configured yet. Configure an official email address and contact form delivery before launch.</p><div className="info-card"><h3>Support</h3><p>Set your support email in the production environment and update this page before going live.</p></div></div>}
