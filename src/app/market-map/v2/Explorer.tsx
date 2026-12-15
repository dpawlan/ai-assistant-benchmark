'use client';

import { useEffect, useRef, useState } from 'react';
import { formatMonth, monthIndex, type TimelineProduct } from '@/lib/market-map-timeline';
import './explorer.css';

type Product = TimelineProduct & { description?: string; handle?: string; social?: string };

export default function Explorer({ products, asOf }: { products: Product[]; asOf: string }) {
  const end = monthIndex(asOf) + 1;
  const [month, setMonth] = useState(end);
  const [all, setAll] = useState(false);
  const [playing, play] = useState(false);
  const [speed, setSpeed] = useState(1);
  const [query, search] = useState('');
  const [category, select] = useState('');
  const [names, label] = useState(false);
  const [past, include] = useState(false);
  const [list, directory] = useState(false);
  const [product, choose] = useState<Product>();
  const panel = useRef<HTMLDialogElement>(null);
  const categories = Array.from(new Set(products.map(p => p.category)));
  const start = all ? Math.min(...products.flatMap(p => p.first ? [monthIndex(p.first)] : [])) : end - 12;
  const visible = products.filter(p => (!category || category === p.category)
    && p.name.toLowerCase().includes(query.trim().toLowerCase())
    && (month === end ? past || p.mapped : p.first && monthIndex(p.first) <= month && (past || !p.closed || monthIndex(p.closed) > month)));
  const groups = categories.map(c => visible.filter(p => p.category === c)).filter(g => g.length).sort((a,b) => b.length-a.length);
  const period = month === end ? 'Current' : formatMonth(month);
  function jump(value: number) { play(false); setMonth(value); }
  useEffect(() => {
    if (!playing) return;
    let next = month + 1;
    while (next < end && !products.some(p => [p.first, p.closed].some(d => d && monthIndex(d) === next))) next++;
    const timer = setTimeout(() => {
      setMonth(Math.min(next, end));
      if (next >= end) play(false);
    }, 1100 / speed);
    return () => clearTimeout(timer);
  }, [month, playing, end, speed, products]);
  return <div className="ab-explorer">
    <h1>The AI Agent Market Map</h1>
    <aside>{visible.length} products · {groups.length} categories · Updated {asOf}</aside>
    <div className="filters">
      <input type="search" aria-label="Search products" placeholder="Search products…" value={query} onChange={e => search(e.target.value)} />
      <select aria-label="Category" value={category} onChange={e => select(e.target.value)}>
        <option value="">All categories</option>{categories.map(c => <option key={c}>{c}</option>)}
      </select>
      <label><input type="checkbox" checked={names} disabled={list} onChange={e => label(e.target.checked)} /> Names</label>
      <label><input type="checkbox" checked={past} onChange={e => include(e.target.checked)} /> Include past</label>
      <div className="switch"><button aria-pressed={!list} onClick={() => directory(false)}>Map</button><button aria-pressed={list} onClick={() => directory(true)}>Directory</button></div>
    </div>
    <div id="grid" className={[list && 'list', (list || groups.length < 2) && 'single', (names || category || query) && 'named'].filter(Boolean).join(' ')}>
      {!visible.length && <button onClick={() => {search(''); select(''); jump(end);}}>No matches · Reset filters</button>}
      {groups.map(group => {
        const c = group[0].category;
        return <section key={c} style={{'--accent': ['#007e67','#5c6dd1','#d08342','#a561a6','#278aa9','#ab655f'][categories.indexOf(c)%6]} as React.CSSProperties}>
          <button className="title" onClick={() => {select(category ? '' : c); window.scrollTo(0,0);}}>{c}<small>{group.length}</small>{category ? '×' : '↗'}</button>
          <div className="tiles">{group.map(p => <button key={p.id} className="entry" aria-label={p.name} title={p.name} onClick={() => {play(false); choose(p); panel.current?.showModal();}}>
            {p.logo ? <img src={p.logo} alt="" /> : p.name[0]}
            {(list || names || category || query) && <span>{p.name}</span>}
            {list && <small>{p.description || p.website}</small>}
          </button>)}</div>
        </section>;
      })}
    </div>
    <div className="timeline">
      <button id="play" aria-label={playing ? 'Pause' : 'Play'} onClick={() => {if (month === end) setMonth(start); play(!playing);}}>{playing ? 'Ⅱ' : '▶'}</button>
      <strong id="period">{period}</strong>
      <input id="slider" aria-label="Timeline" aria-valuetext={period} type="range" min={start} max={end} value={month} onChange={e => jump(+e.target.value)} />
      <select aria-label="Range" value={all ? 'all' : 'recent'} onChange={e => {setAll(e.target.value === 'all'); jump(end);}}><option value="recent">12 months</option><option value="all">All years</option></select>
      <select aria-label="Speed" value={speed} onChange={e => setSpeed(+e.target.value)}>{[1,2,0.5].map(n => <option key={n} value={n}>{n}×</option>)}</select>
      <button onClick={() => jump(end)}>Current</button>
    </div>
    <dialog ref={panel} aria-label="Product details">
      <button id="close" onClick={() => panel.current?.close()}>✕</button>
      {product && <>{product.logo && <img src={product.logo} alt="" />}<h2>{product.name}</h2><small>{product.category}</small>
        <p>{product.description}</p>
        {product.first && <p>First recorded · {formatMonth(monthIndex(product.first))}</p>}
        {product.closed && <p>Closed · {formatMonth(monthIndex(product.closed))}</p>}
        <a href={product.website} target="_blank" rel="noreferrer">Website ↗</a>
        {product.social && <a href={product.social} target="_blank" rel="noreferrer">{product.handle} ↗</a>}</>}
    </dialog>
  </div>;
}
