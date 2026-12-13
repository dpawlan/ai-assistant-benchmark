'use client';

import { useEffect, useMemo, useState } from 'react';
import { monthIndex, formatMonth, type TimelineProduct } from '@/lib/market-map-timeline';
import styles from './MarketMapTimeline.module.css';

const ALL_CATEGORIES = 'All categories';
const COORDINATION_CATEGORIES = new Set(['Agent orchestration & collaboration', 'Agent marketplaces']);

export function MarketMapTimeline({ products, asOf }: { products: TimelineProduct[]; asOf: string }) {
  const latestMonth = monthIndex(asOf);
  const currentMap = latestMonth + 1;
  const [month, setMonth] = useState(currentMap);
  const [playing, setPlaying] = useState(false);
  const [allYears, setAllYears] = useState(false);
  const [category, setCategory] = useState(ALL_CATEGORIES);
  const [search, setSearch] = useState('');
  const [includePast, setIncludePast] = useState(false);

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

  const query = search.trim().toLowerCase();
  const visible = products.filter(product => {
    if (category !== ALL_CATEGORIES && product.category !== category) return false;
    if (!product.name.toLowerCase().includes(query)) return false;
    if (current) return includePast || product.mapped;
    if (!product.first || monthIndex(product.first) > month) return false;
    return includePast || !product.closed || monthIndex(product.closed) > month;
  });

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
        <select className={styles.timeRange} aria-label="Timeline range" value={allYears ? 'all' : 'recent'}
          onChange={event => changeRange(event.currentTarget.value === 'all')}>
          <option value="recent">Last 12 months</option>
          <option value="all">All years</option>
        </select>
      </section>

      <div className={styles.toolbar}>
        <input type="search" aria-label="Find a product" placeholder="Find a product" value={search} onChange={event => setSearch(event.currentTarget.value)} />
        <select aria-label="Filter by category" value={category} onChange={event => setCategory(event.currentTarget.value)}>
          <option>{ALL_CATEGORIES}</option>
          {Array.from(categories.keys(), name => <option key={name}>{name}</option>)}
        </select>
        <label className={styles.historical}>
          <input type="checkbox" checked={includePast} onChange={event => setIncludePast(event.currentTarget.checked)} />
          Include past products
        </label>
        <span className={styles.count}>{visible.length} {visible.length === 1 ? 'product' : 'products'}</span>
      </div>

      <div className={styles.map} aria-label="Market map products">
        {Array.from(categories, ([name, size], index) => {
          const members = visible.filter(product => product.category === name);
          if (!members.length) return null;

          const largeCategory = index === 0 || size > 20;
          const columns = largeCategory ? styles.wide : COORDINATION_CATEGORIES.has(name) ? styles.half : '';
          return (
            <section key={name} aria-label={name} className={`${styles.group} ${columns}`}>
              <h2>{name}<span>{members.length}</span></h2>
              <div className={styles.logos}>
                {members.map(product => (
                  <a key={product.id} className={styles.product} href={product.website} target="_blank" rel="noreferrer">
                    {product.logo ? <img src={product.logo} width="52" height="52" alt="" loading="lazy" /> : <span className={styles.initial} aria-hidden="true">{product.name.charAt(0)}</span>}
                    <span>{product.name}</span>
                    {current && product.availability && <small className={styles.availability}>{product.availability}</small>}
                  </a>
                ))}
              </div>
            </section>
          );
        })}
        {!visible.length && <p className={styles.empty}>No products match this view.</p>}
      </div>
    </div>
  );
}
