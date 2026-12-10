import { promises as fs } from 'node:fs';
import path from 'node:path';
import { randomBytes, createHash, timingSafeEqual } from 'node:crypto';
import { Redis } from '@upstash/redis';
import type { Recap } from './wrapped-schema';
export type Draft = { id: string; ownerHash: string; token: string; expires: number; recap: Recap | null; published: Recap | null; sample: boolean; version?:number };
const dir = path.join(process.cwd(), '.wrapped-data');
const digest = (s: string) => createHash('sha256').update(s).digest('hex');
export const secret = () => randomBytes(24).toString('hex');
const url=process.env.UPSTASH_REDIS_REST_URL??process.env.KV_REST_API_URL;
const token=process.env.UPSTASH_REDIS_REST_TOKEN??process.env.KV_REST_API_TOKEN;
const redis=url&&token?new Redis({url,token}):null;
function storage(){if(process.env.VERCEL&&!redis)throw Error('Recap storage is unavailable. Please try again later.');return redis;}
const key=(id:string)=>`wrapped:v1:draft:${id}`;
const tokenKey=(t:string)=>`wrapped:v1:token:${digest(t)}`;
export function authorized(d: Draft, value: string) { return timingSafeEqual(Buffer.from(d.ownerHash), Buffer.from(digest(value))); }
// Atomic revision checks prevent concurrent imports from replacing an immutable recap.
export async function save(d: Draft) {
 const r=storage();const previous=d.version??0;const next={...d,version:previous+1};
 if(r){const result=await r.eval<unknown[],number>(`local old=redis.call('GET',KEYS[1]); if old then local v=cjson.decode(old).version or 0; if v~=tonumber(ARGV[1]) then return 0 end elseif tonumber(ARGV[1])~=0 then return 0 end; redis.call('SET',KEYS[1],ARGV[2]); return 1`,[key(d.id)],[previous,JSON.stringify(next)]);if(result!==1)throw Error('This recap changed in another request. Refresh and try again.');}
 else {await fs.mkdir(dir,{recursive:true,mode:0o700});const f=path.join(dir,d.id+'.json');const tmp=f+'.'+secret();await fs.writeFile(tmp,JSON.stringify(next),{mode:0o600});await fs.rename(tmp,f);}
 d.version=next.version;
}
export async function read(id:string):Promise<Draft|null>{if(!/^[a-f0-9]{32}$/.test(id))return null;const r=storage();if(r)return r.get<Draft>(key(id));try{return JSON.parse(await fs.readFile(path.join(dir,id+'.json'),'utf8'));}catch(e){if((e as NodeJS.ErrnoException).code==='ENOENT')return null;throw e;}}
export async function create(sample:boolean){const owner=secret();const d:Draft={id:randomBytes(16).toString('hex'),ownerHash:digest(owner),token:secret(),expires:Date.now()+7*86400000,recap:null,published:null,sample};await save(d);const r=storage();if(r)await r.set(tokenKey(d.token),d.id,{ex:7*86400});return {d,key:owner};}
export async function byToken(t:string){if(!/^[a-f0-9]{48}$/.test(t))return null;const r=storage();if(r){const id=await r.get<string>(tokenKey(t));const d=id?await read(id):null;return d&&d.token===t&&d.expires>Date.now()?d:null;}const names=await fs.readdir(dir).catch(()=>[]);for(const f of names.filter(n=>/^[a-f0-9]{32}\.json$/.test(n))){const d=await read(f.slice(0,-5));if(d&&d.token===t&&d.expires>Date.now())return d;}return null;}
export async function allowCreate(ip:string){const r=storage();if(!r)return true;const n=await r.eval<unknown[],number>(`local n=redis.call('INCR',KEYS[1]);if n==1 then redis.call('EXPIRE',KEYS[1],3600) end;return n`,[`wrapped:v1:rate:${digest(ip)}`],[]);return n<=20;}
