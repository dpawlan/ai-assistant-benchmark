import { byToken } from '@/lib/wrapped-store';
import { wrappedAnalysisPrompt } from '@/lib/wrapped-prompt';
export const runtime='nodejs';
export async function GET(req: Request,{params}:{params:Promise<{token:string}>}) {
 const {token}=await params;const d=await byToken(token);
 const headers={'Content-Type':'text/plain; charset=utf-8','Cache-Control':'private, no-store','Referrer-Policy':'no-referrer','X-Robots-Tag':'noindex, nofollow'};
 if(!d)return new Response('Invalid or expired submission link.',{status:404,headers});
 const origin=new URL(req.url).origin;
 return new Response(`AGENTS WRAPPED 2026 — PRIVATE SUBMISSION

${wrappedAnalysisPrompt}

Show the user what you intend to upload and get their approval before sending it. The recap includes evidence text; keep it privacy-safe too.

POST ${origin}/api/wrapped
Authorization: Bearer ${token}
Content-Type: application/json

Body: {"action":"submit","recap": <your JSON recap object>}

This creates a private draft, never publishes it. The token expires after seven days and accepts one successful recap. Never include it in the recap. If you cannot POST, return the recap JSON to the user to paste into the site.`,{headers});
}
