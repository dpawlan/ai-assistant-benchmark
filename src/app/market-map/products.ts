import { readFileSync } from 'node:fs';
import inventory from '../../../data/research/lifecycle/inventory.json';
import data from '../../../data/market-map-timeline.json';

export function mapProducts() {
  const article = readFileSync('data/articles/the-ai-agent-market-map.md', 'utf8');
  const rows = Array.from(article.matchAll(/^- \*\*\[(.*?)\]\((.*?)\)\*\* — (.*?)(?: · \[(@.*?)\]\((.*?)\))?$/gm));
  const products = data.products.map(p => {
    const row = rows.find(r => r[2] === p.website && r[1].replaceAll(' ', '') === p.name.replaceAll(' ', ''));
    const record = inventory.find(item => item.id === p.id);
    const evidence = record?.events
      .filter(e => p.first && e.date.slice(0,7) === p.first && e.date <= data.asOf &&
        !('timeline_eligible' in e && e.timeline_eligible === false) && e.precision !== 'year' &&
        ['announcement','launch','preview','waitlist','beta','release','app_release','public_evidence','rename','migration','relaunch'].includes(e.kind))
      .sort((a,b) => a.date.localeCompare(b.date))[0];
    return { ...p, evidence: evidence && { label: evidence.label, source: evidence.source }, description: row?.[3] || record?.description, handle: row?.[4], social: row?.[5] };
  });
  return products;
}
