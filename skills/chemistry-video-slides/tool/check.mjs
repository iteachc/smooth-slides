// node check.mjs "<lesson>.html" <folder for screenshots>  : clicks forward and back, saves every state, lists clipped or overlapping text
import {spawn} from 'child_process';import fs from 'fs';import {pathToFileURL} from 'url';import path from 'path';import os from 'os';
const [,,file,outdir]=process.argv;fs.mkdirSync(outdir,{recursive:true});
// uses Edge or Chrome; set the BROWSER environment variable if yours is somewhere else
const BROWSER=process.env.BROWSER||['C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe','C:/Program Files/Microsoft/Edge/Application/msedge.exe','C:/Program Files/Google/Chrome/Application/chrome.exe','/Applications/Google Chrome.app/Contents/MacOS/Google Chrome','/usr/bin/google-chrome','/usr/bin/chromium'].find(f=>fs.existsSync(f));
if(!BROWSER){console.error('No Edge or Chrome found. Set BROWSER to its full path.');process.exit(1)}
const PORT=9400+process.pid%500;const ed=spawn(BROWSER,['--headless','--disable-gpu','--remote-debugging-port='+PORT,'--user-data-dir='+path.join(os.tmpdir(),'video-slides-edge-'+PORT),'--window-size=1280,720','about:blank'],{stdio:'ignore'});
const sl=ms=>new Promise(r=>setTimeout(r,ms));let t;for(let i=0;i<40&&!t;i++){await sl(300);try{t=(await (await fetch(`http://127.0.0.1:${PORT}/json`)).json()).find(x=>x.type==='page')}catch{}}
const ws=new WebSocket(t.webSocketDebuggerUrl);await new Promise(r=>ws.onopen=r);let id=0;const w={};const errs=[];
ws.onmessage=m=>{const d=JSON.parse(m.data);if(d.id){w[d.id]?.(d.result||d.error)}else if(d.method==='Runtime.exceptionThrown')errs.push(d.params.exceptionDetails.exception?.description||d.params.exceptionDetails.text)};
const c=(method,params={})=>new Promise(r=>{w[++id]=r;ws.send(JSON.stringify({id,method,params}))});
const ev=async e=>(await c('Runtime.evaluate',{expression:e,returnByValue:true,awaitPromise:true})).result?.value;
await c('Runtime.enable');await c('Page.enable');await c('Emulation.setDeviceMetricsOverride',{width:1280,height:720,deviceScaleFactor:1,mobile:false});
await c('Page.navigate',{url:pathToFileURL(file).href});await sl(900);
const n=await ev('slides.length'),cnt=await ev('JSON.stringify(count)');console.log('slides',n,'clicks',cnt,'total',JSON.parse(cnt||'[]').reduce((a,b)=>a+b,0)+n-1);
const state=`JSON.stringify([cur,shown,[...slides[cur].querySelectorAll('.step')].map(e=>+e.classList.contains('on')).join('')])`;
const key=async(k,v)=>{for(const type of['keyDown','keyUp'])await c('Input.dispatchKeyEvent',{type,key:k,code:k,windowsVirtualKeyCode:v})};
const chk=`(()=>{const o=[],s=slides[cur],v=[...s.querySelectorAll('.t,h2,.art text')].filter(e=>{const st=e.closest('.step');return !st||st.classList.contains('on')}).map(e=>{const r=document.createRange();r.selectNodeContents(e);const b=r.getBoundingClientRect();return[b,e.textContent.trim().slice(0,28)]}).filter(x=>x[0].width>1&&x[1]);
v.forEach(([b,t],i)=>{if(b.left<20||b.right>1262||b.bottom>682||b.top<20)o.push('EDGE '+t+' '+[b.left,b.top,b.right,b.bottom].map(Math.round));v.slice(i+1).forEach(([d,u])=>{const x=Math.min(b.right,d.right)-Math.max(b.left,d.left),y=Math.min(b.bottom,d.bottom)-Math.max(b.top,d.top);if(x>3&&y>6)o.push('HIT '+t+' | '+u)})});return o.join('\\n')})()`;
const seen=[];const f=[];for(;;){const st=await ev(state);seen.push(st);const [a,b]=JSON.parse(st);await sl(+process.env.WAIT||700);const p=await ev(chk);if(p)console.log(a+1+'.'+b,p);
 const im=await c('Page.captureScreenshot',{format:'png'});const nm=`${String(a+1).padStart(2,'0')}_${b}.png`;fs.writeFileSync(path.join(outdir,nm),Buffer.from(im.data,'base64'));f.push(nm);
 if(a===n-1&&b===JSON.parse(cnt)[a])break;await key('ArrowRight',39);if(await ev(state)===st){console.log('STUCK',st);break}}
let bad=0;for(let i=seen.length-2;i>=0;i--){await key('ArrowLeft',37);if(await ev(state)!==seen[i])bad++}console.log('states',seen.length,'backward mismatches',bad,'errors',errs.join('\n')||'none');
await c('Browser.close');ed.kill();process.exit(0);
