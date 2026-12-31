/* Drawing kit for video slides. A lesson file defines TITLE and CH, calls slide(...), then may add SIMS. */
const SIMS=[];
/* ---------- colours: one meaning each ---------- */
const INK='#ececec', P='#9ccff2', E='#f2e7a0', HOT='#f5c38e', OK='#a8e6c1', LAV='#cdb9f2';
/* ---------- small builders ---------- */
const at=(o,out)=>(o?` class="step" data-o="${o}"`:'')+(out?` ${o?'':'class="step" data-o="0"'} data-out="${out}"`:'');
const G=(o,s,out)=>`<g${at(o,out)}>${s}</g>`;
const T=(x,y,w,html,k={})=>`<div${at(k.o,k.out).replace('class="step"','class="step t"').replace(/^$/,' class="t"')} style="left:${x}px;top:${y}px;width:${w}px;font-size:${k.s||30}px;color:${k.c||INK};text-align:${k.a||'left'};font-weight:${k.b||400}">${html}</div>`;
const F=(x,y,w,items,s=30)=>`<div class="flow" style="left:${x}px;top:${y}px;width:${w}px;font-size:${s}px">${items.map(([h,o])=>`<p${at(o)}>${h}</p>`).join('')}</div>`;
const L=(a,b,c=INK,w=4.5,x='')=>`<line x1="${a[0].toFixed(1)}" y1="${a[1].toFixed(1)}" x2="${b[0].toFixed(1)}" y2="${b[1].toFixed(1)}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" ${x}/>`;
const tx=(x,y,s,c=INK,z=28,a='middle',w=500)=>`<text x="${x}" y="${y}" fill="${c}" font-size="${z}" text-anchor="${a}" dominant-baseline="central" font-weight="${w}">${s}</text>`;
const dot=(x,y,c=E,r=6.5)=>`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="${c}" stroke="#1b1d22" stroke-width="1.5"/>`;
const mix=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t];
function arrow(a,b,c=INK,w=4){const d=Math.hypot(b[0]-a[0],b[1]-a[1]),u=[(b[0]-a[0])/d,(b[1]-a[1])/d],h=w*4,e=[b[0]-u[0]*h,b[1]-u[1]*h],n=[-u[1],u[0]],k=w*1.7;
  return L(a,[e[0]+u[0]*2,e[1]+u[1]*2],c,w)+`<path d="M${b} L${e[0]+n[0]*k},${e[1]+n[1]*k} L${e[0]-n[0]*k},${e[1]-n[1]*k}Z" fill="${c}"/>`;}
/* flat ring: vertices, bonds, inner second lines */
const poly=(n,cx,cy,r,a0=-90)=>[...Array(n)].map((_,i)=>{const a=(a0+i*360/n)*Math.PI/180;return[cx+r*Math.cos(a),cy+r*Math.sin(a)]});
function inner(p,i,off=13,cut=.14){const n=p.length,a=p[i],b=p[(i+1)%n],c=[p.reduce((s,q)=>s+q[0],0)/n,p.reduce((s,q)=>s+q[1],0)/n],m=mix(a,b,.5);
  let v=[-(b[1]-a[1]),b[0]-a[0]];const d=Math.hypot(...v);v=[v[0]/d*off,v[1]/d*off];if((c[0]-m[0])*v[0]+(c[1]-m[1])*v[1]<0)v=[-v[0],-v[1]];
  const s=q=>[q[0]+v[0],q[1]+v[1]];return[s(mix(a,b,cut)),s(mix(a,b,1-cut))];}
const ring=(p,w=4.5,c=INK)=>p.map((q,i)=>L(q,p[(i+1)%p.length],c,w)).join('');
const dbl=(p,is,c=E,w=4.5,off=13)=>is.map(i=>L(...inner(p,i,off),c,w)).join('');
const mid=(p,i,out=0)=>{const n=p.length,m=mix(p[i],p[(i+1)%n],.5),c=[p.reduce((s,q)=>s+q[0],0)/n,p.reduce((s,q)=>s+q[1],0)/n],d=Math.hypot(m[0]-c[0],m[1]-c[1]);return[m[0]+(m[0]-c[0])/d*out,m[1]+(m[1]-c[1])/d*out];};
/* ---------- 3D: x right, y away, z up ---------- */
const PITCH=24*Math.PI/180;
const view=(cx,cy,S,yaw=0)=>v=>{const c=Math.cos(yaw),s=Math.sin(yaw),x=v[0]*c-v[1]*s,y=v[0]*s+v[1]*c;return[cx+S*x,cy-S*(v[2]*Math.cos(PITCH)+y*Math.sin(PITCH)),y];};
const add=(a,b,t=1)=>a.map((q,i)=>q+b[i]*t);
function lobe(pr,o,ax,len,wd,col=P){const a=pr(o),b=pr(add(o,ax,len));let dx=b[0]-a[0],dy=b[1]-a[1],d=Math.hypot(dx,dy);const D=Math.max(d,wd*1.25);if(d<1){dx=0;dy=-1;d=1}
  const u=[dx/d,dy/d],n=[-u[1],u[0]],q=(t,s)=>`${(a[0]+u[0]*D*t+n[0]*wd*s).toFixed(1)},${(a[1]+u[1]*D*t+n[1]*wd*s).toFixed(1)}`;
  return `<path d="M${q(0,0)} C${q(.3,.35)} ${q(.55,1)} ${q(.8,.92)} C${q(1.07,.8)} ${q(1.07,-.8)} ${q(.8,-.92)} C${q(.55,-1)} ${q(.3,-.35)} ${q(0,0)}Z" fill="${col}" fill-opacity=".5" stroke="${col}" stroke-width="2.2"/>`;}
/* a ring of carbons with p orbitals. pts:{v,ax,p}. steps: ring, lobes, e, cloud */
function scene(k){const{pr,pts,len=1.15,wd=22,so,lo,eo,co,out}=k,n=pts.length,open=k.open;const idx=pts.map((_,i)=>i).sort((a,b)=>pr(pts[b].v)[2]-pr(pts[a].v)[2]);
  const bonds=(k.bonds||pts.map((_,i)=>[i,(i+1)%n])).filter(b=>!(open&&b[1]===0));
  const lob=s=>idx.filter(i=>pts[i].p!==0).map(i=>lobe(pr,pts[i].v,pts[i].ax.map(q=>q*s),len,wd,pts[i].col||P)).join('');
  const cloud=s=>bonds.map(([i,j])=>{const f=(k.ov?k.ov(i,j):(pts[i].p!==0&&pts[j].p!==0?1:0));if(f<.02)return'';let d=[];for(let t=0;t<=8;t++){const u=t/8;let v=pts[i].v.map((q,m)=>q+(pts[j].v[m]-q)*u);if(k.R){const r=Math.hypot(v[0],v[1]);v=[v[0]*k.R/r,v[1]*k.R/r,v[2]];}const q=pr(add(v,[0,0,1],s*len*.66));d.push(q[0].toFixed(1)+','+q[1].toFixed(1));}
    return `<polyline points="${d.join(' ')}" fill="none" stroke="${E}" stroke-width="${wd*1.05}" stroke-opacity="${f.toFixed(2)}" stroke-linejoin="round" stroke-linecap="${f>.99?'round':'butt'}"/>`}).join('');
  const sig=bonds.map(([i,j])=>L(pr(pts[i].v),pr(pts[j].v),INK,5)).join('')+pts.map(q=>(q.h||[]).map(h=>L(pr(q.v),pr(add(q.v,h,.86)),q.hot||INK,3.5)+(()=>{const e=pr(add(q.v,h,1.16));return tx(e[0].toFixed(1),e[1].toFixed(1),'H',q.hot||INK,k.hs||22)})()).join('')).join('');
  const at0=pts.map(q=>{const a=pr(q.v);return `<circle cx="${a[0].toFixed(1)}" cy="${a[1].toFixed(1)}" r="${q.hot?9:7}" fill="${q.hot||INK}"/>`}).join('');
  const el=idx.filter(i=>pts[i].p!==0&&pts[i].e!==0).map(i=>{const a=pr(add(pts[i].v,pts[i].ax,len*.72));return dot(a[0],a[1],E,10)}).join('');
  return (co!=null?G(co,`<g opacity=".42">${cloud(-1)}</g>`,out):'')+(lo!=null?G(lo,lob(-1),out):'')+G(so,sig+at0,out)+(lo!=null?G(lo,lob(1),out):'')+(co!=null?G(co,`<g opacity=".42">${cloud(1)}</g>`,out):'')+(eo!=null?G(eo,el,out):'');}
const up=[0,0,1];
function flat(n,R,a0=0,mod=()=>({})){return[...Array(n)].map((_,i)=>{const a=(a0+i*360/n)*Math.PI/180,r=[Math.cos(a),Math.sin(a),0];return Object.assign({v:r.map(q=>q*R),ax:up,h:[r],r},mod(i,r));});}
/* ---------- slides ---------- */
const out=[];
/* extra=true: optional 'Good to know' slide in the yellow frame */
function slide(ch,h,svg,txt='',extra=false){out.push(`<section class="slide${extra?' extra':''}" data-ch="${ch}"><header>${TITLE}</header><h2>${h}</h2><svg class="art" viewBox="0 0 1280 720">${svg}</svg>${txt}</section>`);}

/* one takeaway at a time, under the picture. [click, words]; the next one replaces it */
const cap=(items,y=588)=>items.map(([o,h],i)=>h?T(40,y,1200,h,{o:o||0,out:items[i+1]?items[i+1][0]:0,s:46,b:600,a:'center'}):'').join('');
const c=(col,h)=>`<span style="color:${col}">${h}</span>`;
const N='<i>n</i>', F1=`4${N}&nbsp;+&nbsp;2`, F0=`4${N}`;
const twos=(p,is,o,off=34)=>G(o,is.map(i=>{const m=mid(p,i,off);return tx(m[0].toFixed(1),m[1].toFixed(1),'2',E,40,'middle',600)}).join(''));
/* the checks, always on the same line: [text, passed?, click] */
const checks=l=>l.map((r,i)=>r?T([110,340,560,870][i],520,300,`${r[0]} ${r[1]==null?'':r[1]?c(OK,'✓'):c(HOT,'✗')}`,{o:r[2],s:38,b:600,a:'center'}):'').join('');
const CH2=[[.58,0,.82],[.58,0,-.82]];


/* ---------- reactions ---------- */
/* formulas: digits after a letter or bracket become subscripts, ^x or ^{..} superscripts. fm = html, lab = svg label */
const toks=s=>[...s.matchAll(/\^\{([^}]*)\}|\^(.)|((?<=[A-Za-z)\]])\d+)|([^^\d]+|.)/gs)].map(m=>m[1]!=null||m[2]!=null?[m[1]??m[2],-1]:m[3]!=null?[m[3],1]:[m[4],0]);
const fm=s=>toks(s).map(([t,l])=>l<0?`<sup>${t}</sup>`:l?`<sub>${t}</sub>`:t).join('');
const wid=(s,z)=>toks(s).reduce((a,[t,l])=>a+[...t].reduce((q,h)=>q+(/[il.,|]/.test(h)?.26:/[A-Z+=−]/.test(h)?.67:/ /.test(h)?.28:.54),0)*z*(l?.64:1),0);
function lab(x,y,s,col=INK,z=40,a='middle',w=500){let cur=0;const X=a==='s'?x-wid(s[0],z)/2:a==='e'?x+wid(s.at(-1),z)/2:x;
  return `<text x="${X.toFixed(1)}" y="${(y+z*.35).toFixed(1)}" fill="${col}" font-size="${z}" text-anchor="${{s:'start',e:'end'}[a]||a}" font-weight="${w}">${toks(s).map(([t,l])=>{const d=l<0?-z*.36:l?z*.17:0,r=`<tspan dy="${(d-cur).toFixed(1)}"${l?` font-size="${(z*.64).toFixed(1)}"`:''}>${t}</tspan>`;cur=d;return r}).join('')}</text>`;}
/* mol(x,y,{id:[dx,dy,label,colour,anchor]},['a-b','a=b',['a#b',colour]],{u:bond length,z:letter size}). anchor 's' = first letter sits on the point, 'e' = last letter.
   bonds: - = #  . dashed  > wedge  ! hashed. returns {s: svg, p(id): point, m(a,b,off): bond middle} */
function mol(x,y,A,B=[],k={}){const u=k.u||96,z=k.z||42,p=i=>[x+A[i][0]*u,y+A[i][1]*u];
  const trim=(i,d)=>{const l=A[i][2];if(!l)return 0;const w=wid(l,z),a=A[i][4],r=a==='s'?w-wid(l[0],z)/2:a==='e'?wid(l.at(-1),z)/2:w/2,q=a==='s'?wid(l[0],z)/2:a==='e'?w-wid(l.at(-1),z)/2:w/2;
    return Math.min(Math.abs(d[0])<.01?1e9:((d[0]>0?r:q)+7)/Math.abs(d[0]),Math.abs(d[1])<.01?1e9:z*.55/Math.abs(d[1]));};
  const bond=b=>{const [q,col]=Array.isArray(b)?b:[b],[,i,t,j]=/^(\w+)([-=#.>!])(\w+)$/.exec(q),a=p(i),e=p(j),D=Math.hypot(e[0]-a[0],e[1]-a[1]),d=[(e[0]-a[0])/D,(e[1]-a[1])/D],n=[-d[1],d[0]],s=trim(i,d),f=trim(j,[-d[0],-d[1]]),W=k.w||5;
    const ln=(o,c2,x='')=>L([a[0]+d[0]*s+n[0]*o,a[1]+d[1]*s+n[1]*o],[e[0]-d[0]*f+n[0]*o,e[1]-d[1]*f+n[1]*o],c2,W,x);
    if(t==='=')return ln(-7,INK)+ln(7,col||E);if(t==='#')return ln(-12,col||E)+ln(0,INK)+ln(12,col||E);if(t==='.')return ln(0,col||HOT,'stroke-dasharray="3 12"');
    const a1=[a[0]+d[0]*s,a[1]+d[1]*s],e1=[e[0]-d[0]*f,e[1]-d[1]*f];
    if(t==='>')return `<path d="M${a1} L${e1[0]+n[0]*10},${e1[1]+n[1]*10} L${e1[0]-n[0]*10},${e1[1]-n[1]*10}Z" fill="${col||INK}"/>`;
    if(t==='!')return [...Array(6)].map((_,h)=>{const m=mix(a1,e1,(h+1)/6),g=2+h*1.7;return L([m[0]+n[0]*g,m[1]+n[1]*g],[m[0]-n[0]*g,m[1]-n[1]*g],col||INK,3.5)}).join('');
    return ln(0,col||INK);};
  return {s:B.map(bond).join('')+Object.keys(A).map(i=>A[i][2]?lab(...p(i),A[i][2],A[i][3]||INK,z,A[i][4]||'middle'):'').join(''),p,m:(a,b,o=0)=>{const q=p(a),e=p(b),D=Math.hypot(e[0]-q[0],e[1]-q[1]);return[(q[0]+e[0])/2-(e[1]-q[1])/D*o,(q[1]+e[1])/2+(e[0]-q[0])/D*o]}};}
/* one-electron arrow: line runs to the tip, one barb on the outer side */
function half1(a,b,bend,col=E,w=5){const D=Math.hypot(b[0]-a[0],b[1]-a[1]),n=[-(b[1]-a[1])/D,(b[0]-a[0])/D],q=[(a[0]+b[0])/2+n[0]*bend*2,(a[1]+b[1])/2+n[1]*bend*2],t=Math.hypot(b[0]-q[0],b[1]-q[1]),u=[(b[0]-q[0])/t,(b[1]-q[1])/t],m=[-u[1],u[0]],o=m[0]*(a[0]-b[0])+m[1]*(a[1]-b[1])<0?1:-1;
  const f=v=>v.map(g=>g.toFixed(1)).join(','),at=(l,s)=>f([b[0]-u[0]*l+m[0]*o*s,b[1]-u[1]*l+m[1]*o*s]);
  return `<path d="M${f(a)} Q${f(q)} ${at(15,0)}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round"/><path d="M${at(0,-w/2)} L${at(27,17)} L${at(18,w/2)} L${at(16,-w/2)}Z" fill="${col}" stroke="${col}" stroke-width="1" stroke-linejoin="round"/>`;}
/* curved electron arrow; bend is signed; half=true: one electron */
function curve(a,b,bend=60,col=E,half=false,w=5){if(half)return half1(a,b,bend,col,w);const D=Math.hypot(b[0]-a[0],b[1]-a[1]),n=[-(b[1]-a[1])/D,(b[0]-a[0])/D],q=[(a[0]+b[0])/2+n[0]*bend*2,(a[1]+b[1])/2+n[1]*bend*2],t=Math.hypot(b[0]-q[0],b[1]-q[1]),u=[(b[0]-q[0])/t,(b[1]-q[1])/t],m=[-u[1],u[0]],h=22,e=[b[0]-u[0]*h,b[1]-u[1]*h],k=11,sg=bend>0?-1:1;
  const f=v=>v.map(g=>g.toFixed(1)).join(',');
  return `<path d="M${f(a)} Q${f(q)} ${f([e[0]+u[0]*3,e[1]+u[1]*3])}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round"/><path d="M${f(b)} L${f([e[0]+m[0]*k*(half?sg*1.3:1),e[1]+m[1]*k*(half?sg*1.3:1)])} L${half?f(e):f([e[0]-m[0]*k,e[1]-m[1]*k])}Z" fill="${col}"/>`;}
/* reaction arrow with words above and below */
const rx=(x1,x2,y,top='',bot='',col=INK,z=34)=>arrow([x1,y],[x2,y],INK,5)+(top?lab((x1+x2)/2-8,y-34,top,col,z):'')+(bot?lab((x1+x2)/2-8,y+36,bot,col,z):'');
const lp=(x,y,v=false,col=E)=>v?dot(x,y-9,col,6)+dot(x,y+9,col,6):dot(x-9,y,col,6)+dot(x+9,y,col,6);
/* repeated slides */
const lines=(l,k={})=>l.map((s,i)=>T(k.x||110,(k.y||190)+i*(k.d||125),1080,s,{o:i,s:46,b:600})).join('');
const goals=(ch,l)=>slide(ch,'What will we find out?','',lines(l));
const summary=(ch,l)=>slide(ch,'Summary','',lines(l,{y:165,d:112}));
/* moving picture: draw(v) returns svg; vals = value at each click; drag={x0,x1,v0,v1} lets the pointer move it. put <g id=.. class="hold"> on the slide; call after mount() */
function sim(id,draw,vals,drag,ms=550){const g=document.getElementById(id),sec=g.closest('.slide');let a=vals[0],raf=0,last=-1,dn=false;const show=v=>{a=v;g.innerHTML=draw(v)};
  function to(t,an){cancelAnimationFrame(raf);if(!an)return show(t);const s=a,t0=performance.now();(function f(n){const u=Math.min(1,Math.max(0,(n-t0)/ms));show(s+(t-s)*u*u*(3-2*u));if(u<1)raf=requestAnimationFrame(f)})(t0);}
  if(drag){g.style.cursor='grab';const v=e=>{const b=document.getElementById('stage').getBoundingClientRect(),x=(e.clientX-b.left)*1280/b.width;return drag.v0+(drag.v1-drag.v0)*Math.max(0,Math.min(1,(x-drag.x0)/(drag.x1-drag.x0)))};
    g.addEventListener('pointerdown',e=>{dn=true;g.setPointerCapture(e.pointerId);to(v(e))});g.addEventListener('pointermove',e=>{if(dn)to(v(e))});['pointerup','pointercancel'].forEach(n=>g.addEventListener(n,()=>dn=false));}
  show(a);SIMS.push({sec,step(k,on){if(!on){last=-1;return}if(k===last)return;const fresh=last<0;last=k;to(vals[Math.min(k,vals.length-1)],!fresh)}});}
/* Newman: front bonds up, lower left, lower right; back turned by ang degrees. subs = labels [front x3, back x3] */
function newman(cx,cy,R,ang,k={}){const S=k.subs||Array(6).fill('H'),z=k.z||34,pt=(d,r)=>[cx+r*Math.sin(d*Math.PI/180),cy-r*Math.cos(d*Math.PI/180)],hid=((ang+60)%120+120)%120-60,near=Math.exp(-((hid/18)**2)),off=9*near, /* smooth nudge near eclipsed, one way only: no jump */
    cb=k.back||P,cf=k.front||HOT,tag=(d,s,col)=>{const q=pt(d,R*1.86);return lab(q[0]+Math.sin(d*Math.PI/180)*(wid(s,z)-wid('H',z))/2,q[1],s,col,z)};
  return [0,1,2].map(i=>{const d=ang+off+i*120;return L(pt(d,R),pt(d,R*1.55),cb,6)+tag(d+near*(S[3+i].length>1?16:6),S[3+i],cb)}).join('')+`<circle cx="${cx}" cy="${cy}" r="${R}" fill="#1b1d22" stroke="${cb}" stroke-width="6"/>`+[0,1,2].map(i=>L([cx,cy],pt(i*120,R*1.55),cf,6)+tag(i*120-near*(S[i].length>1?16:6),S[i],cf)).join('')+dot(cx,cy,cf,9);}
/* sawhorse, front carbon lower left */
function sawhorse(cx,cy,S,ang,k={}){const pr=view(cx,cy,S,.75),cb=k.back||P,cf=k.front||HOT,A=[-1,0,0],B=[1,0,0],z=k.z||34,sb=k.subs||Array(6).fill('H');
  const h=(o,sg,d,col,t)=>{const r=(d+32)*Math.PI/180,v=[sg*.3,-Math.sin(r)*.95,Math.cos(r)*.95],a=pr(o),b=pr(add(o,v)),e=pr(add(o,v,1.33));return L(a,b,col,5.5)+lab(e[0],e[1],t,col,z)};
  return [0,1,2].map(i=>h(B,1,ang+i*120,cb,sb[3+i])).join('')+L(pr(A),pr(B),INK,6)+dot(...pr(B).slice(0,2),cb,9)+[0,1,2].map(i=>h(A,-1,i*120,cf,sb[i])).join('')+dot(...pr(A).slice(0,2),cf,9);}

function mount(){document.getElementById('stage').insertAdjacentHTML('afterbegin',out.join('')+`<footer>${CH.map(c=>`<span>${c}</span>`).join('')}</footer>`);}
