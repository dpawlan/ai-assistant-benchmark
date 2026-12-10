import { NextRequest, NextResponse } from 'next/server';
import { allowCreate, authorized, byToken, create, read, save } from '@/lib/wrapped-store';
import { demo, validateRecap } from '@/lib/wrapped-schema';
export const runtime = 'nodejs';
const headers = { 'Cache-Control':'private, no-store', 'Referrer-Policy':'no-referrer' };
const requestOrigin = (req:NextRequest) => `${req.nextUrl.protocol}//${req.headers.get('host') || req.nextUrl.host}`;
const json = (v: unknown,status=200)=>NextResponse.json(v,{status,headers});
export async function GET(req: NextRequest){
 const id=req.nextUrl.searchParams.get('id')||'';const d=await read(id);if(!d)return json({error:'Recap not found.'},404);
 if(req.nextUrl.searchParams.get('public')==='1') return d.published ? json({recap:d.published,sample:d.sample}) : json({error:'This recap is private.'},404);
 if(!authorized(d,req.cookies.get('wrapped_'+id)?.value||''))return json({error:'Open this draft in the browser where you created it.'},403);
 return json({id:d.id,recap:d.recap,published:!!d.published,sample:d.sample,submissionUrl:`${requestOrigin(req)}/wrapped/submit/${d.token}`});
}
export async function POST(req:NextRequest){
 try{
 if(Number(req.headers.get('content-length')||0)>40000)return json({error:'Submission is too large.'},413);
 const text=await req.text();if(text.length>40000)return json({error:'Submission is too large.'},413);
 const body=JSON.parse(text);
 if(body.action==='submit'){
 const token=(req.headers.get('authorization')||'').replace(/^Bearer /,'');const d=await byToken(token);if(!d)return json({error:'Submission link is invalid or expired.'},401);
 if(d.recap)return json({error:'This link has already received a recap. Create a new recap to submit again.'},409);
 d.recap=validateRecap(body.recap);await save(d);return json({ok:true,message:'Recap received privately. Only the owner can review and publish it.'});
 }
 if(req.headers.get('origin') && req.headers.get('origin')!==requestOrigin(req))return json({error:'Invalid origin.'},403);
 if(body.action==='create'){
 if(!await allowCreate(req.headers.get('x-vercel-forwarded-for')||req.headers.get('x-forwarded-for')?.split(',')[0]||'local'))return json({error:'Too many new recaps. Try again in an hour.'},429);
 const {d,key}=await create(body.sample===true);if(d.sample){d.recap=demo;await save(d);}
 const res=json({id:d.id});res.cookies.set('wrapped_'+d.id,key,{httpOnly:true,sameSite:'strict',secure:req.nextUrl.protocol==='https:',path:'/',maxAge:7*86400});return res;
 }
 const d=await read(String(body.id||''));if(!d||!authorized(d,req.cookies.get('wrapped_'+d.id)?.value||''))return json({error:'You do not have access to this draft.'},403);
 if(body.action==='import'){if(d.recap)return json({error:'Recaps cannot be edited. Create a new recap to import again.'},409);d.recap=validateRecap(body.recap);}
 else if(body.action==='publish'){if(!d.recap)return json({error:'Add a recap first.'},400);d.published=structuredClone(d.recap);}
 else if(body.action==='unpublish'){d.published=null;}
 else return json({error:'Unknown action.'},400);
 await save(d);return json({ok:true});
 }catch(e){return json({error:e instanceof SyntaxError?'Invalid JSON.':e instanceof Error?e.message:'Unable to save recap.'},400);}
}
