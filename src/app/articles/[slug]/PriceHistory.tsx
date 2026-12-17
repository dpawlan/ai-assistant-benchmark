'use client';

import {Fragment,useState} from 'react';
import styles from './prices.module.css';

const name = (r:string[]) => r[0].replace('SpaceX / xAI','xAI')+' '+r[1];
const money = (v:string) => v==='retired'?'Off chart':'$'+Number(v).toFixed(Math.max(2,v.split('.')[1]?.length??0));
const colors=['#1263cd','#c34b1c','#02836f','#8347c5'];
const x=(d:string)=>48+610*(Date.parse(d)-Date.UTC(2023,0,1))/(Date.UTC(2027,0,1)-Date.UTC(2023,0,1));
const y=(n:number)=>14+220*Math.log(200/n)/Math.log(8000);
const initial=['Anthropic Sonnet','Anthropic Opus','Anthropic Haiku'];

export default function PriceHistory({rows}:{rows:string[][]}) {
  const [selected,set]=useState(initial);
  const [provider,filter]=useState('');
  const [point,show]=useState<string[]>();
  const families=(lab:string)=>Array.from(new Set(rows.filter(r=>!lab||r[0]===lab).map(name))).sort();
  const history=(family:string)=>rows.filter(r=>name(r)===family);
  const detail=point??history(selected[0]).at(-1)!;
  function change(lab:string) {
    filter(lab);set(lab?families(lab).slice(0,4):initial);show(undefined);
  }
  return <div className={'art-body '+styles.prices}>
    <h2>Compare price histories</h2>
    <div className={styles.tools}><select aria-label="Provider" value={provider} onChange={e=>change(e.target.value)}>
      <option value="">All providers</option>
      {Array.from(new Set(rows.map(r=>r[0]))).map(lab=><option key={lab}>{lab}</option>)}
    </select><button onClick={()=>change('')}>Reset</button></div>
    <small>Choose up to four families. Select a dot for its source.</small>
    <div className={styles.tools}>{families(provider).map(f=>{
      const i=selected.indexOf(f);
      return <button key={f} aria-pressed={i>=0} disabled={i<0?selected.length>=4:selected.length===1}
        style={i>=0?{color:colors[i],borderColor:colors[i],fontWeight:600}:{}}
        onClick={()=>{set(i<0?[...selected,f]:selected.filter(v=>v!==f));show(undefined)}}>{i>=0?'● ':''}{f}</button>
    })}</div>
    <svg viewBox="0 0 680 272" width="100%" aria-label="Sampled input prices in dollars per million tokens">
      {[.05,.2,1,5,25,150].map(n=><g key={n}><path d={'M48 '+y(n)+'H670'} stroke="var(--line)"/><text y={y(n)+5} fill="currentColor">${n}</text></g>)}
      {[2023,2024,2025,2026].map(year=><text key={year} x={x(year+'-01-01')} y={264} fill="currentColor">{year}</text>)}
      {selected.map((f,i)=>{
        const data=history(f);
        const path=data.map((r,j)=>r[4]==='retired'?'H'+x(r[2]):(j&&data[j-1][4]!=='retired'?'H'+x(r[2])+'V':'M'+x(r[2])+' ')+y(+r[4])).join(' ');
        return <g key={f} fill={colors[i]}><path d={path} stroke={colors[i]} strokeWidth="2" strokeDasharray="5 3" fill="none"/>
          {data.filter(r=>r[4]!=='retired').map(r=><circle key={r[2]} r={5} cx={x(r[2])} cy={y(+r[4])} tabIndex={0} role="button" aria-label={r[3]+' '+r[2]+' '+money(r[4])}
            onMouseEnter={()=>show(r)} onClick={()=>show(r)} onFocus={()=>show(r)} onKeyDown={e=>{if(e.key==='Enter'||e.key===' ')show(r)}}/>)}</g>
      })}
    </svg>
    <small>USD per million input tokens · Log scale · Dashed lines carry each rate to the next observation.</small>
    <div className={styles.readout}>{detail[3]} · {detail[2]} · <b>{money(detail[4])}</b> &nbsp; <a href={detail[6]}>Source ↗</a></div>
    <h2>Pricing by model family</h2>
    <small>Expand a family for its prices, sources and notes. “Off chart” means the family left the ranking. The notes explain why.</small>
    {families(provider).map(f=>{
      const data=history(f);
      const points=data.map((r,i)=>[6+88*i/Math.max(1,data.length-1),r[4]==='retired'?null:3+y(+r[4])/10] as const);
      return <details key={f}><summary>{f}<svg width="100" height="32" aria-hidden="true"><path d={points.map(([x,y],i)=>y===null?'':(i&&points[i-1][1]!==null?'L':'M')+x+' '+y).join(' ')} fill="none" stroke="var(--blue)" strokeWidth="2"/>{points.map(([cx,cy])=>cy!==null&&<circle key={cx} cx={cx} cy={cy} r={2.8} fill="var(--blue)"/>)}</svg>{money(data.at(-1)![4])}</summary>
        <div className="art-table"><table><thead><tr>{['Date','Model','Input / 1M','Change','Source'].map(h=><th key={h}>{h}</th>)}</tr></thead>
        <tbody>{data.map((r,i)=>{
          const pct=i&&r[4]!=='retired'&&data[i-1][4]!=='retired'?Math.round(100*(+r[4]/+data[i-1][4]-1)):null;
          return <Fragment key={r[2]}><tr><td>{r[2]}</td><td>{r[3]}</td><td>{money(r[4])}</td><td>{pct===null?'—':(pct>0?'+':'')+pct+'%'}</td><td><a target="_blank" rel="noopener noreferrer" href={r[6]}>{new URL(r[6]).hostname.replace(/^www\./,'')} ↗</a></td></tr>
          <tr><td colSpan={5} className={styles.note}>{r[7]}</td></tr></Fragment>
        })}</tbody></table></div></details>
    })}
    <br/><a href="/price-war/AI-Model-Prices-Audited.csv" download>Download all prices, sources and notes (CSV)</a>
  </div>
}
