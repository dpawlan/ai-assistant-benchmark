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
  const matchesFilter = (p: Product) => (!category || category === p.category)
    && p.name.toLowerCase().includes(query.trim().toLowerCase());
  const matchesAt = (p: Product, month: number) => matchesFilter(p)
    && (month === end ? past || p.mapped : p.first && monthIndex(p.first) <= month && (past || !p.closed || monthIndex(p.closed) > month));
  const visible = products.filter(p => matchesAt(p,month));
  // Anchor the map to the full inventory, independent of the timeline.
  const inventory = categories.map(c => products.filter(p => p.category === c))
    .sort((a,b) => b.length - a.length);
  const fixedMap = !list && !category && !query.trim();
  const matches = new Set(visible);
  const cards = inventory.map(items => ({
    c: items[0].category, slots: [...items].sort((a,b) => (a.first || "z").localeCompare(b.first || "z")), group: items.filter(p => matches.has(p))
  })).filter(card => fixedMap || card.group.length);
  const groups = cards.map(card => card.group).filter(group => group.length);
  const grid = useRef<HTMLDivElement>(null);

  const closing = (p: Product) => month < end && !!p.closed && monthIndex(p.closed) === month
    && matchesAt(p, month - 1);

  const duration = (all ? 420 : !past && products.some(closing) ? 1900 : 1350) / speed;
  // Reserve the full category height but animate between consecutive packed grids.
  useLayoutEffect(() => {
    if (!fixedMap || !grid.current || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const effects: Animation[] = [];
    for (const tiles of grid.current.querySelectorAll<HTMLElement>('.tiles')) {
      const cells = Array.from(tiles.children) as HTMLElement[];
      const hasExit = tiles.querySelector('.departure') !== null;
      const delay = hasExit ? duration * .56 : 0;
      const span = duration - delay;
      const arrivals = tiles.querySelectorAll('.arrival').length;
      let rank = 0;
      for (const cell of cells) {
        if (cell.classList.contains('arrival')) {
          const stagger = rank++ / Math.max(1, arrivals - 1);
          effects.push(cell.animate([
            {opacity:0,transform:'translateY(6px) scale(.55)'},
            {opacity:1,transform:'scale(1.06)',offset:.72},
            {opacity:1,transform:'scale(1)'}
          ], {delay:delay + span * ((hasExit ? .4 : .06) + (hasExit ? .24 : .55) * stagger), duration:span * .35, fill:'backwards', easing:'ease-out'}));
        } else if (cell.dataset.from) {
          const source = cells[Number(cell.dataset.from)];
          if (!source) continue;
          const dx = source.offsetLeft - cell.offsetLeft, dy = source.offsetTop - cell.offsetTop;
          const from = 'translate('+dx+'px,'+dy+'px)';
          if (cell.classList.contains('departure')) {
            effects.push(cell.animate([
              {transform:from,opacity:1,offset:0}, {transform:from,opacity:1,offset:.42},
              {transform:from+' scale(.35)',opacity:0,offset:.56},
              {transform:from+' scale(.35)',opacity:0}
            ], {duration,fill:'both',easing:'linear'}));
          } else if (dx || dy) {
            // Wrap at row edges instead of crossing the intervening logos.
            const path = dy ? [
              {transform:from,opacity:1},
              {transform:'translate('+(dx-16)+'px,'+dy+'px)',opacity:0,offset:.45},
              {transform:'translateX(16px)',opacity:0,offset:.46},
              {transform:'none',opacity:1}
            ] : [{transform:from},{transform:'none'}];
            effects.push(cell.animate(path,{delay,duration:span*.68,fill:'backwards',easing:'cubic-bezier(.35,0,.2,1)'}));
          }
        }
      }
    }
    return () => effects.forEach(effect => effect.cancel());
  }, [month, fixedMap, past, names, duration, cinema, start]);

  const counts = Array.from({length:end-start+1}, (_,i) =>
    products.filter(p => matchesAt(p,start+i)).length);
  const peak = Math.max(1,...counts);
  const points = counts.map((n,i) => [i*600/(end-start),29-27*n/peak].join(',')).join(' ');
  const period = month === end ? 'Current' : formatMonth(month);
  // Count events independently of current membership so closed products stay in the arrival total.
  const through = Math.min(month, end - 1);
  const yearStart = Math.floor(through / 12) * 12;
  const yearToDate = (field: 'first' | 'closed') => products.filter(p => {
    const date = p[field];
    if (!date || !matchesFilter(p)) return false;
    const index = monthIndex(date);
    return index >= yearStart && index <= through;
  }).length;
  const additions = yearToDate('first');
  const shutdowns = yearToDate('closed');
  const changes = <small className="changes">
    {cinema ? 'YTD · ' : 'Year to date'}<span>+{additions} first seen</span>{' '}<span>{shutdowns ? '−' : ''}{shutdowns} shutdown{shutdowns === 1 ? '' : 's'}</span>
  </small>;
  const dated = products.filter(p => p.mapped && p.first).length;
  const total = products.filter(p => p.mapped).length;
  const [focus, expand] = useState(false);
  const [notice, notify] = useState('');
  const [hover, inspect] = useState<{p: Product; x:number; y:number; above:boolean}>();
  useEffect(() => {
    function escape(e: KeyboardEvent) { if (e.key === 'Escape' && !panel.current?.open) { if (cinema) { showCinema(false); play(false); } else expand(false); } }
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
    }, duration);
    return () => clearTimeout(timer);
  }, [month, playing, end, duration]);
  return <div className={cinema ? "ab-explorer focused cinema" : focus ? "ab-explorer focused" : "ab-explorer wrap mid"} onScroll={() => inspect(undefined)}>
    {cinema && <div className="filmHead">
      <div><small>Assistant Benchmark</small><h2 className="page-title">The AI Agent Market Map</h2></div>
      <div className="stamp">{period}<small>{visible.length} products</small>{changes}</div>
      <button aria-label="Exit cinema" onClick={() => {showCinema(false); play(false);}}>×</button>
    </div>}
    <div className="intro">
      <div><h1 className="page-title">The AI Agent Market Map</h1>
      <aside className="page-sub">{visible.length} products · {groups.length} categories · Updated {new Date(asOf.slice(0,10)+'T00:00:00Z').toLocaleDateString('en-US',{month:'short',day:'numeric',year:'numeric',timeZone:'UTC'})}</aside>
      <details className="method"><summary>How dates work</summary>
        Products appear in the month of their earliest public evidence in our records, such as a launch, post, beta or waitlist. Earlier evidence may exist. Select a logo to see its source. We have dates for {dated} of {total} current products. Year-to-date totals count first appearances and documented shutdowns since January, including products that have since closed. Blue marks first appearances. Red marks documented shutdowns. The current snapshot includes undated products and reflects the latest directory membership.
      </details></div>
      <div className="actions">
        <button className="watch" onClick={() => {
          directory(false); label(false); search(''); select(''); inspect(undefined);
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
      {cards.map(({c, slots, group}) => {
        const before = fixedMap && month < end && month > start ? slots.filter(p => matchesAt(p,month-1)) : [];
        const order = new Map(before.map((p,i) => [p.id,i]));
        const packed = fixedMap ? slots.filter(p => matches.has(p)) : group;
        const exits = before.filter(p => !matches.has(p) && closing(p));
        return <section key={c} className={fixedMap ? "anchored" : undefined}>
          <button className="title" disabled={cinema} onClick={() => {if (cinema) return; select(category ? '' : c); window.scrollTo(0,0);}}>{c}<small>{group.length}</small>{cinema ? '' : category ? '×' : '↗'}</button>
          <div className="tiles">{packed.map(p =>
            <a data-from={order.get(p.id)} href={`/market-map/${p.id}`} key={p.id} data-product={p.id} className={closing(p) ? "entry closedThisMonth" : month !== end && p.first && monthIndex(p.first) === month ? 'entry arrival' : 'entry'} aria-label={p.name} onPointerEnter={e => {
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
            {exits.map(p => <span key={'exit-'+p.id} data-from={order.get(p.id)} aria-hidden="true" className="entry departure">
              {p.logo ? <img src={p.logo} alt="" /> : p.name[0]}
              {names && <span>{p.name}</span>}
            </span>)}
            {fixedMap && Array.from({length:slots.length-packed.length-exits.length}, (_,i) =>
              <span key={'slot-'+i} aria-hidden="true" />)}
          </div>
        </section>;
      })}
    </div>
    </div>
    {hover && <div className="hint" style={{left:hover.x,top:hover.y,transform:hover.above?'translateY(-100%)':undefined}}><b>{hover.p.name}</b>{hover.p.description}</div>}
    <div className="timeline">
      <button id="play" aria-label={playing ? 'Pause' : 'Play'} onClick={() => {if (month === end) setMonth(start); play(!playing);}}>{playing ? 'Ⅱ' : '▶'}</button>
      <strong id="period">{period}<small>{visible.length} shown</small>{!cinema && changes}</strong>
      <div className="track">
        <svg className="growth" viewBox="0 0 600 30" preserveAspectRatio="none" role="img" aria-label={`Products shown over time, from ${counts[0]} to ${counts[counts.length-1]}`}>
          <polygon points={'0,30 '+points+' 600,30'} fill="#548fff33" />
          <polyline points={points} fill="none" stroke="#82b1ff" strokeWidth="1.6" vectorEffect="non-scaling-stroke"/>
        </svg>
        <div className="rail">
        <span style={{width: ((month-start)/(end-start)*100)+'%', transitionDuration: playing && month !== start ? duration+'ms' : '0ms'}} />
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
