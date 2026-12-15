import { readFileSync } from 'node:fs';
import data from '../../../../data/market-map-timeline.json';
import Explorer from './Explorer';

export const metadata = { title: 'Market Map Preview', robots: { index: false } };

export default function Page() {
  const article = readFileSync('data/articles/the-ai-agent-market-map.md', 'utf8');
  const rows = Array.from(article.matchAll(/^- \*\*\[(.*?)\]\((.*?)\)\*\* — (.*?)(?: · \[(@.*?)\]\((.*?)\))?$/gm));
  const products = data.products.map(p => {
    const row = rows.find(r => r[2] === p.website && r[1].replaceAll(' ', '') === p.name.replaceAll(' ', ''));
    return { ...p, description: row?.[3], handle: row?.[4], social: row?.[5] };
  });
  return <Explorer products={products} asOf={data.asOf} />;
}
