'use client';

import { useLayoutEffect, useEffect, useRef, useState } from 'react';
import { formatMonth, monthIndex, type TimelineProduct } from '@/lib/market-map-timeline';
import './explorer.css';

type Product = TimelineProduct & { evidence?: {label:string; source:string}; description?: string; handle?: string; social?: string };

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
  useEffect(() => {
    function syncPanel() {
      const slug = location.pathname.split('/')[2];
      const selected = products.find(p => p.id === slug);
      choose(selected);
      if (selected) panel.current?.showModal();
      else panel.current?.close();
    }
    window.addEventListener('popstate', syncPanel);
    return () => window.removeEventListener('popstate', syncPanel);
  }, [products]);

  const categories = Array.from(new Set(products.map(p => p.category)));
  const start = all ? Math.min(...products.flatMap(p => p.first ? [monthIndex(p.first)] : [])) : end - 12;
  const [cinema, showCinema] = useState(false);
  const stage = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const frame = stage.current, map = grid.current;
    if (!cinema || !frame || !map) return;
    function fit() {
      if (!frame || !map) return;
      const scale = Math.min(frame.clientWidth/map.offsetWidth, frame.clientHeight/map.offsetHeight);
      map.style.transform = 'translate(-50%, -50%) scale(' + scale + ')';
    }
    const observer = new ResizeObserver(fit);
    observer.observe(frame); observer.observe(map); fit();
    return () => { observer.disconnect(); map.style.transform = ''; };
  }, [cinema]);
  const matchesAt = (p: Product, month: number) => (!category || category === p.category)
    && p.name.toLowerCase().includes(query.trim().toLowerCase())
    && (month === end ? past || p.mapped : p.first && monthIndex(p.first) <= month && (past || !p.closed || monthIndex(p.closed) > month));
  const visible = products.filter(p => matchesAt(p,month));
  // Anchor the map to the full inventory, independent of the timeline.
  const inventory = categories.map(c => products.filter(p => p.category === c))
    .sort((a,b) => b.length - a.length);
  const fixedMap = !list && !category && !query.trim();
  const matches = new Set(visible);
  const cards = inventory.map(items => ({
    c: items[0].category, capacity: items.length, group: items.filter(p => matches.has(p))
  })).filter(card => fixedMap || card.group.length);
  const groups = cards.map(card => card.group).filter(group => group.length);
  const grid = useRef<HTMLDivElement>(null);
  const previous = useRef(new Map<string, [number,number]>());
  useLayoutEffect(() => {
    const next = new Map<string, [number,number]>();
    const animate = fixedMap && !matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (fixedMap) grid.current?.querySelectorAll<HTMLElement>('[data-product]').forEach(el => {
      const id = el.dataset.product!;
      const x = el.offsetLeft, y = el.offsetTop;
      next.set(id,[x,y]);
      const old = previous.current.get(id);
      if (!animate || !previous.current.size) return;
      if (!old) {
        el.animate([{opacity:0,transform:'scale(.72)'},{opacity:1,transform:'scale(1)'}],
          {duration:420/speed,easing:'ease-out'});
      } else if (old[0] !== x || old[1] !== y) {
        el.animate([{transform:`translate(${old[0]-x}px,${old[1]-y}px)`},{transform:'translate(0,0)'}],
          {duration:380/speed,easing:'cubic-bezier(.22,.7,.25,1)'});
      }
    });
    previous.current = next;
  }, [month, fixedMap, past, names, speed]);
  const counts = Array.from({length:end-start+1}, (_,i) =>
    products.filter(p => matchesAt(p,start+i)).length);
  const peak = Math.max(1,...counts);
  const points = counts.map((n,i) => [i*600/(end-start),29-27*n/peak].join(',')).join(' ');
  const period = month === end ? 'Current' : formatMonth(month);
  const additions = visible.filter(p => p.first && monthIndex(p.first) === month).length;
  const dated = products.filter(p => p.mapped && p.first).length;
  const total = products.filter(p => p.mapped).length;
  const [focus, expand] = useState(false);
  const [notice, notify] = useState('');
  const [hover, inspect] = useState<{p: Product; x:number; y:number; above:boolean}>();
  useEffect(() => {
    function escape(e: KeyboardEvent) { if (e.key === 'Escape' && !panel.current?.open) { if (cinema) { previous.current.clear(); showCinema(false); play(false); } else expand(false); } }
    window.addEventListener('keydown', escape);
    return () => window.removeEventListener('keydown', escape);
  }, [cinema]);
  async function share() {
    try { await navigator.clipboard.writeText(location.href); notify('Link copied'); }
    catch { notify('Copy the URL from your address bar'); }
    setTimeout(() => notify(''), 2500);
  }
  async function save() {
    const canvas = document.createElement('canvas');
    canvas.width = 2400;
    canvas.height = 2 * (120 + groups.reduce((h,g) => h + 62 + Math.ceil(g.length/22)*50,0));
    const ctx = canvas.getContext('2d')!;
    ctx.scale(2,2);
    ctx.fillStyle = '#fff'; ctx.fillRect(0,0,1200,canvas.height/2);
    ctx.fillStyle = '#17191d'; ctx.font = '38px Georgia';
    ctx.fillText('The AI Agent Market Map',40,55);
    ctx.font = '16px sans-serif';
    ctx.fillText('Assistant Benchmark · ' + period + ' · ' + visible.length + ' products',40,85);
    let y = 140;
    for (const g of groups) {
      ctx.font = 'bold 18px sans-serif';
      ctx.fillText(g[0].category + '   ' + g.length,40,y);
      await Promise.all(g.map(async (p,i) => {
        const img = new Image();
        img.src = p.logo || '';
        const x = 40 + i%22*51, top = y+16+Math.floor(i/22)*50;
        try { await img.decode(); ctx.drawImage(img,x,top,38,38); }
        catch { ctx.fillText(p.name.slice(0,2),x,top+24); }
      }));
      y += 62 + Math.ceil(g.length/22)*50;
    }
    const link = document.createElement('a');
    link.download = 'assistant-benchmark-map.png'; link.href = canvas.toDataURL(); link.click();
  }
  function jump(value: number) { play(false); setMonth(value); }
  useEffect(() => {
    if (!playing) return;
    const next = month + 1;
    const timer = setTimeout(() => {
      setMonth(Math.min(next, end));
      if (next >= end) play(false);
    }, (all ? 320 : 1100) / speed);
    return () => clearTimeout(timer);
  }, [month, playing, end, speed, all]);
  return <div className={cinema ? "ab-explorer focused cinema" : focus ? "ab-explorer focused" : "ab-explorer wrap mid"} onScroll={() => inspect(undefined)}>
    {cinema && <div className="filmHead">
      <div><small>Assistant Benchmark</small><h2 className="page-title">The AI Agent Market Map</h2></div>
      <div className="stamp">{period}<small>{visible.length} products</small></div>
      <button aria-label="Exit cinema" onClick={() => {previous.current.clear(); showCinema(false); play(false);}}>×</button>
    </div>}
    <div className="intro">
      <div><h1 className="page-title">The AI Agent Market Map</h1>
      <aside className="page-sub">{visible.length} products · {groups.length} categories · Updated {new Date(asOf.slice(0,10)+'T00:00:00Z').toLocaleDateString('en-US',{month:'short',day:'numeric',year:'numeric',timeZone:'UTC'})}</aside>
      <details className="method"><summary>How dates work</summary>
        Products appear in the month of their earliest public evidence in our records, such as a launch, post, beta or waitlist. Earlier evidence may exist. Select a logo to see its source. We have dates for {dated} of {total} current products. Undated products appear only in the current snapshot.
      </details></div>
      <div className="actions">
        <button className="watch" onClick={() => {
          previous.current.clear(); directory(false); label(false); search(''); select(''); inspect(undefined);
          showCinema(true); setMonth(start); play(true);
        }}>▶ Cinema</button>
        <button onClick={() => expand(!focus)}>{focus ? '↙ Exit full screen' : '⛶ Full screen'}</button>
        <button disabled={!visible.length} onClick={save}>↓ PNG</button>
        <button onClick={share}>{notice || 'Share ↗'}</button>
      </div>
    </div>
    <div className="filters">
      <input type="search" aria-label="Search products" placeholder="Search products…" value={query} onChange={e => search(e.target.value)} />
      <select aria-label="Category" value={category} onChange={e => select(e.target.value)}>
        <option value="">All categories</option>{categories.map(c => <option key={c}>{c}</option>)}
      </select>
      <label><input type="checkbox" checked={names} disabled={list} onChange={e => label(e.target.checked)} /> Names</label>
      <label><input type="checkbox" checked={past} onChange={e => include(e.target.checked)} /> Include past</label>
      <div className="switch"><button aria-pressed={!list} onClick={() => directory(false)}>Map</button><button aria-pressed={list} onClick={() => directory(true)}>Directory</button></div>
    </div>
    <div ref={stage} className="stage"><div ref={grid} id="grid" className={[list && 'list', (list || cards.length < 2) && 'single', (names || category || query) && 'named'].filter(Boolean).join(' ')}>
      {!fixedMap && !visible.length && <button onClick={() => {search(''); select(''); jump(end);}}>No matches · Reset filters</button>}
      {cards.map(({c, capacity, group}) => {
        return <section key={c} className={fixedMap ? "anchored" : undefined}>
          <button className="title" disabled={cinema} onClick={() => {if (cinema) return; select(category ? '' : c); window.scrollTo(0,0);}}>{c}<small>{group.length}</small>{cinema ? '' : category ? '×' : '↗'}</button>
          <div className="tiles">{group.map(p => <a href={`/market-map/${p.id}`} key={p.id} data-product={p.id} className={month !== end && p.first && monthIndex(p.first) === month ? 'entry arrival' : 'entry'} aria-label={p.name} onPointerEnter={e => {
              if (e.pointerType !== 'mouse' || playing) return;
              const r = e.currentTarget.getBoundingClientRect();
              inspect({p,above:r.top>175,x:Math.max(12,Math.min(innerWidth-252,r.left-96)),y:r.top>175?r.top-6:r.bottom+6});
            }} onPointerLeave={() => inspect(undefined)} onClick={e => {
              if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
              e.preventDefault();
              history.pushState({mapPreview:true}, '', e.currentTarget.href);
              inspect(undefined); play(false); choose(p); panel.current?.showModal();
            }}>
            {p.logo ? <img src={p.logo} alt="" /> : p.name[0]}
            {(list || names || category || query) && <span>{p.name}</span>}
            {list && <small>{p.description || p.website}</small>}
          </a>)}
            {fixedMap && Array.from({length:capacity-group.length}, (_,i) =>
              <span key={'slot-'+i} aria-hidden="true" />)}
          </div>
        </section>;
      })}
    </div>
    </div>
    {hover && <div className="hint" style={{left:hover.x,top:hover.y,transform:hover.above?'translateY(-100%)':undefined}}><b>{hover.p.name}</b>{hover.p.description}</div>}
    <div className="timeline">
      <button id="play" aria-label={playing ? 'Pause' : 'Play'} onClick={() => {if (month === end) setMonth(start); play(!playing);}}>{playing ? 'Ⅱ' : '▶'}</button>
      <strong id="period">{period}<small>{month === end ? visible.length + ' shown' : '+' + additions + ' first seen'}</small></strong>
      <div className="track">
        <svg className="growth" viewBox="0 0 600 30" preserveAspectRatio="none" role="img" aria-label={`Products shown over time, from ${counts[0]} to ${counts[counts.length-1]}`}>
          <polygon points={'0,30 '+points+' 600,30'} fill="#548fff33" />
          <polyline points={points} fill="none" stroke="#82b1ff" strokeWidth="1.6" vectorEffect="non-scaling-stroke"/>
        </svg>
        <div className="rail">
        <span style={{width: ((month-start)/(end-start)*100)+'%', transitionDuration: playing && month !== start ? ((all ? 320 : 1100)/speed)+'ms' : '0ms'}} />
        <input id="slider" aria-label="Timeline" aria-valuetext={period} type="range" min={start} max={end} value={month} onChange={e => jump(+e.target.value)} /></div>
        <div><span>{formatMonth(start)}</span><span>{formatMonth(Math.floor((start+end)/2))}</span><span>Current</span></div></div>
      <select aria-label="Range" value={all ? 'all' : 'recent'} onChange={e => {setAll(e.target.value === 'all'); jump(end);}}><option value="recent">12 months</option><option value="all">All years</option></select>
      <select aria-label="Speed" value={speed} onChange={e => setSpeed(+e.target.value)}>{[1,2,0.5].map(n => <option key={n} value={n}>{n}×</option>)}</select>
      <button onClick={() => jump(end)}>Reset</button>
    </div>
    <dialog onClose={() => {
      if (history.state?.mapPreview && location.pathname === '/market-map/'+product?.id) history.back();
    }} ref={panel} aria-label="Product details">
      <button aria-label="Close" id="close" onClick={() => panel.current?.close()}>✕</button>
      {product && <>{product.logo && <img src={product.logo} alt="" />}<h2>{product.name}</h2><small>{product.category}</small>
        <p>{product.description}</p>
        {product.first ? <p>First documented · {formatMonth(monthIndex(product.first))}
          {product.evidence && <a className="evidence" href={product.evidence.source} target="_blank" rel="noreferrer">{product.evidence.label} ↗</a>}</p> : <p>First public date unknown</p>}
        {product.closed && <p>Closed · {formatMonth(monthIndex(product.closed))}</p>}
        <a href={`/market-map/${product.id}`}>View full profile →</a>
        <a href={product.website} target="_blank" rel="noreferrer">Website ↗</a>
        {product.social && <a href={product.social} target="_blank" rel="noreferrer">{product.handle} ↗</a>}</>}
    </dialog>
  </div>;
}
