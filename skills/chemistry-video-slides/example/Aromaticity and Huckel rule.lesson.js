const TITLE='Aromaticity and Hückel’s rule';
const CH=['Introduction','One shared cloud','Extra stability','Four checks','Test some rings','Summary'];
/* opening card: the subtopic name, big */
slide(0,'','',T(90,185,1100,c(P,'Aromaticity'),{s:44,b:600,a:'center'})+T(40,255,1200,'Aromaticity and<br>Hückel’s rule',{s:84,b:700,a:'center'})+T(90,490,1100,'What makes a ring aromatic?',{s:46,a:'center',c:E}));

/* 1 hook */
{ const cx=640,cy=348,p=poly(6,cx,cy,150),H=poly(6,cx,cy,208);
  const letters=p.map((q,i)=>`<circle cx="${q[0]}" cy="${q[1]}" r="23" fill="#1b1d22"/>`+tx(q[0].toFixed(1),q[1].toFixed(1),'C',INK,36)+tx(H[i][0].toFixed(1),H[i][1].toFixed(1),'H',INK,34)).join('');
  const stub=p.map((q,i)=>L(mix(q,H[i],.42),mix(q,H[i],.66),INK,4)).join('');
  const k=1.08,pt=[[0,0]];for(let i=0;i<5;i++){const a=(30+60*i)*Math.PI/180,l=(i%2?133:154)*k,q=pt[i];pt.push([q[0]+l*Math.cos(a),q[1]+l*Math.sin(a)]);}
  const m0=[pt.reduce((s,q)=>s+q[0],0)/6,pt.reduce((s,q)=>s+q[1],0)/6],u=pt.map(q=>[q[0]-m0[0]+cx,q[1]-m0[1]+cy]);
  const lab=(a,i,s,col)=>{const m=mid(a,i,56);return tx(m[0].toFixed(1),m[1].toFixed(1),s,col,38,'middle',600)};
  const col=(p,is,cl)=>is.map(i=>L(p[i],p[(i+1)%6],cl,6)).join('');
  const r=poly(6,cx,cy,150);
  slide(0,'How long are the bonds in benzene?',
   G(0,ring(p,5)+dbl(p,[1,3,5],INK,5,15)+stub+letters,1)
   +G(1,ring(p,5)+col(p,[0,2,4],P)+col(p,[1,3,5],HOT)+dbl(p,[1,3,5],HOT,6,16),2)
   +G(2,col(u,[0,2,4],P)+col(u,[1,3,5],HOT)+dbl(u,[1,3,5],HOT,6,16)+[0,2,4].map(i=>lab(u,i,'154',P)).join('')+[1,3,5].map(i=>lab(u,i,'133',HOT)).join(''),3)
   +G(3,ring(r,6,E)+[0,1,2,3,4,5].map(i=>lab(r,i,'139',E)).join('')),
   cap([[1,`${c(P,'C–C &nbsp;154 pm')} &emsp;&emsp; ${c(HOT,'C=C &nbsp;133 pm')}`],[2,'3 long, 3 short?'],[3,c(E,'All six: 139 pm')],[4,'Between single and double']]));
}
/* 2 goals */
slide(0,'What will we find out?',ring(poly(6,250,370,125),5),
  T(470,205,760,'Why are all six bonds equal?',{s:46,b:600})+T(470,335,760,`What does ${c(OK,'aromatic')} mean?`,{o:1,s:46,b:600})+T(470,465,760,'Which rings are aromatic?',{o:2,s:46,b:600}));
/* 3 double bond */
{ const pr=view(640,350,195),a=[-.67,0,0],b=[.67,0,0],s3=Math.sqrt(3)/2,A=pr(a),B=pr(b);
  const pts=[{v:a,ax:up,h:[[-.5,s3,0],[-.5,-s3,0]]},{v:b,ax:up,h:[[.5,s3,0],[.5,-s3,0]]}];
  const bean=z=>{const q=pr([0,0,z]);return `<ellipse cx="${q[0]}" cy="${q[1]}" rx="190" ry="40" fill="${E}" fill-opacity=".4" stroke="${E}" stroke-width="2.5"/>`};
  const fl=[[540,350],[740,350]],hs=[[-1,-1],[-1,1],[1,-1],[1,1]].map(([x,y])=>[x<0?540-88:740+88,350+y*88]);
  slide(1,'What are the two lines in C=C?',
   G(0,L([572,340],[708,340],P,7)+L([572,362],[708,362],E,7)+hs.map((q,i)=>L(mix(fl[i>>1],q,.3),mix(fl[i>>1],q,.76),INK,4)+tx(q[0],q[1],'H',INK,40)).join('')+tx(540,350,'C',INK,44)+tx(740,350,'C',INK,44),1)
   +G(4,bean(-.78))+scene({pr,pts,bonds:[[0,1]],so:1,lo:2,eo:3,len:1.12,wd:44,hs:34})+G(4,bean(.78))
   +G(1,L(A,B,P,7)+tx(640,A[1]+36,'σ bond',P,36,'middle',600)),
   cap([[1,c(P,'One line is the σ bond')],[2,'1 p orbital on each carbon'],[3,c(E,'1 electron in each')],[4,`Side-by-side overlap = ${c(E,'π bond')}`],[5,`1 π bond = ${c(E,'2 π electrons')}`]]));
}
/* 4 benzene orbitals */
{ const pr=view(640,350,140,.2),pts=flat(6,1.4),o=pts[5],q=pr(o.v);
  const three=[pr(pts[4].v),pr(pts[0].v),pr(add(o.v,o.h[0],.86))].map(e=>L(q,e,HOT,8)).join('');
  slide(1,'What is left on each carbon?',
   scene({pr,pts,so:0,lo:2,eo:3,len:1.05,wd:29,hs:32})+G(1,three+`<circle cx="${q[0]}" cy="${q[1]}" r="10" fill="${HOT}"/>`,2),
   cap([[1,c(HOT,'3 σ bonds, all flat')],[2,c(P,'1 p orbital left on each')],[3,c(E,'6 p orbitals, 6 electrons')]]));
}
/* 5 overlap all round */
{ const pr=view(640,350,140,.2),pts=flat(6,1.4,0,i=>({col:i===0?HOT:P}));
  const nb=s=>[[5,0],[0,1]].map(([i,j])=>L(pr(add(pts[i].v,up,s*.72)),pr(add(pts[j].v,up,s*.72)),E,13,'stroke-opacity=".85"')).join('');
  slide(1,'Which neighbour does it overlap with?',
   G(1,nb(-1),2)+scene({pr,pts,so:0,lo:0,co:2,R:1.4,len:1.05,wd:29,hs:32})+G(1,nb(1),2),
   cap([[1,'Both, equally'],[2,'All the way round'],[3,`6 ${c(E,'delocalised')} electrons`],[4,'Equal share = equal bonds']]));
}
/* 6 drawing */
{ const a=poly(6,420,345,135),b=poly(6,860,345,135),d=poly(6,640,345,150);
  slide(1,'So how do I draw it?',
   G(0,ring(a,6)+dbl(a,[1,3,5],E,6,17),3)+G(1,ring(b,6)+dbl(b,[0,2,4],E,6,17)+arrow([640,345],[690,345],INK,5)+arrow([640,345],[590,345],INK,5),3)
   +G(3,ring(d,6)+`<circle cx="640" cy="345" r="88" fill="none" stroke="${E}" stroke-width="6"/>`),
   cap([[2,'One molecule. It does not flip.'],[3,`${c(E,'Circle')} = 6 delocalised electrons`]]));
}
/* 7 hydrogenation */
{ const B=536,k=.9,lev=(x,h,q=INK)=>L([x-105,B-h*k],[x+105,B-h*k],q,6);
  const ic=(x,h,d)=>{const p=poly(6,x,B-h*k-46,34);return ring(p,4)+dbl(p,d,E,4,9)};
  const num=(x,y,s,q)=>tx(x,y,s,q,44,'start',600);
  slide(2,'Is benzene really more stable?',
   G(0,tx(120,165,'energy, kJ/mol',INK,34,'start')+tx(120,B+29,'cyclohexane',INK,34,'start')+L([120,B],[1210,B],INK,5)+ic(250,120,[1])+lev(250,120)+arrow([250,B-120*k+4],[250,B-4],P,6)+tx(250,B-120*k-105,'cyclohexene',INK,34)+num(272,B-54,'120',P)+tx(230,B-54,'+ H₂',INK,38,'end',600))
   +G(1,tx(500,B-360*k,'imaginary',HOT,34,'end')+ic(620,360,[1,3,5])+L([515,B-360*k],[725,B-360*k],HOT,6,'stroke-dasharray="16 14"')+arrow([620,B-360*k+6],[620,B-4],HOT,6)+num(642,B-170,'360',HOT)+tx(600,B-170,'+ 3 H₂',INK,38,'end',600))
   +G(2,tx(840,B-208*k,'real',P,34,'end')+ic(960,208,[1,3,5])+lev(960,208)+arrow([960,B-208*k+4],[960,B-4],P,6)+num(982,B-105,'208',P)+tx(940,B-105,'+ 3 H₂',INK,38,'end',600))
   +G(3,L([745,B-360*k],[1130,B-360*k],HOT,3,'stroke-dasharray="6 11"')+arrow([1100,B-284*k],[1100,B-360*k+4],E,6)+arrow([1100,B-284*k],[1100,B-208*k],E,6)+num(1122,B-284*k,'152',E)),
   cap([[0,`Add H₂ to 1 double bond: ${c(P,'120')} comes out`],[1,`3 double bonds: we expect ${c(HOT,'360')}`],[2,`Benzene gives only ${c(P,'208')}. It was already lower`],[3,c(E,'152 less than expected: extra stable')],[4,`${c(OK,'Aromatic')} = extra stable, delocalised ring`]],592));
}
/* 8 twist (drag the orange orbital) */
slide(3,'What would break the loop?',`<g id="twist" class="hold"></g>`,
   cap([[0,'All lined up: complete loop'],[1,'Tilted: weaker overlap'],[2,c(HOT,'90°: no overlap')],[3,c(HOT,'No p orbital: no loop')],[4,'A p orbital on every atom, all lined up']]));
/* 9 three checks */
{ const none=()=>({h:[]}),lab=(x,s,o)=>T(x-190,470,380,s,{o,s:44,b:600,a:'center'});
  slide(3,'What do we check first?',
   G(0,ring(poly(6,230,320,112),6))
   +G(1,`<path d="M500,385L720,385L790,255L570,255Z" fill="${P}" fill-opacity=".2" stroke="${P}" stroke-width="3.5"/>`+scene({pr:view(645,320,54),pts:flat(6,1.4,0,none),so:0}))
   +scene({pr:view(1050,320,86,.2),pts:flat(6,1.4,0,none),so:2,lo:2,co:2,R:1.4,len:1.05,wd:18}),
   lab(230,'Ring',0)+lab(645,'Flat',1)+lab(1050,'Complete p loop',2)+cap([[3,`Any one missing: ${c(LAV,'nonaromatic')}`]]));
}
/* 10 Hückel */
{ const p=poly(6,215,340,115),x=i=>720+i*145;
  const row=(y,l,q)=>l.map(([i,s])=>tx(x(i),y,s,q,54,'middle',600)).join('');
  slide(3,'How many electrons in the loop?',
   G(0,ring(p,6)+dbl(p,[1,3,5],E,6,16))+twos(p,[1,3,5],0,36)
   +G(2,L([470,285],[1220,285],'#59616c',2.5)+[0,1,2,3].map(i=>`<text x="${x(i)}" y="245" fill="${INK}" font-size="36" text-anchor="middle"><tspan font-style="italic">n</tspan> = ${i}</text>`).join('')+row(345,[[0,2],[1,6],[2,10],[3,14]],OK))
   +G(3,row(445,[[1,4],[2,8],[3,12]],HOT)),
   T(470,310,190,F1,{o:1,s:46,b:600,c:OK})+T(470,410,190,F0,{o:3,s:46,b:600,c:HOT})
   +cap([[0,c(E,'2 + 2 + 2 = 6 π electrons')],[1,`Hückel’s rule: ${c(OK,F1)}`],[2,`${c(OK,'Aromatic')}: extra stable`],[3,`${c(HOT,'Antiaromatic')}: less stable than expected`]]));
}
/* 11 three outcomes */
slide(3,'What are the three answers?',
   `<rect x="250" y="135" width="780" height="92" rx="18" fill="none" stroke="${P}" stroke-width="4"/>`+G(1,arrow([420,227],[285,302],LAV,6))+G(2,arrow([800,227],[800,302],INK,6))+G(3,arrow([750,375],[610,480],OK,6))+G(4,arrow([850,375],[1000,480],HOT,6)),
   T(190,150,900,'Ring? &ensp; Flat? &ensp; Complete p loop?',{s:44,b:600,a:'center'})
   +T(60,310,400,`any one no<br>${c(LAV,'nonaromatic')}`,{o:1,s:42,b:600,a:'center'})+T(620,310,360,'all yes: count',{o:2,s:42,b:600,a:'center'})
   +T(400,490,400,`${F1}<br>${c(OK,'aromatic')}`,{o:3,s:42,b:600,a:'center'})+T(830,490,400,`${F0}<br>${c(HOT,'antiaromatic')}`,{o:4,s:42,b:600,a:'center'}));
/* 13 benzene */
{ const p=poly(6,290,325,120);
  slide(4,'Benzene',
   G(0,ring(p,6)+dbl(p,[1,3,5],E,6,16))+scene({pr:view(880,325,112,.2),pts:flat(6,1.4,0,()=>({h:[]})),so:2,lo:3,co:3,R:1.4,len:1.05,wd:24})+twos(p,[1,3,5],4),
   checks([['Ring',1,1],['Flat',1,2],['p loop',1,3],[`${c(E,'6')} = 4(1) + 2`,null,4]])+cap([[5,c(OK,'Aromatic')]]));
}
/* 13 cyclobutadiene */
{ const p=[[180,235],[400,235],[400,400],[180,400]];
  const pts=[[.78,.67],[-.78,.67],[-.78,-.67],[.78,-.67]].map(q=>({v:[q[0],q[1],0],ax:up,h:[]}));
  /* one smooth closed band; thicker along the two double bonds (left and right) */
  const pr=view(880,325,150,.28),band=z=>{const N=160,hx=.78,hy=.67,n=5,C=[],W=[];for(let i=0;i<N;i++){const t=i/N*2*Math.PI,x=Math.cos(t),y=Math.sin(t),m=(Math.abs(x)**n+Math.abs(y)**n)**(-1/n);C.push(pr([x*m*hx,y*m*hy,z]));const w=1/(1+Math.exp(-(Math.abs(x)-Math.abs(y))*7));W.push(7+11*w);}
    const side=s=>C.map((q,i)=>{const a=C[(i+N-1)%N],e=C[(i+1)%N],dx=e[0]-a[0],dy=e[1]-a[1],d=Math.hypot(dx,dy);return`${(q[0]-dy/d*W[i]*s).toFixed(1)},${(q[1]+dx/d*W[i]*s).toFixed(1)}`});
    return `<path d="M${side(1).join('L')}Z M${side(-1).join('L')}Z" fill="${E}" fill-rule="evenodd" fill-opacity=".45"/>`};
  slide(4,'Cyclobutadiene',
   G(0,ring(p,6)+dbl(p,[1,3],E,6,16))+G(3,band(-.63))+scene({pr,pts,so:2,lo:3,len:.95,wd:30})+G(3,band(.63))+twos(p,[1,3],4),
   checks([['Ring',1,1],['Flat',1,2],['p loop',1,3],[`${c(E,'4')} = 4(1)`,null,4]])+cap([[5,c(HOT,'Antiaromatic')]]));
}
/* 14 cyclopentadiene */
{ const p=poly(5,290,345,125),t=p[0],pts=flat(5,1.2,0,i=>i===0?{p:0,hot:HOT,h:CH2}:{h:[]});
  slide(4,'Cyclopentadiene: 4 electrons again?',
   G(0,ring(p,6)+dbl(p,[1,3],E,6,16)+L(t,[t[0]-42,t[1]-42],INK,5)+L(t,[t[0]+42,t[1]-42],INK,5)+tx(t[0]-62,t[1]-58,'H',INK,36)+tx(t[0]+62,t[1]-58,'H',INK,36))
   +G(2,L(t,[t[0]-42,t[1]-42],HOT,6)+L(t,[t[0]+42,t[1]-42],HOT,6)+dot(t[0],t[1],HOT,12)+tx(t[0]+105,t[1]-4,'sp³',HOT,40,'start',600))
   +scene({pr:view(840,318,128),pts,so:1,lo:3,co:3,R:1.2,len:1.05,wd:28,hs:34}),
   checks([['Ring',1,1],['Flat',1,1],['p loop',0,3]])+cap([[2,c(HOT,'4 single bonds: no p orbital')],[4,c(LAV,'Nonaromatic')]]));
}
/* 15 COT, true tub geometry */
{ const d=1.534,h=.409,g=.67,V=[[d,-g,h],[d,g,h],[g,d,-h],[-g,d,-h],[-d,g,h],[-d,-g,h],[-g,-d,-h],[g,-d,-h]];
  const cr=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],nz=a=>{const m=Math.hypot(...a);return a.map(q=>q/m)},sub=(a,b)=>a.map((q,i)=>q-b[i]);
  const pts=V.map((v,i)=>{let ax=nz(cr(sub(V[(i+1)%8],v),sub(V[(i+7)%8],v)));if(ax[2]<0)ax=ax.map(q=>-q);return{v,ax,h:[]};});
  const p=poly(8,290,330,130,-112.5),pr=view(860,330,135,.08);
  slide(4,'Cyclooctatetraene: 8 electrons?',
   G(0,ring(p,6)+dbl(p,[0,2,4,6],E,6,16))+scene({pr,pts,so:2,lo:3,len:.75,wd:21})
   +G(2,[0,2,4,6].map(i=>{const a=pr(V[i]),b=pr(V[i+1]);const D=Math.hypot(b[0]-a[0],b[1]-a[1]),o=pr([0,0,0]);let n=[-(b[1]-a[1])/D,(b[0]-a[0])/D];/* inside for the long pair, outside for the steep side bonds */if(((o[0]-a[0])*n[0]+(o[1]-a[1])*n[1]<0)!==(Math.abs(a[1]-b[1])>Math.abs(a[0]-b[0])))n=n.map(q=>-q);const f=q=>[q[0]+n[0]*13,q[1]+n[1]*13];return L(f(mix(a,b,.14)),f(mix(a,b,.86)),E,5)}).join('')),
   checks([['Ring',1,1],['Flat',0,2],['p loop',0,3]])+cap([[2,c(HOT,'Real shape: a tub')],[3,c(HOT,'p orbitals not lined up')],[4,c(LAV,'Nonaromatic')]]));
}
/* 16 practice */
{ const p=poly(7,290,345,130),t=p[0],pts=flat(7,1.62,0,i=>i===0?{p:0,hot:HOT,h:CH2}:{h:[]});
  slide(4,'Your turn: is this aromatic?',
   G(0,ring(p,6)+dbl(p,[1,3,5],E,6,16)+L(t,[t[0]-42,t[1]-36],INK,5)+L(t,[t[0]+42,t[1]-36],INK,5)+tx(t[0]-62,t[1]-50,'H',INK,36)+tx(t[0]+62,t[1]-50,'H',INK,36)+tx(290,562,'cycloheptatriene',P,40,'middle',600))+twos(p,[1,3,5],1)
   +G(2,L(t,[t[0]-42,t[1]-36],HOT,6)+L(t,[t[0]+42,t[1]-36],HOT,6)+dot(t[0],t[1],HOT,12)+tx(t[0]+105,t[1]-2,'sp³',HOT,40,'start',600))
   +scene({pr:view(850,335,108),pts,so:3,lo:3,co:3,R:1.62,len:1.05,wd:23,hs:34}),
   cap([[1,'6 π electrons, so yes?'],[2,c(HOT,'4 single bonds: no p orbital')],[3,c(HOT,'The loop has a gap')],[4,c(LAV,'Nonaromatic')],[5,'Check the loop first. Then count.']]));
}
/* 17 back to the start */
{ const r=poly(6,640,348,150);
  slide(5,'So what is each bond in benzene?',
   G(0,ring(r,6)+[0,1,2,3,4,5].map(i=>{const m=mid(r,i,56);return tx(m[0].toFixed(1),m[1].toFixed(1),'139',E,38,'middle',600)}).join(''))
   +G(1,`<circle cx="640" cy="348" r="88" fill="none" stroke="${E}" stroke-width="6"/>`),
   cap([[1,`1 σ bond + ${c(E,'an equal share of the π cloud')}`],[2,'Between single and double']]));
}
/* 18 summary */
slide(5,'Summary','',
   T(100,165,1080,`${c(OK,'Aromatic')} = extra stable, delocalised ring`,{s:46,b:600})
   +T(100,275,1080,'First: ring, flat, complete p loop',{o:1,s:46,b:600})
   +T(100,385,1080,`Then count: ${c(OK,F1+' aromatic')}, ${c(HOT,F0+' antiaromatic')}`,{o:2,s:46,b:600})
   +T(100,545,1080,`Next: can ${c(P,'C<sub>5</sub>H<sub>5</sub><sup>−</sup>')} be aromatic?`,{o:3,s:42}));

mount();

/* ---------- the tilting orbital: Right moves it, or drag it ---------- */
(()=>{const g=document.getElementById('twist'),sec=g.closest('.slide'),pr=view(640,350,140,.2);let a=0,raf=0,none=false;
  function draw(){const r=a*Math.PI/180,c=Math.cos(r)**2;
    const pts=flat(6,1.4,0,(i,u)=>i===0?{ax:[Math.sin(r),0,Math.cos(r)],col:HOT,p:none?0:1,hot:none?HOT:0,h:none?CH2:[[1,0,0]]}:{});
    
    g.innerHTML=scene({pr,pts,so:0,lo:0,co:0,R:1.4,len:1.05,wd:29,hs:32,ov:(i,j)=>i===0||j===0?(none?0:c):1});}
  function to(t,anim){cancelAnimationFrame(raf);if(!anim){a=t;draw();return;}const s=a,t0=performance.now();(function f(n){const u=Math.min(1,Math.max(0,(n-t0)/600));a=s+(t-s)*u*u*(3-2*u);draw();if(u<1)raf=requestAnimationFrame(f)})(t0);}
  let last=-1;
  function step(k,on){if(!on){last=-1;return;}if(k===last)return;const fresh=last<0;last=k;none=k===3;to([0,45,90,0,0][k],!fresh&&k>0&&k<3);}
  let drag=false;g.style.cursor='grab';
  const ang=e=>{const b=document.getElementById('stage').getBoundingClientRect(),s=b.width/1280,q=pr([1.4,0,0]),x=(e.clientX-b.left)/s-q[0],y=q[1]-(e.clientY-b.top)/s;return Math.max(0,Math.min(90,Math.atan2(Math.max(0,x),Math.max(.01,y))*180/Math.PI));};
  g.addEventListener('pointerdown',e=>{if(none)return;drag=true;g.setPointerCapture(e.pointerId);to(ang(e))});
  g.addEventListener('pointermove',e=>{if(drag)to(ang(e))});
  ['pointerup','pointercancel'].forEach(n=>g.addEventListener(n,()=>drag=false));
  draw();SIMS.push({step,sec});})();
