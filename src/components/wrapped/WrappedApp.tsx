'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { type Recap } from '@/lib/wrapped-schema';

import { agentLogo } from '@/lib/wrapped-agent-logo';
import StatsRecap from './StatsRecap';
import { parseWrappedImport } from '@/lib/wrapped-import';
import { wrappedJsonPrompt } from '@/lib/wrapped-prompt';

type Draft = {id:string;recap:Recap|null;published:boolean;sample:boolean;submissionUrl:string};

async function api(body:unknown){const res=await fetch('/api/wrapped',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)});const data=await res.json();if(!res.ok)throw Error(data.error);return data;}
export default function WrappedApp({publicId}:{publicId?:string}){
 const [draft,setDraft]=useState<Draft|null>(null);const [id,setId]=useState(publicId||'');const [error,setError]=useState('');const [notice,setNotice]=useState('');const [busy,setBusy]=useState(false);const [raw,setRaw]=useState('');const [origin,setOrigin]=useState('');
 useEffect(()=>{const timer=setTimeout(()=>{setOrigin(location.origin);if(!publicId)setId(new URLSearchParams(location.search).get('draft')||'');},0);return()=>clearTimeout(timer);},[publicId]);
 useEffect(()=>{if(!id)return;let active=true;async function load(){try{const r=await fetch(`/api/wrapped?id=${id}${publicId?'&public=1':''}`,{cache:'no-store'});const d=await r.json();if(!r.ok)throw Error(d.error);if(active){setDraft(d);setError('');}}catch(e){if(active)setError((e as Error).message);}}void load();const timer=setInterval(load,4000);return()=>{active=false;clearInterval(timer);};},[id,publicId]);
 useEffect(()=>{if(!notice)return;const timer=setTimeout(()=>setNotice(''),3000);return()=>clearTimeout(timer);},[notice]);
 async function run(fn:()=>Promise<void>){setBusy(true);setError('');try{await fn();}catch(e){setError((e as Error).message);}finally{setBusy(false);}}
 async function refresh(){const r=await fetch(`/api/wrapped?id=${id}`,{cache:'no-store'});const d=await r.json();if(!r.ok)throw Error(d.error);setDraft(d);}
 function create(sample=false){void run(async()=>{const d=await api({action:'create',sample});history.pushState({},'',`/wrapped?draft=${d.id}`);setId(d.id);});}
 async function copy(s:string){try{await navigator.clipboard.writeText(s);setNotice('Copied.');}catch{setNotice('Copy from the text box below.');}}
 const shareUrl=`${origin}/wrapped/share/${id}`;
 const prompt=draft?`Create my Agents Wrapped 2026 from the conversations you can actually access. Review these instructions: ${draft.submissionUrl}\nShow me the summary before sending it. Exclude sensitive details. If you cannot access the link, return a JSON recap matching the template I provide.`:'';
 const local=origin.includes('127.0.0.1')||origin.includes('localhost');
 return <div className="aw">

 {error&&<p role="alert" className="aw-alert">{error}</p>}{notice&&<p role="status" className="aw-notice">{notice}<button onClick={()=>setNotice('')} aria-label="Dismiss notice">×</button></p>}
 {!id?<>
 <div className="aw-landing"><div><h1>Your year<br/>with your agent.</h1><p className="aw-intro">The stats, habits, and conversations that defined it.</p><div className="aw-actions"><button className="aw-primary" disabled={busy} onClick={()=>create()}>Make my Wrapped</button></div></div><div className="aw-example-stack" aria-label="Illustrative recap cards"><div className="aw-teaser"><div className="aw-example-agent"><Image src="/logos/muse.png" alt="Muse logo" width={56} height={56} unoptimized/><span>Muse</span></div><h2>Your year.<br/>With your agent.</h2></div><div className="aw-example-quote"><span className="aw-kicker">PATIENCE LEFT THE CHAT</span><blockquote>“I said no bullet points. Twice.”</blockquote></div><div className="aw-example-stat"><span className="aw-kicker">TOTAL MESSAGES</span><strong>3,120</strong></div></div></div>
 </>:
 !draft?<p className="aw-loading">{error?'':'Opening your recap…'}</p>:<>
 {!publicId&&<div className="aw-toolbar"><span><i/> {draft.sample?'DEMO · SAMPLE DATA':draft.published?'SHARED':'PRIVATE DRAFT'}</span><div>{draft.recap&&<><button disabled={busy} className="aw-primary" onClick={()=>void run(async()=>{await api({action:'publish',id});await refresh();setNotice('Your recap now has a share link.');})}>{draft.published?'Update shared page':'Create share link'} ↗</button></>}</div></div>}
 {!publicId&&!draft.recap&&<section className="aw-connect"><p className="aw-kicker">LET YOUR AGENT TELL THE STORY</p><h1>Get your recap.</h1><p>Copy this message to your agent. Your recap appears here when it submits.</p><textarea aria-label="Message for your agent" readOnly value={prompt}/><div className="aw-actions"><button className="aw-primary" onClick={()=>void copy(prompt)}>Copy agent message ↗</button><a href={draft.submissionUrl} target="_blank" rel="noreferrer">View agent instructions</a></div>{local&&<p className="aw-local">Local preview: a remote agent cannot open this link. Copy the JSON prompt below and paste your agent’s response back here, or test with an agent running on this computer.</p>}<details open={local}><summary>Get JSON from your agent</summary><p>Copy this prompt into your agent. Then paste the JSON it sends back below.</p><textarea aria-label="JSON prompt for your agent" readOnly value={wrappedJsonPrompt}/><button onClick={()=>void copy(wrappedJsonPrompt)}>Copy JSON prompt ↗</button><textarea aria-label="Agent recap JSON" placeholder="Paste your agent’s full response here…" value={raw} onChange={e=>setRaw(e.target.value)}/><label className="aw-file">Upload JSON<input type="file" accept=".json,application/json" onChange={e=>{const f=e.target.files?.[0];if(f){if(f.size>40000){setError('Use a JSON file smaller than 40 KB.');return;}void f.text().then(setRaw);}}}/></label><button className="aw-primary" disabled={busy||!raw.trim()} onClick={()=>void run(async()=>{const recap=parseWrappedImport(raw);await api({action:'import',id,recap});await refresh();})}>Build my recap ↗</button></details></section>}
 {draft.recap&&<StatsRecap key={JSON.stringify(draft.recap)} recap={draft.recap} sample={draft.sample}/>}
 {draft.recap&&<div className="aw-share"><div><p className="aw-kicker">THAT’S YOUR YEAR.</p><h2>Your year, ready to share.</h2></div><div className="aw-share-actions"><button className="aw-primary" onClick={()=>downloadCard(draft.recap!,draft.sample)}>Download card ↓</button>{(publicId||draft.published)&&<><button onClick={()=>void copy(shareUrl)}>Copy share link</button><a className="aw-secondary" target="_blank" rel="noreferrer" href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(`My Agents Wrapped 2026: ${draft.recap.archetype}.`)}&url=${encodeURIComponent(shareUrl)}`}>Share on X ↗</a><a href={shareUrl} target="_blank" rel="noreferrer">View shared page</a>{local&&<p className="aw-fine">This link works on your computer only until a preview is hosted.</p>}{!publicId&&<button onClick={()=>void run(async()=>{await api({action:'unpublish',id});await refresh();setNotice('Shared page removed. Your private draft is saved.');})}>Make private again</button>}</>}{publicId&&<Link href="/wrapped">Make your own Wrapped ↗</Link>}</div></div>}
 </>}

 </div>;
}
async function downloadCard(r:Recap,sample:boolean){
 const canvas=document.createElement('canvas');canvas.width=1200;canvas.height=630;const c=canvas.getContext('2d');if(!c)return;c.fillStyle='#154cf5';c.fillRect(0,0,1200,630);c.fillStyle='#c5ff6d';c.font='bold 20px Arial';c.fillText(sample?'AGENTS WRAPPED 2026 · DEMO':'AGENTS WRAPPED 2026',60,65);c.fillStyle='white';c.font='24px Arial';const logo=agentLogo(r.agent);if(logo){const img=new window.Image();img.src=logo;try{await img.decode();c.drawImage(img,60,90,44,44);}catch{}}c.fillText(`${r.name} × ${r.agent}`,logo?120:60,125);
 const lines=(text:string,y:number,size:number,max:number)=>{c.font=`bold ${size}px Arial`;let line='';let row=0;for(const word of text.split(' ')){if(c.measureText(line+word).width>1060&&line){c.fillText(line.trim(),60,y+row*size*1.12);line='';row++;if(row>=max)return;}line+=word+' ';}if(row<max)c.fillText(line.trim(),60,y+row*size*1.12);}
 lines('Your year. With receipts.',225,66,2);c.fillStyle='#c5ff6d';lines(r.headline,425,30,2);c.fillStyle='white';c.font='18px Arial';c.font='bold 23px Arial';c.fillText((r.metrics??[]).filter(m=>['messagesSent','distinctTasks','thanks'].includes(m.key)).map(m=>`${m.basis==='estimated'?'~':''}${m.value.toLocaleString()} ${m.key==='messagesSent'?'messages':m.key==='distinctTasks'?'tasks':'thank-yous'}`).join('   ·   '),60,525);c.font='18px Arial';c.fillText('BY ASSISTANT BENCHMARK',60,575);c.font='15px Arial';c.fillText(r.coverage.slice(0,100),60,605);canvas.toBlob(blob=>{if(!blob)return;const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='agents-wrapped-2026.png';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000);},'image/png');
}
