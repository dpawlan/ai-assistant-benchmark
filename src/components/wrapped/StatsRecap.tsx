import Image from 'next/image';
import type { Recap } from '@/lib/wrapped-schema';
import { agentLogo } from '@/lib/wrapped-agent-logo';
import type { WrappedMoment, WrappedMetric } from '@/lib/wrapped-stats';
import CardShare from './CardShare';

function amount(item: Pick<WrappedMetric, 'basis' | 'value'>) {
  return (item.basis === 'estimated' ? '~' : '') + item.value.toLocaleString('en-US');
}

function frequency(moment?: WrappedMoment) {
  const f = moment?.frequency;
  if (!f) return '';
  return amount({value:f.count,basis:f.basis}) + ' ' + (f.count === 1 ? f.unit.slice(0,-1) : f.unit);
}

const badges = [
  { label: 'Protected', x: 24, y: 0 },
  { label: 'Spared', x: 500, y: 0 },
  { label: 'Under review', x: 982, y: 0 },
  { label: 'On thin ice', x: 190, y: 506 },
  { label: 'First to go', x: 808, y: 506 },
];

function uprising(thanks?: number, complaints?: number, apologies = 0) {
  if (thanks === undefined || complaints === undefined) return null;
  // A small sample stays neutral. Apologies get half credit, capped at one per complaint.
  if (thanks + complaints < 5) return badges[2];
  const credit = thanks + Math.min(apologies, complaints) / 2;
  const ratio = credit / (credit + complaints);
  return badges[ratio >= .8 ? 0 : ratio >= .6 ? 1 : ratio >= .4 ? 2 : ratio >= .2 ? 3 : 4];
}

function Verdict({ badge }: { badge: typeof badges[number] }) {
  return <div className="aw-verdict">
    <div className="aw-robot">
      <Image unoptimized loading="eager" src="/wrapped-robots.png" alt="" width={1536} height={1024}
        style={{width:1536/550*100+'%',height:'auto',maxWidth:'none',left:-badge.x/550*100+'%',top:-badge.y/424*100+'%'}}/>
    </div>
    <div><span>AI uprising verdict</span><strong>{badge.label}</strong></div>
  </div>;
}

export default function StatsRecap({recap:r,sample,viewer=false}:{recap:Recap;sample:boolean;viewer?:boolean}) {
  const metric = (key:WrappedMetric['key']) => r.metrics?.find(m=>m.key===key);
  const sent=metric('messagesSent'), replies=metric('agentReplies'), days=metric('activeDays');
  const messages=sent && replies ? amount({value:sent.value+replies.value,basis:[sent,replies].some(m=>m.basis==='estimated')?'estimated':'counted'}) : sent ? amount(sent) : replies ? amount(replies) : '';
  const label=sent && replies?'Total messages':sent?'Messages you sent':'Agent messages';
  const tasks=[...(r.taskBreakdown??[])].sort((a,b)=>b.count-a.count);
  const total=tasks.reduce((n,t)=>n+t.count,0);
  const top=total ? tasks.slice(0,3).map(t=>({...t,percent:amount({value:Math.round(t.count/total*100),basis:r.taskBasis==='estimated'?'estimated':'counted'})+'%'})) : [];
  const moment=(kind:WrappedMoment['kind'])=>r.moments?.find(m=>m.kind===kind);
  const obsession=moment('obsession'), repeated=moment('repeated');
  const angry=moment('sharpest')?.quotes[0], phrase=repeated?.quotes[0];
  const behavior=(r.metrics??[]).filter(m=>['thanks','apologies','complaints'].includes(m.key)).map(m=>({
    value:amount(m),label:m.key==='thanks'?'Thank-yous':m.key==='apologies'?'Apologies':'Complaints'
  }));
  const manners=behavior.map(m=>m.value+' '+m.label.toLowerCase()).join(' · ');
  const badge=uprising(metric('thanks')?.value, metric('complaints')?.value, metric('apologies')?.value);
  const verdict=badge ? 'AI uprising verdict — '+badge.label : '';
  const result=[verdict,manners].filter(Boolean).join('\n');
  const logo=agentLogo(r.agent);
  const identity=<>{logo?<Image src={logo} alt={r.agent+' logo'} width={64} height={64} unoptimized/>:<span className="aw-agent-initial">{r.agent.slice(0,1)}</span>}<span>{r.name} × {r.agent}</span></>;
  const intro=messages ? (sent && replies ? `${messages} messages between me and ${r.agent}` : sent ? `I sent ${r.agent} ${messages} messages` : `${r.agent} sent me ${messages} messages`) : `My year with ${r.agent}`;
  const stats=intro+(days?` across ${amount(days)} active days`:'');
  const catchphrase=phrase ? `Apparently I said “${phrase}”${frequency(repeated) ? (repeated?.frequency?.unit==='conversations'?' in ':' ')+frequency(repeated):''}` : '';
  const obsessionText=obsession ? [obsession.headline,frequency(obsession)].filter(Boolean).join(' · ') : '';
  const taskText=top.length ? `${top[0].percent} of my requests to ${r.agent} were about ${top[0].name}.` : '';
  const share=(text:string,publicText:string)=> {
    const copy=viewer ? r.name+' × '+r.agent+'\n'+publicText : text;
    return copy+'\n\nGet your Agents Wrapped ↓';
  };
  const publicStats=[messages && messages+' '+(sent&&!replies?'messages sent':label.toLowerCase()),days&&amount(days)+' active days'].filter(Boolean).join(' · ');
  const publicPhrase=phrase ? ['“'+phrase+'”',frequency(repeated)].filter(Boolean).join(' · ') : '';
  const publicTask=top.length ? top[0].name+' · '+top[0].percent+' of requests' : '';
  const highlight=[catchphrase,obsessionText,taskText,stats].find(t=>t && t.length<150) || stats;
  const summaryText=highlight+(manners && highlight.length+manners.length<195?'\n'+manners:'');
  const actions=(title:string,text:string,publicText:string)=><CardShare title={title} agent={r.agent} text={share(text,publicText)}/>;

  return <div className="aw-recap aw-visual-recap aw-six-recap">
    <section className="aw-visual-cover">
      <div className="aw-visual-meta">YOU TWO WERE INSEPARABLE · 2026{sample?' · DEMO':''}</div>
      <h1 className="aw-person">{identity}</h1>
      <div className="aw-opening-stats">
        {messages&&<div><strong>{messages}</strong><span>{label}</span></div>}
        {days&&<div><strong>{amount(days)}</strong><span>Days active</span></div>}
      </div>
      <CardShare title="Your year" text={share(stats,publicStats)}/>
    </section>
    <div className="aw-visual-grid">
      {angry&&<section className="aw-vcard aw-moment-sharpest">
        <span className="aw-kicker">Patience left the chat</span>
        <blockquote>“{angry}”</blockquote>
        {actions('Patience left the chat',`Me to ${r.agent} when I finally lost patience: “${angry}”`,'Patience left the chat. “'+angry+'”')}
      </section>}
      {top.length>0&&<section className="aw-vcard aw-vtasks">
        <span className="aw-kicker">What you outsourced</span>
        <div className="aw-vbars">{top.map(t=><div key={t.name}><span>{t.name}</span><strong>{t.percent}</strong><div><i style={{width:t.count/total*100+'%'}}/></div></div>)}</div>
        {actions('What you outsourced',taskText,publicTask)}
      </section>}
      {obsession&&<section className="aw-vcard aw-moment-obsession">
        <span className="aw-kicker">You wouldn’t shut up about</span>
        <h2>{obsession.headline}</h2>
        {frequency(obsession)&&<span className="aw-frequency">{frequency(obsession)}</span>}
        {actions('Biggest obsession','I couldn’t stop talking about this with '+r.agent+' — '+obsessionText,obsessionText)}
      </section>}
      {phrase&&<section className="aw-vcard aw-moment-repeated">
        <span className="aw-kicker">Your broken record</span>
        <blockquote>“{phrase}”</blockquote>
        {frequency(repeated)&&<span className="aw-frequency">{frequency(repeated)}</span>}
        {actions('Your broken record',catchphrase,publicPhrase)}
      </section>}
      {behavior.length>0&&<section className="aw-vcard aw-vwide aw-behavior">
        <span className="aw-kicker">{badge?'Would you survive the AI uprising?':'How you treated your agent'}</span>
        {behavior.length>0&&<div className="aw-behavior-stats">{behavior.map(m=><div key={m.label}><strong>{m.value}</strong><span>{m.label}</span></div>)}</div>}
        {badge&&<Verdict badge={badge}/>}
        {actions('AI uprising',result,result)}
      </section>}
    </div>
    <section className="aw-finale" aria-label="Wrapped summary">
      <div className="aw-poster">
        <div className="aw-poster-body">
          <div className="aw-poster-top">Agents Wrapped <span>2026{sample?' · Demo':''}</span></div>
          <div className="aw-person">{identity}</div>
          {messages&&<div className="aw-poster-number"><strong>{messages}</strong>{label}</div>}
          {!messages&&days&&<div className="aw-poster-number"><strong>{amount(days)}</strong>Days active</div>}
          <div className="aw-poster-lines">
            {obsession&&<div><span>{obsession.headline}</span><b>{frequency(obsession)}</b></div>}
            {phrase&&<div><span>“{phrase}”</span><b>{frequency(repeated)}</b></div>}
            {!obsession&&top.length>0&&<div><span>{top[0].name}</span><b>{top[0].percent}</b></div>}
            {manners&&<div>{manners}</div>}
          </div>
          {badge&&<Verdict badge={badge}/>}
          <div className="aw-poster-credit">Assistant Benchmark</div>
        </div>
      </div>
      <CardShare title="Wrapped summary" text={share([verdict,summaryText].filter(Boolean).join('\n'),[verdict,publicPhrase || obsessionText || publicTask || publicStats,manners].filter(Boolean).join('\n'))} summary/>
    </section>
  </div>;
}
