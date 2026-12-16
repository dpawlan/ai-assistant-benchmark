import type { Metadata } from 'next';
import { readFileSync } from 'node:fs';
import inventory from '../../../data/research/lifecycle/inventory.json';
import data from '../../../data/market-map-timeline.json';
import Explorer from './v2/Explorer';

export const metadata: Metadata = {
  title: 'The AI Agent Market Map',
  description: 'Explore the interactive map of AI agents and infrastructure by category and over time.',
};
export default function MarketMapPage() {
  const article = readFileSync('data/articles/the-ai-agent-market-map.md', 'utf8');
  const rows = Array.from(article.matchAll(/^- \*\*\[(.*?)\]\((.*?)\)\*\* — (.*?)(?: · \[(@.*?)\]\((.*?)\))?$/gm));
  const products = data.products.map(p => {
    const row = rows.find(r => r[2] === p.website && r[1].replaceAll(' ', '') === p.name.replaceAll(' ', ''));
    const evidence = inventory.find(item => item.id === p.id)?.events
      .filter(e => p.first && e.date.slice(0,7) === p.first && e.date <= data.asOf &&
        !('timeline_eligible' in e && e.timeline_eligible === false) && e.precision !== 'year' &&
        ['announcement','launch','preview','waitlist','beta','release','app_release','public_evidence','rename','migration','relaunch'].includes(e.kind))
      .sort((a,b) => a.date.localeCompare(b.date))[0];
    return { ...p, evidence: evidence && { label: evidence.label, source: evidence.source }, description: row?.[3], handle: row?.[4], social: row?.[5] };
  });
  return <Explorer products={products} asOf={data.asOf} />;
}
