'use client';

import { useEffect, useState, type MouseEvent } from 'react';
import Image from 'next/image';
import { agentLogo } from '@/lib/wrapped-agent-logo';

export const WRAPPED_URL = 'https://assistantbenchmark.com/wrapped';
export function wrappedXLink(text: string) {
  if (Array.from(text).length > 248) text = Array.from(text).slice(0, 240).join("") + "…";
  return `https://x.com/intent/tweet?${new URLSearchParams({ text, url: WRAPPED_URL })}`;
}

async function cardImage(section: HTMLElement) {
  const poster = section.querySelector<HTMLElement>('.aw-poster');
  section = poster ?? section;
  await document.fonts.ready;
  await Promise.all(Array.from(section.querySelectorAll('img')).map(img => img.decode().catch(() => undefined)));
  const { toBlob } = await import('html-to-image');
  const blob = await toBlob(section, {
    pixelRatio: poster ? 1 : 2,
    ...(poster ? {canvasWidth:1200, canvasHeight:Math.round(1200*poster.offsetHeight/poster.offsetWidth)} : {}),
    filter: node => !(node instanceof HTMLElement && node.dataset.cardActions !== undefined),
    style: { transform: 'none', margin: '0', boxShadow: 'none' },
  });
  if (!blob) throw new Error('Could not create the card image.');
  return blob;
}

export default function CardShare({ title, text, agent, summary=false }: { summary?:boolean; title: string; text: string; agent?: string }) {
  const logo = agent ? agentLogo(agent) : undefined;
  const [status, setStatus] = useState('');
  const [busy, setBusy] = useState(false);

  useEffect(()=>{
    if (!status) return;
    const timer=setTimeout(()=>setStatus(''),4000);
    return ()=>clearTimeout(timer);
  },[status]);

  async function download(event: MouseEvent<HTMLButtonElement>) {
    const section = event.currentTarget.closest('section');
    if (!section) return;
    setBusy(true);
    try {
      const url = URL.createObjectURL(await cardImage(section));
      const link = document.createElement('a');
      link.href = url;
      link.download = `agents-wrapped-${title.toLowerCase().replace(/[^a-z0-9]+/g, '-')}.png`;
      link.click();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      setStatus('Image downloaded.');
    } catch {
      setStatus('Could not download. Please try again.');
    } finally { setBusy(false); }
  }

  function share(event: MouseEvent<HTMLAnchorElement>) {
    const section = event.currentTarget.closest('section');
    if (!section) return;
    // Keep the direct X link working even when image clipboard access is unavailable.
    if (navigator.clipboard?.write && typeof ClipboardItem !== 'undefined') {
      void navigator.clipboard.write([new ClipboardItem({ 'image/png': cardImage(section) })])
        .then(() => setStatus('Card copied. Paste it into your X post.'))
        .catch(() => setStatus('Use the download button to attach this card to your X post.'));
    } else {
      setStatus('Use the download button to attach this card to your X post.');
    }
  }

  return <>
    {!summary && <div className="aw-card-brand">
      {logo && <Image src={logo} alt={agent+' logo'} width={24} height={24} unoptimized/>}
      {agent && <span>{agent}</span>}
      <span className="aw-credit">Assistant Benchmark</span>
    </div>}
    <div className={summary?'aw-summary-buttons':'aw-corner'} data-card-actions="">
      <button onClick={download} disabled={busy} aria-label={`Download ${title} image`} title="Download image">
        {summary ? (busy?'Saving…':'Download summary ↓') : <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4"/></svg>}
      </button>
      <a href={wrappedXLink(text)} target="_blank" rel="noopener noreferrer" onClick={share} aria-label={`Share ${title} on X`} title="Share on X">
        {summary ? 'Share on X ↗' : <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M18.9 2H22l-7.5 8.6L23 22h-6.7L11 15 4.9 22H1.8l7.8-8.9L1.4 2h6.9l4.8 6.4L18.9 2ZM17.8 20h1.8L7.3 3.9h-2L17.8 20Z"/></svg>}
      </a>
    </div>
    {status && <button data-card-actions="" className="aw-notice" role="status" onClick={()=>setStatus('')}>{status} ×</button>}
  </>;
}
