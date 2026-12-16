import type { Metadata } from 'next';
import { mapProducts } from './products';
import data from '../../../data/market-map-timeline.json';
import Explorer from './v2/Explorer';

export const metadata: Metadata = {
  title: 'The AI Agent Market Map',
  description: 'Explore the interactive map of AI agents and infrastructure by category and over time.',
};
export default function MarketMapPage() {
  const products = mapProducts();
  return <Explorer products={products} asOf={data.asOf} />;
}
