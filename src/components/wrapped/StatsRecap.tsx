import Image from 'next/image';
import { type Recap } from '@/lib/wrapped-schema';
import { agentLogo } from '@/lib/wrapped-agent-logo';
import { type WrappedMoment } from '@/lib/wrapped-stats';
function Frequency({moment}:{moment:WrappedMoment}){const f=moment.frequency;return f?<span className="aw-frequency">{f.basis==='estimated'?'~':''}{f.count.toLocaleString()} {f.unit}</span>:null;}
export default function StatsRecap({recap:r,sample}:{recap:Recap;sample:boolean}){
 const metrics=r.metrics??[];const sent=metrics.find(m=>m.key==='messagesSent');const replies=metrics.find(m=>m.key==='agentReplies');const days=metrics.find(m=>m.key==='activeDays');
 const count=sent&&replies?sent.value+replies.value:sent?.value??replies?.value;const estimated=sent?.basis==='estimated'||replies?.basis==='estimated';
 const tasks=[...(r.taskBreakdown??[])].sort((a,b)=>b.count-a.count);const total=tasks.reduce((n,t)=>n+t.count,0);
 const moment=(kind:WrappedMoment['kind'])=>r.moments?.find(m=>m.kind===kind);
 const obsession=moment('obsession'),repeated=moment('repeated'),angry=moment('sharpest'),nice=moment('nicest');
 const behavior=metrics.filter(m=>['thanks','apologies','complaints'].includes(m.key));const logo=agentLogo(r.agent);
 return <div className="aw-recap aw-visual-recap aw-six-recap">
 <section className="aw-visual-cover"><div className="aw-visual-meta"><span>YOUR YEAR WITH YOUR AGENT</span><span>{sample?'2026 · DEMO':'2026'}</span></div><div className="aw-person">{logo?<Image src={logo} alt={`${r.agent} logo`} width={64} height={64} unoptimized/>:<span className="aw-agent-initial">{r.agent.slice(0,1)}</span>}<h1>{r.name} × {r.agent}</h1></div><div className="aw-opening-stats">{count!==undefined&&<div><strong>{estimated?'~':''}{count.toLocaleString()}</strong><span>{sent&&replies?'Total messages':sent?'Messages you sent':'Agent messages'}</span></div>}{days&&<div><strong>{days.basis==='estimated'?'~':''}{days.value.toLocaleString()}</strong><span>Days active</span></div>}</div></section>
 <div className="aw-visual-grid">
 {tasks.length>0&&<section className="aw-vcard aw-vtasks"><span className="aw-kicker">YOUR UNOFFICIAL EMPLOYEE</span><div className="aw-vbars">{tasks.slice(0,3).map(t=><div key={t.name}><span>{t.name}</span><strong>{r.taskBasis==='estimated'?'~':''}{Math.round(t.count/total*100)}%</strong><div><i style={{width:`${t.count/total*100}%`}}/></div></div>)}</div></section>}
 {obsession&&<section className="aw-vcard aw-moment-obsession"><span className="aw-kicker">YOUR BIGGEST OBSESSION</span><h2>{obsession.headline}</h2><Frequency moment={obsession}/></section>}
 {repeated?.quotes[0]&&<section className="aw-vcard aw-moment-repeated"><span className="aw-kicker">YOUR CATCHPHRASE</span><blockquote>“{repeated.quotes[0]}”</blockquote><Frequency moment={repeated}/></section>}
 {angry?.quotes[0]&&<section className="aw-vcard aw-moment-sharpest"><span className="aw-kicker">PATIENCE LEFT THE CHAT</span><blockquote>“{angry.quotes[0]}”</blockquote></section>}
 {(behavior.length>0||nice?.quotes[0])&&<section className="aw-vcard aw-vwide aw-behavior"><span className="aw-kicker">HOW YOU TREATED YOUR AGENT</span>{behavior.length>0&&<div className="aw-behavior-stats">{behavior.map(m=><div key={m.key}><strong>{m.basis==='estimated'?'~':''}{m.value.toLocaleString()}</strong><span>{m.key==='thanks'?'Thank-yous':m.key==='apologies'?'Apologies':'Complaints'}</span></div>)}</div>}{nice?.quotes[0]&&<blockquote>“{nice.quotes[0]}”</blockquote>}</section>}
 </div></div>;
}
