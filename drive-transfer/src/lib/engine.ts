export type ItemState='queued'|'copying'|'uploading'|'verifying'|'done'|'skipped_duplicate'|'failed_retryable'|'blocked_permission'|'cancelled';
export interface TransferItem{id:string;name:string;path:string;size:number;kind:'photo'|'video'|'folder'|'file';state:ItemState;progress:number;md5?:string;reason?:string}
export const demoItems:TransferItem[]=[
{id:'f1',name:'Ceremony',path:'Wedding Photos/Ceremony',size:0,kind:'folder',state:'done',progress:100},
{id:'p1',name:'IMG_2041.jpg',path:'Wedding Photos/Ceremony/IMG_2041.jpg',size:18_400_000,kind:'photo',state:'done',progress:100,md5:'a1'},
{id:'p2',name:'IMG_2042.jpg',path:'Wedding Photos/Ceremony/IMG_2042.jpg',size:21_200_000,kind:'photo',state:'copying',progress:68,md5:'a2'},
{id:'p3',name:'IMG_2043.jpg',path:'Wedding Photos/Ceremony/IMG_2043.jpg',size:19_900_000,kind:'photo',state:'queued',progress:0,md5:'a3'},
{id:'v1',name:'Highlight Film.mp4',path:'Wedding Photos/Film/Highlight Film.mp4',size:4_800_000_000,kind:'video',state:'queued',progress:0,md5:'v1'},
{id:'p4',name:'Family Portrait.jpg',path:'Wedding Photos/Family/Family Portrait.jpg',size:24_100_000,kind:'photo',state:'skipped_duplicate',progress:100,md5:'dup'},
{id:'p5',name:'Reception 118.jpg',path:'Wedding Photos/Reception/Reception 118.jpg',size:17_600_000,kind:'photo',state:'failed_retryable',progress:42,md5:'a5',reason:'Google asked us to slow down. Safe to retry.'},
{id:'p6',name:'Raw Selects.zip',path:'Wedding Photos/Raw Selects.zip',size:12_400_000_000,kind:'file',state:'blocked_permission',progress:0,reason:'Photographer disabled copy/download for viewers.'}];
export function parseDriveFolderId(input:string):string|null{const s=input.trim();const m=s.match(/folders\/([a-zA-Z0-9_-]{10,})/)||s.match(/[?&]id=([a-zA-Z0-9_-]{10,})/);if(m)return m[1];return /^[a-zA-Z0-9_-]{20,}$/.test(s)?s:null}
export function formatBytes(n:number){if(!n)return'0 B';const u=['B','KB','MB','GB','TB'];const i=Math.min(u.length-1,Math.floor(Math.log(n)/Math.log(1000)));return `${(n/1000**i).toFixed(i?1:0)} ${u[i]}`}
export function duplicateKey(x:Pick<TransferItem,'path'|'size'|'md5'>){return `${x.path.toLowerCase()}|${x.size}|${x.md5??''}`}
export function markDuplicates(items:TransferItem[],existing:Set<string>){return items.map(x=>existing.has(duplicateKey(x))?{...x,state:'skipped_duplicate' as const,progress:100}:x)}
export const sleep=(ms:number)=>new Promise(r=>setTimeout(r,ms));
export async function withBackoff<T>(fn:(attempt:number)=>Promise<T>,opts={retries:5,baseMs:600}):Promise<T>{let last:unknown;for(let a=0;a<=opts.retries;a++){try{return await fn(a)}catch(e){last=e;const status=(e as {status?:number})?.status;if(![403,408,409,429,500,502,503,504].includes(status??0)||a===opts.retries)throw e;await sleep(Math.min(30000,opts.baseMs*2**a)*(0.7+Math.random()*0.6))}}throw last}
export class TokenBucket{private tokens:number;private last=Date.now();constructor(private capacity:number,private refillPerSec:number){this.tokens=capacity}async take(cost=1){while(true){const now=Date.now();this.tokens=Math.min(this.capacity,this.tokens+(now-this.last)/1000*this.refillPerSec);this.last=now;if(this.tokens>=cost){this.tokens-=cost;return}await sleep(Math.ceil((cost-this.tokens)/this.refillPerSec*1000))}}}
export interface UploadSession{sessionUrl:string;fileId?:string}
export async function resumableUpload(file:File,sessionUrl:string,onProgress:(pct:number)=>void,signal?:AbortSignal,chunkSize=8*1024*1024){
 let offset=0;const status=await fetch(sessionUrl,{method:'PUT',headers:{'Content-Range':`bytes */${file.size}`},signal});
 if(status.status===308){const range=status.headers.get('Range');if(range)offset=Number(range.split('-')[1])+1}
 while(offset<file.size){const end=Math.min(file.size,offset+chunkSize);const res=await withBackoff(async()=>{const r=await fetch(sessionUrl,{method:'PUT',headers:{'Content-Range':`bytes ${offset}-${end-1}/${file.size}`,'Content-Type':file.type||'application/octet-stream'},body:file.slice(offset,end),signal});if(![200,201,308].includes(r.status))throw Object.assign(new Error(`Upload failed ${r.status}`),{status:r.status});return r});
  if(res.status===308){const range=res.headers.get('Range');offset=range?Number(range.split('-')[1])+1:end}else offset=end;onProgress(Math.round(offset/file.size*100))}
 return true}
export const quotaCost={read:5,list:100,copy:50,create:50,download:200} as const;
export const idempotencyKey=(jobId:string,sourceId:string,destParentId:string)=>`${jobId}:${sourceId}:${destParentId}`;
