import { promises as fs } from 'node:fs';
import path from 'node:path';
import { randomBytes, createHash, timingSafeEqual } from 'node:crypto';
import type { Recap } from './wrapped-schema';
export type Draft = { id: string; ownerHash: string; token: string; expires: number; recap: Recap | null; published: Recap | null; sample: boolean };
const dir = path.join(process.cwd(), '.wrapped-data');
const digest = (s: string) => createHash('sha256').update(s).digest('hex');
export const secret = () => randomBytes(24).toString('hex');
export function authorized(d: Draft, key: string) { return timingSafeEqual(Buffer.from(d.ownerHash), Buffer.from(digest(key))); }
export async function save(d: Draft) { await fs.mkdir(dir,{recursive:true,mode:0o700}); const f=path.join(dir,d.id+'.json'); const tmp=f+'.'+secret(); await fs.writeFile(tmp,JSON.stringify(d),{mode:0o600}); await fs.rename(tmp,f); }
export async function read(id: string): Promise<Draft | null> { if (!/^[a-f0-9]{32}$/.test(id)) return null; try {return JSON.parse(await fs.readFile(path.join(dir,id+'.json'),'utf8'));} catch {return null;} }
export async function create(sample: boolean) {const key=secret(); const d: Draft={id:randomBytes(16).toString('hex'),ownerHash:digest(key),token:secret(),expires:Date.now()+7*86400000,recap:null,published:null,sample}; await save(d); return {d,key};}
export async function byToken(token: string) { if (!/^[a-f0-9]{48}$/.test(token)) return null; const names=await fs.readdir(dir).catch(()=>[]); for(const f of names.filter(n=>/^[a-f0-9]{32}\.json$/.test(n))){const d=await read(f.slice(0,-5));if(d && d.token===token && d.expires>Date.now()) return d;}return null; }
