// Cloudflare Worker API scaffolding. Secrets via env only: GOOGLE_CLIENT_ID, GOOGLE_CLIENT_SECRET, SESSION_SECRET, TOKEN_ENCRYPTION_KEY.
export interface Env{GOOGLE_CLIENT_ID?:string;GOOGLE_CLIENT_SECRET?:string;GOOGLE_REDIRECT_URI?:string;SESSION_SECRET?:string;TOKEN_ENCRYPTION_KEY?:string;DB?:D1Database;ASSETS?:{fetch:(r:Request)=>Promise<Response>}}
const quotaCost={read:5,list:100,copy:50,create:50,download:200};
class TokenBucket{tokens:number;last=Date.now();constructor(private cap:number,private refill:number){this.tokens=cap}take(cost:number){const now=Date.now();this.tokens=Math.min(this.cap,this.tokens+(now-this.last)/1000*this.refill);this.last=now;if(this.tokens<cost)return false;this.tokens-=cost;return true}}
const buckets=new Map<string,TokenBucket>();
function bucket(user:string){if(!buckets.has(user))buckets.set(user,new TokenBucket(325000,325000/60));return buckets.get(user)!}
const sleep=(ms:number)=>new Promise(r=>setTimeout(r,ms));
async function googleFetch(env:Env,token:string,url:string,init:RequestInit,cost:number,user='anon'){if(!bucket(user).take(cost))throw Object.assign(new Error('Local quota budget exhausted; retry shortly'),{status:429});
 for(let a=0;a<6;a++){const r=await fetch(url,{...init,headers:{Authorization:`Bearer ${token}`,'Content-Type':'application/json',...(init.headers||{})}});
  if(![403,408,429,500,502,503,504].includes(r.status)||a===5)return r;
  const retry=Number(r.headers.get('Retry-After')||0)*1000;await sleep(retry||Math.min(30000,600*2**a)*(0.7+Math.random()*0.6))}throw new Error('unreachable')}
function json(data:unknown,status=200){return new Response(JSON.stringify(data),{status,headers:{'Content-Type':'application/json','X-Content-Type-Options':'nosniff','Referrer-Policy':'no-referrer'}})}
function b64url(bytes:Uint8Array){return btoa(String.fromCharCode(...bytes)).replaceAll('+','-').replaceAll('/','_').replaceAll('=','')}
async function pkce(){const verifier=b64url(crypto.getRandomValues(new Uint8Array(32)));const digest=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(verifier));return{verifier,challenge:b64url(new Uint8Array(digest))}}
export default{async fetch(req:Request,env:Env){const url=new URL(req.url);
 if(url.pathname==='/api/health')return json({ok:true,service:'drive-transfer',mode:env.GOOGLE_CLIENT_ID?'live-configured':'demo',features:['drive-to-drive-copy','local-resumable-upload','duplicate-skip','retry-failed','quota-backoff']});
 if(url.pathname==='/api/auth/google/start'){if(!env.GOOGLE_CLIENT_ID||!env.GOOGLE_REDIRECT_URI)return json({error:'Google OAuth not configured. See README setup.'},503);
  const{verifier,challenge}=await pkce();const state=b64url(crypto.getRandomValues(new Uint8Array(24)));
  const scopes=['openid','email','profile','https://www.googleapis.com/auth/drive.file'];
  if(url.searchParams.get('migration')==='1')scopes.push('https://www.googleapis.com/auth/drive.readonly');
  const auth=new URL('https://accounts.google.com/o/oauth2/v2/auth');auth.search=new URLSearchParams({client_id:env.GOOGLE_CLIENT_ID,redirect_uri:env.GOOGLE_REDIRECT_URI,response_type:'code',scope:scopes.join(' '),access_type:'offline',prompt:'consent',include_granted_scopes:'true',state,code_challenge:challenge,code_challenge_method:'S256'}).toString();
  return new Response(null,{status:302,headers:{Location:auth.toString(),'Set-Cookie':`oauth_state=${state}.${verifier}; HttpOnly; Secure; SameSite=Lax; Path=/; Max-Age=600`}})}
 if(url.pathname==='/api/auth/google/callback'){return json({error:'Exchange code server-side, encrypt refresh token in D1, set HttpOnly session cookie. Scaffold intentionally does not log or return tokens.'},501)}
 if(url.pathname==='/api/jobs/copy'&&req.method==='POST'){const body=await req.json().catch(()=>({})) as {sourceFolderId?:string;destinationFolderId?:string};
  if(!body.sourceFolderId||!body.destinationFolderId)return json({error:'sourceFolderId and destinationFolderId required'},400);
  return json({accepted:true,jobId:crypto.randomUUID(),idempotencyKey:`copy:${body.sourceFolderId}:${body.destinationFolderId}`,next:'Queue inventory pages (100 quota units), create folder tree, files.copy each item (50 units), verify size/md5, retry failed only.'},202)}
 if(url.pathname==='/api/uploads/session'&&req.method==='POST'){const body=await req.json().catch(()=>({})) as {name?:string;size?:number;mimeType?:string;parentId?:string};
  if(!body.name||!body.parentId)return json({error:'name and parentId required'},400);
  return json({accepted:true,next:'With user access token, POST https://www.googleapis.com/upload/drive/v3/files?uploadType=resumable and return sessionUrl to browser for direct chunk PUTs.',quotaCost:quotaCost.create},202)}
 if(url.pathname.startsWith('/api/'))return json({error:'Not found'},404);
 if(env.ASSETS){const r=await env.ASSETS.fetch(req);const h=new Headers(r.headers);h.set('Content-Security-Policy',"default-src 'self'; script-src 'self' https://apis.google.com; connect-src 'self' https://www.googleapis.com https://accounts.google.com; img-src 'self' data: https:; style-src 'self' 'unsafe-inline'; frame-ancestors 'none'");h.set('X-Frame-Options','DENY');h.set('X-Content-Type-Options','nosniff');return new Response(r.body,{status:r.status,headers:h})}
 return new Response('Drive Transfer demo API. Static assets binding not configured.',{headers:{'Content-Type':'text/plain'}})
}}
