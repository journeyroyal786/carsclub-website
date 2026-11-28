import type { Metadata } from 'next';
import { SellCarForm } from '@/components/sell-car-form';
export const metadata: Metadata = { title: 'Sell Your Car in UAE', description: 'Submit your vehicle information to start a car-selling enquiry in the UAE.' };
export default function SellPage(){return <div className="content-wrap container"><h1 className="page-title">Sell your car</h1><p className="lead">Share your vehicle details and we’ll record your enquiry. This starter form does not publish listings automatically.</p><SellCarForm/></div>}
