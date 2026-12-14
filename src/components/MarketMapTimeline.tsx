'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { monthIndex, formatMonth, type TimelineProduct } from '@/lib/market-map-timeline';
import styles from './MarketMapTimeline.module.css';

const ALL_CATEGORIES = 'All categories';
const ZOOM_LEVELS = [1, 1.35, 1.8, 2.4, 3.2, 4.2, 5.5, 7, 9, 12, 15];
const MAX_SCALE = 1.5;
const CATEGORY_COLUMNS = [
  ['Consumer personal assistants', 'Shopping & commerce', 'Finance & money', 'Multiplayer & group chat', 'Agent marketplaces'],
  ['Work & productivity', 'Travel', 'Email & calendar', 'Voice & phone', 'Agent orchestration & collaboration'],
  ['Agent infrastructure', 'Big lab & big tech', 'Home, family & health', 'Open source & self-hosted'],
];
const ARRANGED_CATEGORIES = new Set(CATEGORY_COLUMNS.flat());

export function MarketMapTimeline({ products, asOf }: { products: TimelineProduct[]; asOf: string }) {
  const latestMonth = monthIndex(asOf);
  const currentMap = latestMonth + 1;
  const [month, setMonth] = useState(currentMap);
  const [playing, setPlaying] = useState(false);
  const [allYears, setAllYears] = useState(false);
  const [category, setCategory] = useState(ALL_CATEGORIES);
  const [search, setSearch] = useState('');
  const [includePast, setIncludePast] = useState(false);
  const [zoom, setZoom] = useState(0);
  const controlsRef = useRef<HTMLDivElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState({ width: 0, height: 0, mapWidth: 0, mapHeight: 0 });

  const { categories, changeMonths } = useMemo(() => {
    const categories = new Map<string, number>();
    const changeMonths = new Set([latestMonth]);
    for (const product of products) {
      categories.set(product.category, (categories.get(product.category) ?? 0) + 1);
      for (const date of [product.first, product.closed]) {
        if (date && monthIndex(date) <= latestMonth) changeMonths.add(monthIndex(date));
      }
    }
    return { categories, changeMonths: Array.from(changeMonths).sort((a, b) => a - b) };
  }, [products, latestMonth]);
  const earliestMonth = changeMonths[0] ?? latestMonth;
  const recentStart = Math.max(earliestMonth, latestMonth - 11);
  const firstMonth = allYears ? earliestMonth : recentStart;
  const current = month === currentMap;
  const period = current ? 'Current map' : formatMonth(month);

  useEffect(() => {
    if (!playing || current) return;

    const timer = window.setTimeout(() => {
      const next = changeMonths.find(candidate => candidate > month) ?? currentMap;
      setMonth(next);
      if (next === currentMap) setPlaying(false);
    }, 650);
    return () => window.clearTimeout(timer);
  }, [changeMonths, current, currentMap, month, playing]);

  useEffect(() => {
    const controls = controlsRef.current;
    const viewport = viewportRef.current;
    const map = mapRef.current;
    if (!controls || !viewport || !map) return;

    const measure = () => {
      const width = viewport.offsetWidth;
      const top = viewport.getBoundingClientRect().top + window.scrollY;
      const height = Math.max(96, Math.floor(window.innerHeight - top - 16));
      const mapWidth = map.offsetWidth;
      const mapHeight = map.offsetHeight;
      setSize(previous => previous.width === width && previous.height === height &&
        previous.mapWidth === mapWidth && previous.mapHeight === mapHeight
        ? previous : { width, height, mapWidth, mapHeight });
    };

    const observer = new ResizeObserver(measure);
    observer.observe(controls);
    observer.observe(viewport);
    observer.observe(map);
    window.addEventListener('resize', measure);
    return () => {
      observer.disconnect();
      window.removeEventListener('resize', measure);
    };
  }, []);

  const query = search.trim().toLowerCase();
  const visible = products.filter(product => {
    if (category !== ALL_CATEGORIES && product.category !== category) return false;
    if (!product.name.toLowerCase().includes(query)) return false;
    if (current) return includePast || product.mapped;
    if (!product.first || monthIndex(product.first) > month) return false;
    return includePast || !product.closed || monthIndex(product.closed) > month;
  });
  const groups = new Map<string, TimelineProduct[]>();
  for (const product of visible) {
    const members = groups.get(product.category);
    if (members) members.push(product);
    else groups.set(product.category, [product]);
  }
  const columns = CATEGORY_COLUMNS.map(names => ({
    key: names[0],
    groups: names.filter(name => groups.has(name)),
  }));
  for (const name of groups.keys()) {
    if (!ARRANGED_CATEGORIES.has(name)) columns[columns.length - 1].groups.push(name);
  }
  const visibleColumns = columns.filter(column => column.groups.length);
  const measured = size.mapWidth > 0;
  const fit = measured ? Math.min(1, size.width / size.mapWidth, size.height / size.mapHeight) : 1;
  const scale = Math.min(MAX_SCALE, fit * ZOOM_LEVELS[zoom]);
  const scaledHeight = Math.ceil(size.mapHeight * scale);
  const viewportHeight = zoom === 0 ? size.height : Math.max(260, size.height);

  function changeMonth(value: number) {
    setPlaying(false);
    setMonth(value);
  }

  function changeRange(showAllYears: boolean) {
    setAllYears(showAllYears);
    changeMonth(Math.max(month, showAllYears ? earliestMonth : recentStart));
  }

  return (
    <div className={styles.page}>
      <div ref={controlsRef}>
        <h1>The AI Agent Market Map</h1>

        <section className={styles.controls} aria-label="Timeline controls">
          <div className={styles.playback}>
            <button type="button" className={styles.play} onClick={() => {
              if (playing) setPlaying(false);
              else {
                if (current) setMonth(firstMonth);
                setPlaying(true);
              }
            }}>{playing ? 'Pause' : 'Play'}</button>
            <strong>{period}</strong>
            {!current && <button type="button" className={styles.today} onClick={() => changeMonth(currentMap)}>Back to current</button>}
          </div>
          <div className={styles.range}>
            <input
              aria-label="Market map month"
              aria-valuetext={period}
              type="range"
              min={firstMonth}
              max={currentMap}
              value={month}
              onChange={event => changeMonth(Number(event.currentTarget.value))}
            />
            <div className={styles.rangeLabels}><span>{formatMonth(firstMonth)}</span><span>Current</span></div>
          </div>
          <div className={`${styles.selectWrap} ${styles.timeRange}`}>
            <select aria-label="Timeline range" value={allYears ? 'all' : 'recent'}
              onChange={event => changeRange(event.currentTarget.value === 'all')}>
              <option value="recent">Last 12 months</option>
              <option value="all">All years</option>
            </select>
          </div>
        </section>

        <div className={styles.toolbar}>
          <input type="search" aria-label="Find a product" placeholder="Find a product" value={search} onChange={event => {
            setSearch(event.currentTarget.value);
            setZoom(0);
          }} />
          <div className={`${styles.selectWrap} ${styles.category}`}>
            <select aria-label="Filter by category" value={category} onChange={event => {
              setCategory(event.currentTarget.value);
              setZoom(0);
            }}>
              <option>{ALL_CATEGORIES}</option>
              {Array.from(categories.keys(), name => <option key={name}>{name}</option>)}
            </select>
          </div>
          <label className={styles.historical}>
            <input type="checkbox" checked={includePast} onChange={event => setIncludePast(event.currentTarget.checked)} />
            Include past products
          </label>
          <span className={styles.count}>{visible.length} {visible.length === 1 ? 'product' : 'products'}</span>
          <div className={styles.zoom} role="group" aria-label="Map zoom">
            <button type="button" aria-label="Zoom out" disabled={zoom === 0} onClick={() => setZoom(zoom - 1)}>−</button>
            <button type="button" aria-label="Fit map to screen" aria-pressed={zoom === 0} onClick={() => setZoom(0)}>Fit</button>
            <button type="button" aria-label="Zoom in" disabled={zoom === ZOOM_LEVELS.length - 1 || scale >= MAX_SCALE} onClick={() => setZoom(zoom + 1)}>+</button>
          </div>
        </div>
      </div>

      <div className={styles.viewport} ref={viewportRef} tabIndex={0} role="region" aria-label="Market map products"
        style={measured ? { height: Math.min(viewportHeight, scaledHeight) } : undefined}>
        <div className={styles.stage} data-measured={measured}
          style={measured ? { width: Math.ceil(size.mapWidth * scale), height: scaledHeight } : undefined}>
          <div className={styles.map} ref={mapRef} data-columns={visibleColumns.length} data-focused={groups.size === 1}
            data-zoomed={zoom > 0}
            style={{ width: groups.size <= 1 && size.width ? Math.min(760, size.width) : undefined, transform: `scale(${scale})` }}>
            {visibleColumns.map(column => (
              <div key={column.key} className={styles.column}>
                {column.groups.map(name => {
                  const members = groups.get(name) ?? [];
                  return (
                    <section key={name} aria-label={name} className={`${styles.group} ${name === column.key ? styles.leadGroup : ''}`}>
                      <h2>{name}<span>{members.length}</span></h2>
                      <div className={styles.logos}>
                        {members.map(product => (
                          <a key={product.id} className={styles.product} href={product.website} title={product.name} target="_blank" rel="noreferrer">
                            <span className={styles.logoFrame} aria-hidden="true">
                              {product.logo
                                ? <img src={product.logo} width="28" height="28" alt="" loading="lazy" />
                                : product.name.charAt(0)}
                            </span>
                            <span className={styles.productName}>{product.name}</span>
                            {current && product.availability && <small className={styles.availability}>{product.availability}</small>}
                          </a>
                        ))}
                      </div>
                    </section>
                  );
                })}
              </div>
            ))}
            {!visible.length && <p className={styles.empty}>No products match this view.</p>}
          </div>
        </div>
      </div>
    </div>
  );
}
