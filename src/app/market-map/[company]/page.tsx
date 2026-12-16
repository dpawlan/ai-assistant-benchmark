import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getAgentDetail } from '@/lib/data';
import { fundingChip } from '@/lib/cost';
import { formatMonth, monthIndex } from '@/lib/market-map-timeline';
import inventory from '../../../../data/research/lifecycle/inventory.json';
import data from '../../../../data/market-map-timeline.json';
import { mapProducts } from '../products';
import styles from './profile.module.css';

type Props = { params: Promise<{ company: string }> };
export const dynamicParams = false;
export function generateStaticParams() {
  return data.products.map(p => ({company:p.id}));
}

export async function generateMetadata({params}: Props): Promise<Metadata> {
  const {company} = await params;
  const p = mapProducts().find(item => item.id === company);
  if (!p) notFound();
  const title = p.name + ' · AI Agent Market Map';
  const url = 'https://assistantbenchmark.com/market-map/' + company;
  return {title, description:p.description, alternates:{canonical:url},
    openGraph:{title, description:p.description, url, siteName:'Assistant Benchmark'}};
}

export default async function Company({params}: Props) {
  const {company} = await params;
  const products = mapProducts();
  const p = products.find(item => item.id === company);
  if (!p) notFound();
  const aliases: Record<string,string> = {grokbot:'grok-bot','fo-by-wajo':'wajo-fo'};
  const agent = getAgentDetail(aliases[company] || company);
  const funding = fundingChip(agent?.funding);
  const events = (inventory.find(item => item.id === company)?.events || [])
    .filter(event => event.source && event.date <= data.asOf)
    .sort((a,b) => a.date.localeCompare(b.date));
  const peers = products.filter(item => item.mapped && item.category === p.category && item.id !== company);
  return <main className={styles.profile}>
    <a href="/market-map">← Market Map</a>
    <div className={styles.identity}>
      {p.logo && <img src={p.logo} alt="" width="76" height="76"/>}
      <div><div className={styles.category}>{p.category}{!p.mapped && ' · Historical entry'}</div>
      <h1>{p.name}</h1></div>
    </div>
    <p>{p.description}</p>
    <div className={styles.links}>
      <a href={p.website} target="_blank" rel="noreferrer">Website ↗</a>
      {p.social && <a href={p.social} target="_blank" rel="noreferrer">{p.handle} ↗</a>}
      {agent && <a href={'/agents/'+agent.slug}>{agent.overall != null ? 'Benchmark score · '+agent.overall.toFixed(1)+'/10' : 'Benchmark profile'} →</a>}
      {agent && funding && <a href={'/agents/'+agent.slug+'#funding'}>{funding} →</a>}
    </div>
    <section><h2>Product history</h2>
      <p>First documented {p.first ? 'in '+formatMonth(monthIndex(p.first)) : 'date unknown'}. Dates reflect the earliest public evidence in our records.</p>
      {events.map((e,i) => <div className={styles.event} key={i}>
        <time dateTime={e.date}>{e.precision === 'year' ? e.date.slice(0,4) : e.precision === 'month' ? formatMonth(monthIndex(e.date)) : new Date(e.date).toLocaleDateString('en-US',{dateStyle:'medium',timeZone:'UTC'})}</time>
        <a href={e.source} target="_blank" rel="noreferrer">{e.label} ↗</a>
      </div>)}
    </section>
    <section><h2>More in {p.category}</h2>
      <div className={styles.peers}>{peers.slice(0,6).map(item =>
        <a key={item.id} href={'/market-map/'+item.id}>
          {item.logo && <img src={item.logo} alt="" width="32" height="32"/>}{item.name}
        </a>)}</div>
    </section>
  </main>;
}
