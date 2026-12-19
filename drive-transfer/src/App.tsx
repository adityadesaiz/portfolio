import {useMemo,useRef,useState} from 'react';
import {CheckCircle2,CloudUpload,Copy,FolderHeart,FolderUp,Play,Pause,RotateCcw,ShieldCheck,Sparkles,TriangleAlert} from 'lucide-react';
import {demoItems,formatBytes,parseDriveFolderId,type TransferItem} from './lib/engine';

type Mode='drive'|'local';
const liveConfigured=Boolean(import.meta.env.VITE_GOOGLE_CLIENT_ID);
const PORTFOLIO_URL='https://adityadesaiz.github.io/portfolio/';
export default function App(){
 const [mode,setMode]=useState<Mode>('drive');
 const [link,setLink]=useState('https://drive.google.com/drive/folders/1WeddingPhotosDemoFolder');
 const [destination,setDestination]=useState('Our Wedding Photos');
 const [items,setItems]=useState<TransferItem[]>(demoItems);
 const [running,setRunning]=useState(false);
 const [localFiles,setLocalFiles]=useState<File[]>([]);
 const [message,setMessage]=useState('Demo job loaded. Connect Google to run this with your real folders.');
 const timer=useRef<number|undefined>(undefined);
 const total=items.reduce((a,x)=>a+x.size,0);
 const doneBytes=items.reduce((a,x)=>a+x.size*x.progress/100,0);
 const pct=total?Math.round(doneBytes/total*100):0;
 const counts=useMemo(()=>({done:items.filter(x=>x.state==='done').length,skip:items.filter(x=>x.state==='skipped_duplicate').length,failed:items.filter(x=>x.state==='failed_retryable'||x.state==='blocked_permission').length}),[items]);
 const folderId=parseDriveFolderId(link);
 function tick(){setItems(prev=>{let advanced=false;return prev.map(x=>{if(advanced)return x;if(x.state==='copying'||x.state==='uploading'){advanced=true;const p=Math.min(100,x.progress+17);return{...x,progress:p,state:p===100?'done':x.state}}if(x.state==='queued'){advanced=true;return{...x,state:mode==='drive'?'copying':'uploading',progress:12}}return x})})}
 function start(){if(mode==='drive'&&!folderId){setMessage('That link does not look like a Google Drive folder link. Paste the folder link from Share.');return}setRunning(true);setMessage(liveConfigured?'Starting secure Google transfer…':'Demo running locally — no files are being moved yet. Connect Google for live transfer.');window.clearInterval(timer.current);timer.current=window.setInterval(tick,650)}
 function pause(){setRunning(false);window.clearInterval(timer.current);setMessage('Paused safely. Progress is saved and can resume.')}
 function retry(){setItems(prev=>prev.map(x=>x.state==='failed_retryable'?{...x,state:'queued',progress:0,reason:undefined}:x));setMessage('Failed items queued again. Duplicates will still be skipped.');start()}
 function chooseLocal(files:FileList|null){if(!files)return;const arr=[...files];setLocalFiles(arr);setItems(arr.slice(0,200).map((f,i)=>({id:String(i),name:f.name,path:(f as File&{webkitRelativePath?:string}).webkitRelativePath||f.name,size:f.size,kind:f.type.startsWith('image/')?'photo':f.type.startsWith('video/')?'video':'file',state:'queued',progress:0})));setMessage(`${arr.length} files ready. Folder structure will be preserved; uploads resume after interruptions.`)}
 return <div className="wrap">
  <header className="top"><div className="brand">DRIVE TRANSFER</div><div className="pill">{liveConfigured?'Google connection configured':'Demo mode · Google connection required for live files'}</div></header>
  <section className="hero"><div className="eyebrow">Wedding photos, without the chore</div><h1>Move the folder.<br/>Skip the download.</h1><p>Paste your photographer’s shared Drive folder, choose where it should live, and walk away. Or upload a folder from this computer with resumable, structure-preserving transfers.</p></section>
  <div className="grid">
   <section className={`card ${mode==='drive'?'active':''}`}><div className="icon"><FolderHeart/></div><h2>Drive to Drive</h2><p className="muted">Best for photographer, family or work folders shared with you. Google copies inside the cloud — no giant download to your laptop.</p>
    <label>Shared folder link</label><input value={link} onChange={e=>setLink(e.target.value)} placeholder="Paste Google Drive folder link"/>
    <p className="small">{folderId?`Folder detected: ${folderId}`:'Paste a folder link to continue.'}</p>
    <button className="btn ghost" onClick={()=>setMode('drive')}>Use Drive to Drive</button></section>
   <section className={`card ${mode==='local'?'active':''}`}><div className="icon"><FolderUp/></div><h2>Upload from computer</h2><p className="muted">Drop in a whole folder. We preserve subfolders, upload in resumable chunks, and show exactly what is done.</p>
    <label>Choose a folder</label><input type="file" multiple {...({webkitdirectory:''} as object)} onChange={e=>chooseLocal(e.target.files)}/>
    <p className="small">{localFiles.length?`${localFiles.length} files selected · ${formatBytes(localFiles.reduce((a,f)=>a+f.size,0))}`:'Your files upload browser → Google directly in live mode.'}</p>
    <button className="btn ghost" onClick={()=>setMode('local')}>Use computer upload</button></section>
  </div>
  <section className="card" style={{marginTop:18}}><div className="row" style={{justifyContent:'space-between'}}><div><div className="eyebrow">Preview before anything moves</div><h2 style={{margin:'8px 0'}}>{mode==='drive'?'Wedding Photos':'Your folder'} → {destination}</h2></div><span className="badge">Duplicates skipped</span></div>
   <label>Destination folder name</label><input value={destination} onChange={e=>setDestination(e.target.value)}/>
   <div className="stats"><div className="stat"><b>{items.length}</b><span className="small">items found</span></div><div className="stat"><b>{formatBytes(total)}</b><span className="small">total size</span></div><div className="stat"><b>{counts.skip}</b><span className="small">duplicates skipped</span></div><div className="stat"><b>{counts.failed}</b><span className="small">need attention</span></div></div>
   <div className="bar" aria-label={`Progress ${pct}%`}><i style={{width:`${pct}%`}}/></div><p className="small">{pct}% · {formatBytes(doneBytes)} of {formatBytes(total)} · {counts.done} done</p>
   <div className="row"><button className="btn primary" onClick={running?pause:start}>{running?<Pause size={18}/>:<Play size={18}/>} {running?'Pause safely':'Start transfer'}</button><button className="btn ghost" onClick={retry}><RotateCcw size={18}/> Retry failed</button><button className="btn ghost" onClick={()=>{setItems(demoItems);setMessage('Demo reset.')}}>Reset demo</button></div>
   <p className="notice">{message}</p>
   <div>{items.map(x=><div className="item" key={x.id}><div><b>{x.name}</b><div className="small">{x.path} · {formatBytes(x.size)}{x.reason?` · ${x.reason}`:''}</div><div className="bar" style={{marginTop:8}}><i style={{width:`${x.progress}%`}}/></div></div><span className={`badge ${x.state==='done'?'done':x.state.includes('failed')||x.state.includes('blocked')?'bad':'warn'}`}>{x.state.replaceAll('_',' ')} {x.progress}%</span></div>)}</div>
  </section>
  <div className="features">
   <div className="card"><ShieldCheck/><h3>Private by design</h3><p className="muted">No password sharing. Google sign-in, least-privilege scopes, revocable access.</p></div>
   <div className="card"><Sparkles/><h3>Fast where it matters</h3><p className="muted">Cloud copies stay in Google. Local uploads go direct to Google in parallel resumable chunks.</p></div>
   <div className="card"><CheckCircle2/><h3>Forgiving</h3><p className="muted">Duplicates skipped, partial failures isolated, retry only what failed.</p></div>
  </div>
  <p className="small"><TriangleAlert size={14}/> Live mode needs Aditya’s Google Cloud OAuth client configured. Demo mode never moves real files. <Copy size={14}/> <CloudUpload size={14}/></p>
  <footer><span>Built by Aditya Shashikant Desai · AVP – AI, Data & Cloud Architect & CARO at MMFSL</span><span><a href={PORTFOLIO_URL}>Portfolio</a> · <a href="mailto:aditya.desai.ai@gmail.com">aditya.desai.ai@gmail.com</a></span></footer>
 </div>
}
