// ============================================
// SIMULADOR DE DIREÇÃO COM O INSTRUTOR AIT
// Estrada em pseudo-3D desenhada em <canvas>: faixas, placas, semáforos,
// pedestres e veículos. O Instrutor AIT narra cada situação.
// Funciona no navegador e também no Node (para gerar quadros de teste).
// ============================================
(function(root){
const SEG=200, RW=2000, CAM_H=1000, DRAW=170;
const DEPTH=1/Math.tan(50*Math.PI/180);
const PLAYER_Z=CAM_H*DEPTH;
const K=70; // unidades por segundo para cada km/h
const STOPGAP=2400; // a frente do carro fica antes da linha de retenção
const W=960, H=540;

const THEMES={
 city:{sky:['#1d3b63','#86b7e0'],far:'#5b6b82',side:['#7b8494','#737c8c'],road:['#3c4149','#393e46'],curb:['#e5e7eb','#9ca3af']},
 bairro:{sky:['#245a8a','#a7d3f0'],far:'#5f7c6a',side:['#6f9a5c','#68925a'],road:['#41464e','#3e434b'],curb:['#d1d5db','#a1a7b0']},
 rural:{sky:['#2563a8','#bfe0f5'],far:'#5d8f6b',side:['#4f9a45','#4a9241'],road:['#454950','#42464d'],curb:null},
};
const YEL='#facc15', WHT='#f8fafc';

// ---------- construção da estrada ----------
function buildRoad(route){
  const segs=[];let i=0;
  const last=route.sections[route.sections.length-1];
  route.sections.concat([Object.assign({},last,{n:DRAW+20,curve:0})]).forEach(s=>{
    for(let k=0;k<s.n;k++,i++){
      // curvas entram e saem suavemente
      const t=k/s.n, ease=s.curve?Math.sin(Math.PI*t):0;
      segs.push({index:i,p1:{z:i*SEG,s:{}},p2:{z:(i+1)*SEG,s:{}},curve:(s.curve||0)*ease,theme:s.theme||'city',
        center:s.center||'yellow-dash',lanes:s.lanes||2,median:s.median||null,sprites:[],cross:false,stopline:false,sideroad:false});
    }
  });
  (route.marks||[]).forEach(m=>{for(let k=m.from;k<=m.to&&k<segs.length;k++)segs[k][m.type]=true;});
  return segs;
}

// ---------- desenhos procedurais ----------
function rr(c,x,y,w,h,r){c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath();}
function speedSign(c,cx,cy,r,val){
  c.fillStyle='#fff';c.beginPath();c.arc(cx,cy,r,0,7);c.fill();
  c.fillStyle='#d32f2f';c.beginPath();c.arc(cx,cy,r,0,7);c.arc(cx,cy,r*.78,0,7,true);c.fill();
  c.fillStyle='#111';c.textAlign='center';c.textBaseline='middle';
  c.font=`900 ${Math.max(6,r*.78)}px Arial`;c.fillText(String(val),cx,cy-r*.08);
  c.font=`700 ${Math.max(4,r*.24)}px Arial`;c.fillText('km/h',cx,cy+r*.48);
}
function textSign(c,cx,cy,w,h,lines,bg,fg){
  rr(c,cx-w/2,cy-h/2,w,h,h*.12);c.fillStyle=bg;c.fill();c.lineWidth=Math.max(1,h*.05);c.strokeStyle=fg;c.stroke();
  c.fillStyle=fg;c.textAlign='center';c.textBaseline='middle';
  const fs=Math.min(h/(lines.length+.6),w/(Math.max(...lines.map(l=>l.length))*.62));c.font=`800 ${Math.max(4,fs)}px Arial`;
  lines.forEach((l,i)=>c.fillText(l,cx,cy+(i-(lines.length-1)/2)*fs*1.05));
}
function trafficLight(c,x,y,f,state){
  const pw=34*f,ph=1250*f;c.fillStyle='#374151';c.fillRect(x-pw/2,y-ph,pw,ph);
  const bw=200*f,bh=520*f,bx=x-bw/2,by=y-ph-bh+40*f;rr(c,bx,by,bw,bh,30*f);c.fillStyle='#111827';c.fill();
  [['red','#ef4444'],['yellow','#facc15'],['green','#22c55e']].forEach(([k,col],i)=>{
    const cy=by+bh*(.2+.3*i);c.beginPath();c.arc(x,cy,62*f,0,7);c.fillStyle=state===k?col:'#1f2937';c.fill();
    if(state===k){c.globalAlpha=.35;c.beginPath();c.arc(x,cy,110*f,0,7);c.fill();c.globalAlpha=1;}
  });
}
function carRear(c,x,y,w,col,brake,hazard,t,sig){
  const h=w*.62;
  rr(c,x-w/2,y-h,w,h*.86,w*.1);c.fillStyle=col;c.fill();
  rr(c,x-w*.36,y-h*1.22,w*.72,h*.48,w*.12);c.fillStyle=col;c.fill();
  rr(c,x-w*.3,y-h*1.14,w*.6,h*.34,w*.07);c.fillStyle='#1e293b';c.fill();
  const on=brake||(hazard&&Math.floor(t*2)%2===0);
  c.fillStyle=on?'#ff3b3b':'#9b1c1c';rr(c,x-w*.46,y-h*.78,w*.18,h*.16,3);c.fill();rr(c,x+w*.28,y-h*.78,w*.18,h*.16,3);c.fill();
  if(hazard&&Math.floor(t*2)%2===0){c.fillStyle='#fbbf24';rr(c,x-w*.46,y-h*.58,w*.1,h*.08,2);c.fill();rr(c,x+w*.36,y-h*.58,w*.1,h*.08,2);c.fill();}
  if(sig&&Math.floor(t*2.5)%2===0){c.fillStyle='#fbbf24';const sx=sig<0?x-w*.5:x+w*.36;rr(c,sx,y-h*.6,w*.14,h*.12,3);c.fill();c.globalAlpha=.35;c.beginPath();c.arc(sx+w*.07,y-h*.54,w*.12,0,7);c.fill();c.globalAlpha=1;}
  c.fillStyle='#e5e7eb';c.fillRect(x-w*.14,y-h*.52,w*.28,h*.13);
  c.fillStyle='#111';c.fillRect(x-w*.44,y-h*.16,w*.16,h*.18);c.fillRect(x+w*.28,y-h*.16,w*.16,h*.18);
}
function carFront(c,x,y,w,col){
  const h=w*.62;rr(c,x-w/2,y-h,w,h*.86,w*.1);c.fillStyle=col;c.fill();
  rr(c,x-w*.36,y-h*1.22,w*.72,h*.48,w*.12);c.fill();rr(c,x-w*.3,y-h*1.14,w*.6,h*.34,w*.07);c.fillStyle='#93c5fd';c.fill();
  c.fillStyle='#fef9c3';c.beginPath();c.arc(x-w*.33,y-h*.6,w*.08,0,7);c.arc(x+w*.33,y-h*.6,w*.08,0,7);c.fill();
  c.fillStyle='#111';c.fillRect(x-w*.2,y-h*.48,w*.4,h*.12);c.fillRect(x-w*.44,y-h*.16,w*.16,h*.18);c.fillRect(x+w*.28,y-h*.16,w*.16,h*.18);
}
function truckRear(c,x,y,w,col,brake,sig,t){
  const h=w*1.15;rr(c,x-w/2,y-h,w,h*.92,w*.04);c.fillStyle=col;c.fill();
  c.strokeStyle='rgba(0,0,0,.25)';c.lineWidth=Math.max(1,w*.01);c.beginPath();c.moveTo(x,y-h);c.lineTo(x,y-h*.1);c.stroke();
  c.fillStyle=brake?'#ff3b3b':'#9b1c1c';c.fillRect(x-w*.46,y-h*.16,w*.12,w*.07);c.fillRect(x+w*.34,y-h*.16,w*.12,w*.07);
  if(sig&&Math.floor(t*2.5)%2===0){c.fillStyle='#fbbf24';c.fillRect(sig<0?x-w*.5:x+w*.38,y-h*.26,w*.12,w*.07);}
  c.fillStyle='#facc15';c.fillRect(x-w*.5,y-h*.08,w,w*.05);
  c.fillStyle='#111';[-.4,-.25,.25,.4].forEach(k=>c.fillRect(x+w*k-w*.06,y-h*.07,w*.12,h*.08));
}
function ambulance(c,x,y,w,t){
  const h=w*.95;rr(c,x-w/2,y-h,w,h*.92,w*.06);c.fillStyle='#f8fafc';c.fill();
  c.fillStyle='#dc2626';c.fillRect(x-w/2,y-h*.55,w,h*.1);c.fillRect(x-w*.06,y-h*.85,w*.12,h*.26);c.fillRect(x-w*.15,y-h*.77,w*.3,h*.1);
  const a=Math.floor(t*6)%2===0;c.fillStyle=a?'#ef4444':'#3b82f6';c.fillRect(x-w*.42,y-h*1.02,w*.24,h*.08);c.fillStyle=a?'#3b82f6':'#ef4444';c.fillRect(x+w*.18,y-h*1.02,w*.24,h*.08);
  c.font=`900 ${Math.max(4,w*.11)}px Arial`;c.textAlign='center';c.textBaseline='middle';c.fillStyle='#dc2626';c.fillText('AMBULÂNCIA',x,y-h*.3);
}
function carSide(c,x,y,w,col,dir){
  const h=w*.42;c.save();c.translate(x,y);if(dir<0)c.scale(-1,1);
  rr(c,-w/2,-h*.75,w,h*.5,h*.12);c.fillStyle=col;c.fill();
  c.beginPath();c.moveTo(-w*.28,-h*.75);c.lineTo(-w*.14,-h*1.12);c.lineTo(w*.2,-h*1.12);c.lineTo(w*.34,-h*.75);c.fill();
  c.fillStyle='#bfdbfe';c.beginPath();c.moveTo(-w*.22,-h*.78);c.lineTo(-w*.11,-h*1.04);c.lineTo(w*.02,-h*1.04);c.lineTo(w*.02,-h*.78);c.fill();
  c.beginPath();c.moveTo(w*.06,-h*.78);c.lineTo(w*.06,-h*1.04);c.lineTo(w*.18,-h*1.04);c.lineTo(w*.28,-h*.78);c.fill();
  c.fillStyle='#fef9c3';c.fillRect(w*.44,-h*.66,w*.05,h*.12);
  c.fillStyle='#111';[-.3,.3].forEach(k=>{c.beginPath();c.arc(w*k,-h*.22,h*.22,0,7);c.fill();});
  c.fillStyle='#9ca3af';[-.3,.3].forEach(k=>{c.beginPath();c.arc(w*k,-h*.22,h*.1,0,7);c.fill();});
  c.restore();
}
function burst(c,x,y,r,text,col1,col2,rot){
  c.save();c.translate(x,y);c.rotate(rot||0);c.beginPath();
  for(let i=0;i<24;i++){const a=i/24*Math.PI*2,rr2=i%2?r*.58:r*(i%4?1:.9);c.lineTo(Math.cos(a)*rr2,Math.sin(a)*rr2*.72);}
  c.closePath();c.fillStyle=col1;c.fill();c.lineWidth=6;c.strokeStyle=col2;c.stroke();
  c.fillStyle=col2;c.font=`900 ${r*.42}px Arial`;c.textAlign='center';c.textBaseline='middle';c.fillText(text,0,2);c.restore();
}
function ped(c,x,y,h,col,phase){
  const s=h/100;c.strokeStyle=col;c.lineCap='round';c.lineWidth=Math.max(1,9*s);
  c.beginPath();c.arc(x,y-88*s,9*s,0,7);c.fillStyle=col;c.fill();
  const sw=Math.sin(phase*8)*14*s;
  c.beginPath();c.moveTo(x,y-78*s);c.lineTo(x,y-40*s);c.moveTo(x,y-70*s);c.lineTo(x-sw,y-48*s);c.moveTo(x,y-70*s);c.lineTo(x+sw,y-48*s);
  c.moveTo(x,y-40*s);c.lineTo(x-sw,y);c.moveTo(x,y-40*s);c.lineTo(x+sw,y);c.stroke();
}
function bike(c,x,y,h,phase){
  const s=h/100;c.strokeStyle='#111827';c.lineWidth=Math.max(1,5*s);
  c.beginPath();c.arc(x,y-14*s,14*s,0,7);c.stroke();
  c.strokeStyle='#f97316';c.lineWidth=Math.max(1,9*s);c.beginPath();c.moveTo(x,y-30*s);c.lineTo(x,y-70*s);c.stroke();
  c.fillStyle='#fde68a';c.beginPath();c.arc(x,y-84*s,10*s,0,7);c.fill();
  c.fillStyle='#ef4444';c.beginPath();c.arc(x,y-90*s,10*s,Math.PI,0);c.fill();
}
function tree(c,x,y,f,v){
  c.fillStyle='#6b4423';c.fillRect(x-40*f,y-500*f,80*f,500*f);
  c.fillStyle=v%2?'#2f7d32':'#3a8d3c';c.beginPath();c.arc(x,y-700*f,300*f,0,7);c.fill();
  c.fillStyle='rgba(255,255,255,.08)';c.beginPath();c.arc(x-90*f,y-790*f,140*f,0,7);c.fill();
}
function building(c,x,y,f,v,side){
  const cols=['#94a3b8','#cbd5e1','#a8a29e','#fca5a5','#fcd34d','#93c5fd','#c4b5fd'];
  const bw=(900+(v%3)*300)*f,bh=(1500+(v%5)*700)*f,bx=side<0?x-bw:x;
  c.fillStyle=cols[v%cols.length];c.fillRect(bx,y-bh,bw,bh);
  c.fillStyle='rgba(15,23,42,.55)';const ww=bw/7;for(let r=1;r*ww*1.6<bh-ww;r++)for(let k=1;k<6;k+=2)c.fillRect(bx+k*ww,y-bh+r*ww*1.6,ww*.8,ww);
}
function house(c,x,y,f,v,side){
  const cols=['#fde68a','#fecaca','#bbf7d0','#bfdbfe','#e9d5ff'];
  const bw=900*f,bh=650*f,bx=side<0?x-bw:x;c.fillStyle=cols[v%cols.length];c.fillRect(bx,y-bh,bw,bh);
  c.fillStyle='#b45309';c.beginPath();c.moveTo(bx-60*f,y-bh);c.lineTo(bx+bw/2,y-bh-380*f);c.lineTo(bx+bw+60*f,y-bh);c.fill();
  c.fillStyle='#475569';c.fillRect(bx+bw*.15,y-bh*.6,bw*.22,bh*.25);c.fillRect(bx+bw*.6,y-bh*.6,bw*.22,bh*.25);c.fillStyle='#7c2d12';c.fillRect(bx+bw*.42,y-bh*.5,bw*.16,bh*.5);
}
function cone(c,x,y,f){c.fillStyle='#f97316';c.beginPath();c.moveTo(x-90*f,y);c.lineTo(x-25*f,y-330*f);c.lineTo(x+25*f,y-330*f);c.lineTo(x+90*f,y);c.fill();c.fillStyle='#fff';c.fillRect(x-58*f,y-200*f,116*f,50*f);c.fillStyle='#111';c.fillRect(x-110*f,y-20*f,220*f,20*f);}
function cavalete(c,x,y,f){
  const w=900*f,h=230*f,ty=y-520*f;c.fillStyle='#e5e7eb';c.fillRect(x-w*.42,ty,30*f,520*f);c.fillRect(x+w*.42-30*f,ty,30*f,520*f);
  c.save();c.beginPath();c.rect(x-w/2,ty,w,h);c.clip();c.fillStyle='#fff';c.fillRect(x-w/2,ty,w,h);c.fillStyle='#f97316';
  for(let k=-w;k<w*1.2;k+=h*.9){c.beginPath();c.moveTo(x-w/2+k,ty+h);c.lineTo(x-w/2+k+h*.45,ty+h);c.lineTo(x-w/2+k+h*1.45,ty);c.lineTo(x-w/2+k+h,ty);c.fill();}
  c.restore();
}
function lamp(c,x,y,f,side){c.fillStyle='#64748b';c.fillRect(x-18*f,y-1900*f,36*f,1900*f);c.fillRect(side<0?x:x-380*f,y-1900*f,380*f,28*f);c.fillStyle='#fef3c7';c.beginPath();c.arc(side<0?x+360*f:x-360*f,y-1860*f,40*f,0,7);c.fill();}
function radar(c,x,y,f){c.fillStyle='#475569';c.fillRect(x-25*f,y-1500*f,50*f,1500*f);rr(c,x-160*f,y-1750*f,320*f,260*f,30*f);c.fillStyle='#e5e7eb';c.fill();c.fillStyle='#111827';c.beginPath();c.arc(x,y-1620*f,70*f,0,7);c.fill();c.fillStyle='#ef4444';c.beginPath();c.arc(x+100*f,y-1700*f,18*f,0,7);c.fill();}
function station(c,x,y,f){const w=2600*f,h=900*f;c.fillStyle='#e2e8f0';c.fillRect(x,y-h,w,h);c.fillStyle='#16a34a';c.fillRect(x,y-h-160*f,w,160*f);c.fillStyle='#fff';c.font=`900 ${Math.max(4,120*f)}px Arial`;c.textAlign='center';c.textBaseline='middle';c.fillText('POSTO DE PESAGEM',x+w/2,y-h-80*f);c.fillStyle='#64748b';c.fillRect(x+w*.1,y-h*.6,w*.3,h*.35);}

// ---------- o simulador ----------
function createSim(canvas,route,opts){
  opts=opts||{};
  const c=canvas.getContext('2d');
  const segs=buildRoad(route);
  const S={pos:0,speed:0,cruise:0,target:0,x:.5,tx:.5,t:0,sky:0,lights:{},fog:0,fogT:0,head:false,truck:!!route.truck,
    queue:[],speaking:false,stop:null,card:null,cardT:0,sub:'',limit:null,ended:false,brake:false,overtake:null,peds:{},veh:[],paused:true,ix:0,mode:'ok',okText:'',okT:0,rp:null,shake:0,flash:0,sig:0,sigT:0,lanePend:null};
  S.limit=route.limit0||null;
  const items=route.items.slice().sort((a,b)=>a.at-b.at);
  // sprites estáticos
  items.forEach(it=>{
    const seg=segs[Math.min(segs.length-1,it.at)];if(!seg)return;
    if(it.sign||it.speedSign||it.text)seg.sprites.push({kind:'sign',it,off:it.off!=null?it.off:(it.side||1)*1.18});
    if(it.light)seg.sprites.push({kind:'light',id:it.light,off:it.off!=null?it.off:1.12});
    if(it.ped)S.peds[it.ped]={seg:it.at,x:it.from!=null?it.from:1.3,to:it.to!=null?it.to:-1.3,dur:it.dur||5,start:null,col:it.col||'#0f172a'};
    if(it.obj)seg.sprites.push({kind:it.obj,off:it.off||0,v:it.at});
  });
  (route.decor||[]).forEach(d=>{for(let k=d.from;k<=d.to&&k<segs.length;k+=d.every){(d.sides||[1,-1]).forEach(sd=>segs[k].sprites.push({kind:d.kind,off:sd*(d.off||1.6)+sd*((k*37)%5)*.08,v:k,side:sd}));}});
  (route.vehicles||[]).forEach(v=>S.veh.push(Object.assign({z:v.seg*SEG,x:.5,kmh:40,type:'car',col:'#ef4444'},v)));
  (route.lights||[]).forEach(l=>S.lights[l.id]=l.state);

  const imgCache={};
  function img(code,repl){const k=code+(repl?JSON.stringify(repl):'');if(imgCache[k])return imgCache[k];if(!opts.signImage)return null;imgCache[k]=opts.signImage(code,repl);return imgCache[k];}

  function say(text){S.queue.push(text);pump();}
  function pump(){
    if(S.speaking||!S.queue.length)return;
    const t=S.queue.shift();S.speaking=true;S.sub=t;S.speakEnd=S.t+0.4+t.length*0.065;
    const tok=S.tok=(S.tok||0)+1;
    const done=()=>{if(tok!==S.tok)return;S.speaking=false;pump();};
    if(opts.speak)opts.speak(t,done);else setTimeout(done,Math.max(1400,t.length*55));
  }
  function fire(it){
    if(it.say)say(it.say);
    if(it.speed!=null){S.cruise=it.speed;}
    if(it.lane!=null)changeLane(it.lane);
    if(it.card)S.card=it.card,S.cardT=it.cardFor||7;
    if(it.limit!=null)S.limit=it.limit;
    if(it.fog!=null)S.fogT=it.fog?1:0;
    if(it.head!=null)S.head=it.head;
    if(it.setLight)S.lights[it.setLight.id]=it.setLight.state;
    if(it.stop!=null)S.stop={seg:it.stop,hold:it.hold||2,light:it.waitLight||null,go:it.go||null,ped:it.walk||null,held:0,arrived:false};
    if(it.overtake)S.overtake={id:it.overtake,phase:0};
    if(it.spawn)S.veh.push(Object.assign({z:S.pos+(it.spawn.dz||0),x:.5,kmh:60,type:'car'},it.spawn));
    if(it.walk&&it.stop==null)startWalk(it.walk);
    if(it.ok){S.okText=it.ok;S.okT=4.5;}
    if(it.replay)startReplay(it.replay);
    if(it.end){S.endAt=it.at;}
  }
  // ---------- replay: "e se fosse errado?" ----------
  function startReplay(r){
    S.saved={pos:S.pos,cruise:S.cruise,limit:S.limit,tx:S.tx,x:S.x,lights:Object.assign({},S.lights),veh:S.veh.map(v=>v.z),fog:S.fogT,card:S.card,cardT:S.cardT};
    S.sig=0;S.lanePend=null;S.mode='wrong';S.rp=Object.assign({phase:'drive',p:0,hold:0},r);S.stop=null;S.overtake=null;S.okT=0;
    S.pos=r.from*SEG-PLAYER_Z;S.speed=r.speed||50;S.cruise=r.speed||50;S.card=null;
    if(r.lane!=null){S.tx=r.lane;S.x=r.startLane!=null?r.startLane:.5;}
    if(r.light)S.lights[r.light]='red';
    const a={replay:true,z:r.at*SEG,kmh:0,x:0};
    if(r.kind==='red'||r.kind==='pare')Object.assign(a,{type:'side',x:-2.6,col:'#f59e0b',dir:1});
    if(r.kind==='overtake')Object.assign(a,{type:'oncoming',x:-.5,col:'#a855f7',z:(r.at+70)*SEG});
    if(r.kind==='ped')Object.assign(a,{type:'ped',x:1.4,col:'#7c3aed'});
    if(r.kind==='rear')Object.assign(a,{type:'car',x:.5,col:'#10b981',hazard:true});
    if(r.kind!=='radar')S.veh.push(a);S.rp.actor=a;
    S.queue=[];say(r.intro||'E se fosse do jeito errado? Veja o que pode acontecer.');
  }
  function endReplay(){
    if(opts.endAfterReplay){S.queue=[];S.ended=true;opts.onEnd&&opts.onEnd();return;}
    const v=S.saved;S.veh=S.veh.filter(x=>!x.replay);S.veh.forEach((x,i)=>{if(v.veh[i]!=null)x.z=v.veh[i];});
    Object.assign(S,{sig:0,lanePend:null,pos:v.pos,cruise:v.cruise,limit:v.limit,tx:v.tx,x:v.x,lights:v.lights,fogT:v.fog,card:null,mode:'ok',rp:null,shake:0,flash:0,speed:v.cruise*.6});
    say('Agora, de volta ao jeito certo. Vamos continuar.');
  }
  function updateReplay(dt,carZ){
    const r=S.rp,a=r.actor;
    if(r.phase==='drive'){
      const startZ=(r.at-45)*SEG, hitZ=r.at*SEG-({ped:1500,rear:1300,overtake:1300,radar:1300}[r.kind]||350);
      r.p=Math.max(0,Math.min(1,(carZ-startZ)/(hitZ-startZ)));
      if(r.kind==='red'||r.kind==='pare')a.x=-2.6+2.5*r.p;
      if(r.kind==='ped')a.x=1.4-.95*r.p;
      if(r.kind==='overtake')a.z=r.at*SEG+70*SEG*(1-r.p);
      if(r.kind==='rear')a.z=r.at*SEG+(1-r.p)*8*SEG;
      // velocidade: chega na batida quando a introdução termina
      let tgt=r.speed||50;
      if(S.speaking||S.queue.length){const rem=Math.max(.6,S.speakEnd-S.t),dist=hitZ-carZ;tgt=Math.min(tgt,Math.max(12,dist/rem/K));}
      S.speed+=Math.max(-30*dt,Math.min(22*dt,tgt-S.speed));
      if(r.kind==='radar'&&carZ>=r.at*SEG-350&&!r.flashed){r.flashed=true;S.flash=1;}
      if(carZ>=hitZ){
        r.phase='hit';r.hold=0;S.brake=true;
        if(r.kind==='ped'){S.speed=0;S.shake=.35;}
        else if(r.kind==='radar'){r.phase='hit';}
        else{S.speed=0;S.shake=1;S.flash=.6;}
        S.queue=[];if(r.card){S.card=r.card;S.cardT=99;}
        say(r.say);
      }
    }else{
      if(r.kind==='radar')S.speed=Math.max(0,S.speed-25*dt);
      r.hold+=dt;
      if(r.hold>3&&!S.speaking&&!S.queue.length)endReplay();
    }
    S.shake=Math.max(0,S.shake-dt*.9);S.flash=Math.max(0,S.flash-dt*1.6);
    S.x+=(S.tx-S.x)*Math.min(1,dt*1.6);
    S.pos+=S.speed*K*dt;
    S.veh.forEach(v=>{if(!v.replay)v.z+=v.kmh*K*dt;});
    if(S.cardT>0){S.cardT-=dt;}
  }
  // mudança de faixa: liga a seta, espera 1,5 s e só depois muda
  function changeLane(target){
    if(Math.abs(target-S.tx)<.02&&S.lanePend==null)return;
    S.lanePend=target;S.sig=target<S.x?-1:1;S.sigT=0;
  }
  function updateLane(dt){
    if(S.lanePend!=null){S.sigT+=dt;if(S.sigT>=1.5){S.tx=S.lanePend;S.lanePend=null;S.sigT=0;}}
    else if(S.sig){S.sigT+=dt;if(Math.abs(S.x-S.tx)<.004&&S.sigT>.6){S.x=S.tx;S.sig=0;}}
  }
  function startWalk(id){const p=S.peds[id];if(p&&p.start==null)p.start=S.t;}

  function update(dt){
    if(S.ended)return;
    S.t+=dt;
    if(S.okT>0)S.okT-=dt;
    // proteção: se a voz do aparelho não avisar que terminou, segue sozinho
    if(S.speaking&&S.t-S.speakEnd>6){S.tok++;S.speaking=false;pump();}
    if(S.speed<.5&&!S.speaking&&!S.queue.length){S.idle=(S.idle||0)+dt;}else S.idle=0;
    if(S.idle>9){S.idle=0;if(S.mode==='wrong'&&S.rp&&S.rp.phase==='hit')endReplay();else if(S.stop){S.stop=null;}else if(S.cruise<20&&S.endAt==null)S.cruise=30;}
    if(S.mode==='wrong'){updateReplay(dt,S.pos+PLAYER_Z);return;}
    const carZ=S.pos+PLAYER_Z, carSeg=Math.floor(carZ/SEG);
    while(S.ix<items.length&&items[S.ix].at<=carSeg){fire(items[S.ix]);S.ix++;}
    // placas de velocidade: o limite vale a partir da placa
    items.forEach(it=>{if(it.speedSign&&it.at<=carSeg&&!it._passed){it._passed=true;S.limit=it.speedSign;}});
    // alvo de velocidade (nunca acima do limite)
    let tgt=S.cruise;if(S.limit)tgt=Math.min(tgt,S.limit);
    for(const it of items){if(!it.speedSign||it._passed)continue;const dseg=it.at-carSeg;if(dseg>400)break;
      if(S.limit&&it.speedSign<S.limit)tgt=Math.min(tgt,it.speedSign+Math.max(0,dseg-25)*.12);}
    if(S.stop){
      const d=S.stop.seg*SEG-STOPGAP-carZ;
      if(!S.stop.arrived){
        const maxv=Math.sqrt(Math.max(0,2*9000*Math.max(0,d-40)))/K;tgt=Math.min(tgt,maxv);
        if(d<=60&&S.speed<3){S.stop.arrived=true;S.speed=0;if(S.stop.ped)startWalk(S.stop.ped);}
      }else{
        tgt=0;S.stop.held+=dt;
        const pedBusy=S.stop.ped&&S.peds[S.stop.ped]&&(S.peds[S.stop.ped].start==null||S.t-S.peds[S.stop.ped].start<S.peds[S.stop.ped].dur);
        const ready=S.stop.held>=S.stop.hold&&!S.speaking&&!S.queue.length&&!pedBusy;
        if(ready&&S.stop.light&&S.lights[S.stop.light]!=='green'){S.lights[S.stop.light]='green';S.stop.held=S.stop.hold-1.2;if(S.stop.go)say(S.stop.go);S.stop.go=null;}
        else if(ready&&!S.stop.light){if(S.stop.go){say(S.stop.go);S.stop.go=null;S.stop.held=S.stop.hold-0.6;}else S.stop=null;}
        else if(ready&&S.stop.light&&S.lights[S.stop.light]==='green'&&S.stop.held>=S.stop.hold){S.stop=null;}
      }
    }
    // ritmo: o carro não passa à frente da explicação do instrutor
    const passing=S.overtake||S.x<0||S.tx<0||S.lanePend!=null;
    if(!passing&&(S.speaking||S.queue.length)){
      let nx=null;for(let j=S.ix;j<items.length&&j<S.ix+12;j++)if(items[j].say||items[j].stop!=null||items[j].end||items[j].replay){nx=items[j];break;}
      if(S.queue.length)tgt=Math.min(tgt,10);
      else if(nx){const rem=Math.max(.6,S.speakEnd-S.t),dist=nx.at*SEG-carZ;tgt=Math.min(tgt,Math.max(10,dist/rem/K));}
    }
    if(S.endAt!=null&&carSeg>=S.endAt-14){tgt=0;if(S.speed<1&&!S.speaking&&!S.queue.length){S.ended=true;opts.onEnd&&opts.onEnd();}}
    // ultrapassagem
    if(S.overtake){const v=S.veh.find(x=>x.id===S.overtake.id);if(v){const gap=v.z-carZ;
      if(S.overtake.phase===0&&gap<5200){changeLane(-.5);S.overtake.phase=1;}
      if(S.overtake.phase===1&&gap<-2400){changeLane(.5);S.overtake=null;}}}
    // durante a ultrapassagem: mantém a velocidade até voltar para a própria faixa
    if(S.overtake&&S.overtake.phase===1)tgt=Math.max(tgt,Math.min(S.limit||S.cruise,S.cruise));
        const acc=tgt>S.speed?22:(S.stop?40:30);
    S.brake=tgt<S.speed-2;
    S.speed+=Math.max(-acc*dt,Math.min(acc*dt,tgt-S.speed));
    if(S.speed<0)S.speed=0;
    updateLane(dt);
    S.x+=(S.tx-S.x)*Math.min(1,dt*1.2);
    const move=S.speed*K*dt;S.pos=Math.min(S.pos+move,(segs.length-DRAW/4)*SEG);
    const seg=segs[Math.floor((S.pos+PLAYER_Z)/SEG)%segs.length];S.sky+=seg.curve*S.speed*dt*.0009;
    S.veh.forEach(v=>v.z+=v.kmh*K*dt);
    S.fog+=(S.fogT-S.fog)*Math.min(1,dt*.8);
    if(S.cardT>0){S.cardT-=dt;if(S.cardT<=0)S.card=null;}
  }

  function project(p,camX,camZ){const cz=p.z-camZ;p.s.cz=cz;p.s.scale=DEPTH/cz;p.s.x=Math.round(W/2+p.s.scale*(p.cx-camX)*W/2);p.s.y=Math.round(H/2-p.s.scale*(0-CAM_H)*H/2);p.s.w=Math.round(p.s.scale*RW*W/2);}
  function quad(x1,y1,w1,x2,y2,w2,col){c.fillStyle=col;c.beginPath();c.moveTo(x1-w1,y1);c.lineTo(x2-w2,y2);c.lineTo(x2+w2,y2);c.lineTo(x1+w1,y1);c.closePath();c.fill();}
  function band(s,a,b,col,f0=0,f1=1){ // faixa longitudinal entre frações a..b da meia-largura
    const lerp=(u,v,t)=>u+(v-u)*t;const x1=lerp(s.p1.s.x,s.p2.s.x,f0),y1=lerp(s.p1.s.y,s.p2.s.y,f0),w1=lerp(s.p1.s.w,s.p2.s.w,f0);
    const x2=lerp(s.p1.s.x,s.p2.s.x,f1),y2=lerp(s.p1.s.y,s.p2.s.y,f1),w2=lerp(s.p1.s.w,s.p2.s.w,f1);
    c.fillStyle=col;c.beginPath();c.moveTo(x1+w1*a,y1);c.lineTo(x2+w2*a,y2);c.lineTo(x2+w2*b,y2);c.lineTo(x1+w1*b,y1);c.closePath();c.fill();
  }
  function line(s,center,col,dash,lw=.014){if(dash&&Math.floor(s.index/3)%2)return;band(s,center-lw,center+lw,col);}

  function render(){
    c.save();if(S.shake>0)c.translate((Math.random()-.5)*26*S.shake,(Math.random()-.5)*18*S.shake);
    const base=segs[Math.floor(S.pos/SEG)%segs.length],th=THEMES[base.theme];
    // céu
    const g=c.createLinearGradient(0,0,0,H/2);g.addColorStop(0,th.sky[0]);g.addColorStop(1,th.sky[1]);c.fillStyle=g;c.fillRect(0,0,W,H);
    // horizonte (morros ou prédios) com paralaxe nas curvas
    c.fillStyle=th.far;const off=((S.sky*400)%W+W)%W;
    for(let k=-1;k<3;k++){const ox=k*W-off;c.beginPath();c.moveTo(ox,H/2);
      for(let x=0;x<=W;x+=40){const hh=base.theme==='rural'||base.theme==='bairro'?18+14*Math.sin(x*.012)+10*Math.sin(x*.031):(((x/40)*7919)%5)*14+10;c.lineTo(ox+x,H/2-hh);}c.lineTo(ox+W,H/2);c.fill();}
    const basePct=(S.pos%SEG)/SEG;let x=0,dx=-(base.curve*basePct);let maxy=H;
    const camX=S.x*RW, camZ=S.pos;
    const drawn=[];
    for(let n=0;n<DRAW;n++){
      const s=segs[(base.index+n)];if(!s)break;
      s.p1.cx=x;s.p2.cx=x+dx;project(s.p1,camX,camZ);project(s.p2,camX,camZ);x+=dx;dx+=s.curve;
      s.clip=maxy;drawn.push(s);
      if(s.p1.s.cz<=DEPTH||s.p2.s.y>=s.p1.s.y||s.p2.s.y>=maxy)continue;
      const t=THEMES[s.theme],alt=Math.floor(s.index/3)%2;
      const p1=s.p1.s,p2=s.p2.s;
      // laterais
      c.fillStyle=t.side[alt];c.fillRect(0,p2.y,W,p1.y-p2.y);
      if(s.sideroad){c.fillStyle=t.road[0];c.fillRect(0,p2.y,W,p1.y-p2.y);}
      // calçada / meio-fio
      if(t.curb){quad(p1.x,p1.y,p1.w*1.22,p2.x,p2.y,p2.w*1.22,'#9aa3b2');quad(p1.x,p1.y,p1.w*1.05,p2.x,p2.y,p2.w*1.05,t.curb[alt]);}
      // pista
      quad(p1.x,p1.y,p1.w,p2.x,p2.y,p2.w,t.road[alt]);
      // canteiro central
      if(s.median==='grass')band(s,-.07,.07,'#4f9a45');
      if(s.median==='wall'){band(s,-.05,.05,'#cbd5e1');band(s,-.05,-.03,'#94a3b8');}
      // bordas
      if(!t.curb){line(s,-.95,WHT,false,.012);line(s,.95,WHT,false,.012);}
      // marcas centrais
      if(!s.cross){
        const ct=s.center;
        if(ct==='yellow-dash')line(s,0,YEL,true);
        else if(ct==='yellow-solid')line(s,0,YEL,false);
        else if(ct==='yellow-double'){line(s,-.03,YEL,false,.011);line(s,.03,YEL,false,.011);}
        else if(ct==='solid-ours'){line(s,.025,YEL,false,.011);line(s,-.025,YEL,true,.011);}
        if(s.lanes===4){line(s,-.5,WHT,true,.012);line(s,.5,WHT,true,.012);}
      }else{
        for(let k=-.9;k<.95;k+=.18)band(s,k,k+.09,WHT);
      }
      if(s.stopline)band(s,.04,.98,WHT);
      maxy=p2.y;
    }
    // sprites e veículos (de longe para perto)
    const carZ=S.pos+PLAYER_Z;
    for(let n=drawn.length-1;n>=0;n--){
      const s=drawn[n];if(s.p1.s.cz<=DEPTH)continue;
      const p=s.p1.s,f=p.scale*W/2;
      const vx=(off)=>p.x+p.scale*off*RW*W/2;
      s.sprites.forEach(sp=>{
        const X=vx(sp.off),Y=p.y;
        if(Y>s.clip+2&&sp.kind!=='bridge')return;
        c.save();
        if(sp.kind==='sign'){const it=sp.it,ps=34*f,ph=1450*f;c.fillStyle='#6b7280';c.fillRect(X-ps/2,Y-ph,ps,ph);
          const sz=(it.size||620)*f;
          if(it.speedSign)speedSign(c,X,Y-ph-sz*.35,sz*.55,it.speedSign);
          else if(it.text)textSign(c,X,Y-ph-sz*.2,sz*1.9,sz*.85,it.text,it.bg||'#15803d',it.fg||'#fff');
          else{const im=img(it.sign,it.repl);if(im&&im.width){const ar=im.width/im.height;c.drawImage(im,X-sz*ar/2,Y-ph-sz*.82,sz*ar,sz);}}
        }
        else if(sp.kind==='light')trafficLight(c,X,Y,f,S.lights[sp.id]);
        else if(sp.kind==='tree')tree(c,X,Y,f,sp.v);
        else if(sp.kind==='building')building(c,X,Y,f,sp.v,sp.side);
        else if(sp.kind==='house')house(c,X,Y,f,sp.v,sp.side);
        else if(sp.kind==='lamp')lamp(c,X,Y,f,sp.side);
        else if(sp.kind==='cone')cone(c,X,Y,f);
        else if(sp.kind==='cavalete')cavalete(c,X,Y,f);
        else if(sp.kind==='radar')radar(c,X,Y,f);
        else if(sp.kind==='station')station(c,X,Y,f);
        else if(sp.kind==='parked')carRear(c,X,Y,650*f,['#64748b','#dc2626','#f8fafc','#0ea5e9'][sp.v%4],false,false,0);
        else if(sp.kind==='bridge'){const bh=260*f,by=Y-4400*f*.45;c.fillStyle='#94a3b8';c.fillRect(0,by-bh,W,bh);c.fillStyle='#64748b';c.fillRect(0,by,W,bh*.18);
          c.fillStyle='#94a3b8';c.fillRect(vx(-1.35)-120*f,by,240*f,Y-by);c.fillRect(vx(1.35)-120*f,by,240*f,Y-by);}
        c.restore();
      });
      // pedestres
      Object.values(S.peds).forEach(pd=>{if(pd.seg!==s.index)return;let px=pd.x;
        if(pd.start!=null){const k=Math.min(1,(S.t-pd.start)/pd.dur);px=pd.x+(pd.to-pd.x)*k;}
        ped(c,vx(px),p.y,800*f,pd.col,pd.start!=null?S.t:0);});
      // veículos
      S.veh.forEach(v=>{const vs=Math.floor(v.z/SEG);if(vs!==s.index)return;if(!v.replay&&v.z<S.pos+PLAYER_Z*0.4)return;
        const X=vx(v.x);
        if(v.type==='side')carSide(c,X,p.y,1500*f,v.col,v.dir||1);
        else if(v.type==='ped'){ped(c,X,p.y,800*f,v.col,S.rp&&S.rp.phase==='drive'?S.t:0);if(S.rp&&S.rp.phase==='hit'){c.fillStyle='#ef4444';c.font=`900 ${Math.max(8,300*f)}px Arial`;c.textAlign='center';c.fillText('!',X,p.y-1000*f);}}
        else if(v.type==='truck')truckRear(c,X,p.y,1000*f,v.col||'#e5e7eb',false);
        else if(v.type==='oncoming')carFront(c,X,p.y,700*f,v.col||'#f59e0b');
        else if(v.type==='bike')bike(c,X,p.y,700*f,S.t);
        else if(v.type==='ambulance')ambulance(c,X,p.y,850*f,S.t);
        else carRear(c,X,p.y,700*f,v.col||'#ef4444',false,v.hazard,S.t);});
    }
    // neblina
    if(S.fog>.01){const fg=c.createLinearGradient(0,H*.3,0,H);fg.addColorStop(0,`rgba(226,232,240,${.95*S.fog})`);fg.addColorStop(.45,`rgba(226,232,240,${.75*S.fog})`);fg.addColorStop(1,`rgba(226,232,240,${.25*S.fog})`);c.fillStyle=fg;c.fillRect(0,0,W,H);}
    // carro do aluno
    const bob=S.speed>1?Math.sin(S.t*18)*1.2:0;
    if(S.truck)truckRear(c,W/2,H-10+bob,210,'#2563eb',S.brake,S.sig,S.t);
    else{carRear(c,W/2,H-14+bob,260,'#2563eb',S.brake,false,S.t,S.sig);c.fillStyle='#111';c.font='800 13px Arial';c.textAlign='center';c.textBaseline='middle';c.fillText('AIT 2026',W/2,H-14+bob-260*.62*.455);}
    // efeitos da batida
    if(S.mode==='wrong'&&S.rp&&S.rp.phase==='hit'){
      const r=S.rp,k=Math.min(1,r.hold*3),wob=Math.sin(S.t*9)*.06;
      if(r.kind==='ped')burst(c,W*.3,H*.34,95*k+1,'QUASE!','#fde047','#b91c1c',wob);
      else if(r.kind==='radar')burst(c,W/2,H*.48,120*k+1,'MULTA!','#fde047','#b91c1c',wob);
      else{
        for(let i=0;i<6;i++){const a=(S.t*.6+i*1.7)%3;c.globalAlpha=Math.max(0,.55-a*.18);c.fillStyle='#6b7280';c.beginPath();c.arc(W/2+Math.sin(i*2.3)*90,H*.62-a*90,30+a*25,0,7);c.fill();}c.globalAlpha=1;
        burst(c,W/2+(r.kind==='rear'||r.kind==='overtake'?120:0),r.kind==='rear'||r.kind==='overtake'?H*.36:H*.55,(r.kind==='rear'||r.kind==='overtake'?115:150)*k+1,'BUM!','#fde047','#dc2626',wob);
      }
    }
    if(S.flash>0){c.fillStyle=`rgba(255,255,255,${S.flash})`;c.fillRect(-20,-20,W+40,H+40);}
    c.restore();
    if(opts.clean)return;
    if(S.mode==='wrong'){
      c.lineWidth=12;c.strokeStyle='rgba(220,38,38,.85)';c.strokeRect(6,6,W-12,H-12);
      const lb='❌ E SE FOSSE ERRADO?';c.font='900 20px Arial';const lw=c.measureText(lb).width+28;
      rr(c,W-lw-18,H-56,lw,40,12);c.fillStyle='#dc2626';c.fill();c.fillStyle='#fff';c.textAlign='left';c.textBaseline='middle';c.fillText(lb,W-lw-4,H-36);
    }else if(S.okT>0){
      const lb='✅ '+S.okText;c.font='900 20px Arial';const lw=c.measureText(lb).width+28;c.globalAlpha=Math.min(1,S.okT*2);
      rr(c,W-lw-18,H-56,lw,40,12);c.fillStyle='#16a34a';c.fill();c.fillStyle='#fff';c.textAlign='left';c.textBaseline='middle';c.fillText(lb,W-lw-4,H-36);c.globalAlpha=1;
    }
    hud();
  }
  function wrap(text,maxw){const words=text.split(' '),lines=[];let l='';words.forEach(w=>{const tt=l?l+' '+w:w;if(c.measureText(tt).width>maxw&&l){lines.push(l);l=w;}else l=tt;});if(l)lines.push(l);return lines;}
  function hud(){
    // velocímetro
    rr(c,14,H-74,128,60,14);c.fillStyle='rgba(15,23,42,.82)';c.fill();
    c.fillStyle='#fff';c.font='900 34px Arial';c.textAlign='left';c.textBaseline='middle';c.fillText(String(Math.round(S.speed)),26,H-46);
    const nw=c.measureText(String(Math.round(S.speed))).width;c.font='700 13px Arial';c.fillStyle='#93c5fd';c.fillText('km/h',30+nw,H-40);
    if(S.head){c.fillStyle='#4ade80';c.font='700 11px Arial';c.fillText('● farol baixo',26,H-22);}
    if(S.sig){const on=Math.floor(S.t*2.5)%2===0;rr(c,S.limit?222:152,H-74,60,60,14);c.fillStyle='rgba(15,23,42,.82)';c.fill();
      c.fillStyle=on?'#4ade80':'#14532d';const ax=(S.limit?252:182),ay=H-44;c.beginPath();
      if(S.sig<0){c.moveTo(ax-18,ay);c.lineTo(ax+2,ay-16);c.lineTo(ax+2,ay-7);c.lineTo(ax+18,ay-7);c.lineTo(ax+18,ay+7);c.lineTo(ax+2,ay+7);c.lineTo(ax+2,ay+16);}
      else{c.moveTo(ax+18,ay);c.lineTo(ax-2,ay-16);c.lineTo(ax-2,ay-7);c.lineTo(ax-18,ay-7);c.lineTo(ax-18,ay+7);c.lineTo(ax-2,ay+7);c.lineTo(ax-2,ay+16);}c.closePath();c.fill();
      c.font='700 10px Arial';c.textAlign='center';c.fillStyle='#cbd5e1';c.fillText('seta',ax,H-20);}
    if(S.limit){rr(c,152,H-74,60,60,14);c.fillStyle='rgba(15,23,42,.82)';c.fill();speedSign(c,182,H-44,24,S.limit);}
    // legenda com o instrutor
    if(S.sub){
      c.font='600 19px Arial';const lines=wrap(S.sub,W-190);const bh=Math.max(78,lines.length*25+22);
      rr(c,12,12,W-24,bh,16);c.fillStyle='rgba(15,23,42,.84)';c.fill();
      if(opts.avatar&&opts.avatar.width){c.save();c.beginPath();c.arc(56,12+bh/2,34,0,7);c.clip();c.drawImage(opts.avatar,22,12+bh/2-34,68,68);c.restore();
        c.strokeStyle=S.speaking?'#38bdf8':'#475569';c.lineWidth=3;c.beginPath();c.arc(56,12+bh/2,35,0,7);c.stroke();}
      c.fillStyle='#fff';c.textAlign='left';c.textBaseline='top';lines.forEach((l,i)=>c.fillText(l,104,12+(bh-lines.length*25)/2+i*25+2));
    }
    // cartão da placa
    if(S.card){
      const cw=250,chh=290,cx=W-cw-14,cy=S.sub?112:14;rr(c,cx,cy,cw,chh,16);c.fillStyle='rgba(248,250,252,.96)';c.fill();
      const cd=S.card;let imH=150;
      if(cd.speed)speedSign(c,cx+cw/2,cy+20+imH/2,imH/2-4,cd.speed);
      else if(cd.sign){const im=img(cd.sign,cd.repl);if(im&&im.width){const ar=im.width/im.height,hh=Math.min(imH,(cw-40)/ar);c.drawImage(im,cx+cw/2-hh*ar/2,cy+20+(imH-hh)/2,hh*ar,hh);}}
      else if(cd.icon){c.font='96px Arial';c.textAlign='center';c.textBaseline='middle';c.fillStyle='#111';c.fillText(cd.icon,cx+cw/2,cy+20+imH/2);}
      c.fillStyle='#0f172a';c.textAlign='center';c.textBaseline='top';c.font='800 17px Arial';
      const tl=wrap(cd.title,cw-24);tl.forEach((l,i)=>c.fillText(l,cx+cw/2,cy+imH+30+i*21));
      if(cd.sub){c.font='600 14px Arial';c.fillStyle='#475569';wrap(cd.sub,cw-24).slice(0,3).forEach((l,i)=>c.fillText(l,cx+cw/2,cy+imH+30+tl.length*21+4+i*18));}
    }
  }
  // pular direto para um trecho (galeria): aplica o estado sem falar
  function jump(seg){
    S.pos=Math.max(0,seg*SEG-PLAYER_Z);
    while(S.ix<items.length&&items[S.ix].at<seg){const it=items[S.ix++];
      if(it.speed!=null)S.cruise=it.speed;if(it.speedSign){it._passed=true;S.limit=it.speedSign;}
      if(it.head!=null)S.head=it.head;if(it.fog!=null){S.fogT=S.fog=it.fog?1:0;}
      if(it.lane!=null){S.tx=S.x=it.lane;}if(it.setLight)S.lights[it.setLight.id]=it.setLight.state;}
    S.speed=Math.min(S.cruise,S.limit||99)*.7;
  }
  // pausa: a fala atual volta para a fila e é repetida ao continuar
  function interrupt(){if(S.speaking){S.queue.unshift(S.sub);S.speaking=false;S.tok++;}}
  return {update,render,state:S,segs,say,interrupt,resume:pump,jump};
}
root.AITSim={createSim,W,H};

// ============ PARTE DO APP (só no navegador) ============
if(typeof document==='undefined')return;
const SIM={sim:null,raf:0,last:0,playing:false,id:null,muted:false,imgs:{}};
function signImage(code,repl){
  const sg=(window.SIGNS||[]).find(x=>x.code===code);if(!sg)return null;
  let src=sg.svg.replace('<svg ','<svg width="400" height="400" ');(repl||[]).forEach(([a,b])=>src=src.split(a).join(b));
  const im=new Image();im.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(src);return im;
}
let avatar=null;function getAvatar(){if(!avatar){avatar=new Image();avatar.src='/rodinha-avatar.jpg';}return avatar;}
function speak(text,done){
  let finished=false;const t0=Date.now(),minMs=Math.max(1800,text.length*58);
  const fin=()=>{if(finished)return;finished=true;clearTimeout(tm);const el=Date.now()-t0;
    if(el<minMs*.45&&!SIM.muted){SIM.silent=(SIM.silent||0)+1;if(SIM.silent>=2)simNoSound();}else SIM.silent=0;
    setTimeout(done,Math.max(0,minMs*.75-el));};
  const tm=setTimeout(fin,(text.length*0.09+3)*1000);
  if(SIM.muted||!('speechSynthesis' in window)){clearTimeout(tm);setTimeout(fin,Math.max(1800,text.length*62));return;}
  try{
    const u=new SpeechSynthesisUtterance(text);u.lang='pt-BR';u.rate=1;u.pitch=1;
    const v=window.bestVoice?bestVoice():null;if(v)u.voice=v;
    u.onend=fin;u.onerror=fin;speechSynthesis.cancel();speechSynthesis.speak(u);
  }catch(e){setTimeout(fin,text.length*62);}
}
function loop(ts){
  if(!SIM.playing)return;
  const dt=Math.min(.05,(ts-(SIM.last||ts))/1000);SIM.last=ts;
  SIM.sim.update(dt);SIM.sim.render();
  SIM.raf=requestAnimationFrame(loop);
}
function setBtn(){const b=document.getElementById('simPlay');if(b)b.textContent=SIM.playing?'⏸ Pausar':'▶ Continuar';
  const m=document.getElementById('simMute');if(m)m.textContent=SIM.muted?'🔇 Voz desligada':'🔊 Voz ligada';}
window.simToggle=function(){
  if(!SIM.sim)return;
  if(SIM.playing){SIM.playing=false;cancelAnimationFrame(SIM.raf);SIM.sim.interrupt();try{speechSynthesis.cancel();}catch(e){}}
  else{SIM.playing=true;SIM.last=0;SIM.sim.resume();SIM.raf=requestAnimationFrame(loop);}
  setBtn();
};
function simNoSound(){const h=document.querySelector('.sim-hint');if(!h||document.getElementById('simNoSnd'))return;
  const d=document.createElement('div');d.id='simNoSnd';d.className='aula-nosnd';
  d.innerHTML=`<b>🔇 O som não saiu?</b><p>${/iPhone|iPad|iPod/i.test(navigator.userAgent)?'Tire o iPhone do <b>modo silencioso</b> (botão na lateral) e aumente o volume.':'Aumente o <b>volume de mídia</b> e confira se o celular tem a voz Português (Brasil) instalada.'} A legenda continua aparecendo em cima do vídeo.</p><button class="btn btn-outline" style="margin:0" onclick="this.parentNode.remove()">Fechar</button>`;
  h.parentNode.insertBefore(d,h);}
window.simMute=function(){SIM.muted=!SIM.muted;if(SIM.muted)try{speechSynthesis.cancel();}catch(e){}setBtn();};
window.simStop=function(){SIM.playing=false;cancelAnimationFrame(SIM.raf);try{speechSynthesis.cancel();}catch(e){}if(SIM.sim)SIM.sim.interrupt();setBtn();};
window.simFull=function(){const w=document.getElementById('simWrap');if(!w)return;
  if(document.fullscreenElement){document.exitFullscreen();return;}
  (w.requestFullscreen||w.webkitRequestFullscreen||function(){}).call(w);try{screen.orientation.lock('landscape').catch(()=>{});}catch(e){}};
function endScreen(){
  const o=document.getElementById('simEnd');if(!o)return;const id=SIM.id;
  if(SIM.ce){const x=SIM.ce;o.innerHTML=`<div class="sim-end-box"><div style="font-size:40px">✅❌</div><h3>${x.t}</h3><p><b style="color:#4ade80">Certo:</b> ${x.ok}<br><b style="color:#f87171">Errado:</b> ${x.no}<br><b style="color:#fbbf24">${x.multa}</b></p>
     <button class="btn btn-primary" onclick="openCertoErrado()">⬅ Voltar para Certo × Errado</button>
     <button class="btn btn-outline" style="margin-top:8px" onclick="openSim('${id}',true,'${x.id}')">↺ Ver de novo</button>
     <button class="btn btn-outline" style="margin-top:8px" onclick="openSim('${id}')">🚗 Passeio completo</button></div>`;o.style.display='flex';return;}
  const hasEx=(window.APOSTILA||[]).some(m=>m.id===id);
  o.innerHTML=`<div class="sim-end-box"><div style="font-size:44px">🏁</div><h3>Fim do passeio!</h3><p>Você viu o jeito <b style="color:#4ade80">certo</b> e o jeito <b style="color:#f87171">errado</b>.</p>
   ${hasEx?`<button class="btn btn-primary" onclick="simStop();apExercises('${id}')">📝 Fazer os exercícios</button>`:''}
   <button class="btn btn-outline" style="margin-top:8px" onclick="openSim('${id}')">↺ Dirigir de novo</button>
   <button class="btn btn-outline" style="margin-top:8px" onclick="openCertoErrado()">✅❌ Ver Certo × Errado</button></div>`;
  o.style.display='flex';
}
window.openSim=function(id,auto,ceId){
  const R=window.AIT_PASSEIOS||{};if(!R[id])return;
  simStop();SIM.id=id;
  navigate('screen-sim');
  const mods=window.APOSTILA||[];const mod=mods.find(m=>m.id===id);
  document.getElementById('simBody').innerHTML=`
   <div class="sim-wrap" id="simWrap"><canvas id="simCanvas" width="960" height="540"></canvas>
     <div class="sim-end" id="simEnd"></div>
     <div class="sim-start" id="simStart"><div class="sim-end-box"><img src="/rodinha-avatar.jpg" alt="Instrutor AIT" style="width:84px;border-radius:50%">
       <h3>🚗 ${R[id].title}</h3><p>Dirija com o <b>Instrutor AIT</b>. Primeiro, o jeito <b style="color:#4ade80">✅ certo</b>. Depois, o replay <b style="color:#f87171">❌ "e se fosse errado?"</b>.</p>
       <button class="btn btn-primary" onclick="simBegin()">▶ Começar</button></div></div></div>
   <div class="sim-ctrl"><button class="btn btn-outline" id="simPlay" onclick="simToggle()">▶ Continuar</button>
     <button class="btn btn-outline" id="simMute" onclick="simMute()">🔊 Voz ligada</button>
     <button class="btn btn-outline" onclick="simFull()">⛶ Tela cheia</button></div>
   <p class="sim-hint">📱 Dica: vire o celular de lado para ver maior. ${mod?`Aula: <b>${mod.title}</b>.`:''}</p>
   ${mod?`<button class="btn btn-outline" onclick="simStop();openAula('${id}')">🎬 Voltar para a aula em vídeo</button>`:''}`;
  const cv=document.getElementById('simCanvas');
  const ce=ceId&&CE.find(x=>x.id===ceId);SIM.ce=ce||null;
  SIM.sim=AITSim.createSim(cv,R[id],{signImage,avatar:getAvatar(),speak,endAfterReplay:!!ce,onEnd:()=>{SIM.playing=false;setBtn();endScreen();}});
  if(ce){SIM.sim.jump(ce.from);const h=document.querySelector('#simStart h3');if(h)h.textContent='🚗 '+ce.t+': certo e errado';}
  // primeiro quadro parado
  const draw=()=>{if(!SIM.playing&&SIM.sim)SIM.sim.render();};draw();setTimeout(draw,300);setTimeout(draw,1200);
  setBtn();
  if(auto)simBegin(); // direto, ainda dentro do toque (o celular libera a voz)
};
window.simBegin=function(){const st=document.getElementById('simStart');if(st)st.style.display='none';if(!SIM.playing)simToggle();};

// ---------- galeria Certo × Errado ----------
const CE=[
 {id:'ped',aula:'sinal',from:425,t:'Faixa de pedestres',ok:'Reduziu e parou antes da faixa. O pedestre atravessa com segurança.',no:'Não reduziu e quase atropelou.',multa:'Gravíssima: 7 pontos e R$ 293,47'},
 {id:'red',aula:'sinal',from:665,t:'Sinal vermelho',ok:'Parou antes da linha de retenção e esperou o verde.',no:'Avançou o vermelho e bateu no carro que vinha pela outra rua.',multa:'Gravíssima: 7 pontos e R$ 293,47'},
 {id:'pare',aula:'sinal',from:1160,t:'Placa PARE',ok:'Parada total, olhou para os dois lados e seguiu com segurança.',no:'Passou direto pelo PARE e bateu.',multa:'Gravíssima: 7 pontos e R$ 293,47'},
 {id:'curva',aula:'circ',from:640,t:'Ultrapassar na curva',ok:'Na curva com linha contínua, ficou na sua faixa.',no:'Ultrapassou sem ver quem vinha: batida de frente.',multa:'Gravíssima ×5: R$ 1.467,35'},
 {id:'cel',aula:'inf',from:0,t:'Celular ao volante',ok:'Celular guardado e olhos na rua.',no:'Olhou o celular por 2 segundos e bateu no carro parado.',multa:'Gravíssima: 7 pontos e R$ 293,47'},
 {id:'radar',aula:'inf',from:235,t:'Velocidade',ok:'Passou a 40 km/h numa via de 40.',no:'Passou a 75 km/h numa via de 40: mais de 50% acima.',multa:'Gravíssima ×3: R$ 880,41 e suspensão'},
 {id:'banguela',aula:'pesos',from:790,t:'Descida forte com caminhão',ok:'Desceu com marcha reduzida, usando o freio motor.',no:'Desceu na banguela: o freio esquentou e o caminhão não parou.',multa:'Infração e grande risco de acidente'},
];
window.openCertoErrado=function(){
  simStop();navigate('screen-ce');
  document.getElementById('ceBody').innerHTML=`<div class="card ce-intro"><img src="/rodinha-avatar.jpg" alt="Instrutor AIT"><div><h3>✅ Certo × ❌ Errado</h3><p>Veja o que fazer e o que <b>nunca</b> fazer. Desrespeitar a sinalização causa acidentes graves.</p></div></div>`+
   CE.map(x=>`<div class="card ce-card"><h3>${x.t}</h3><div class="ce-pair">
     <figure class="ce-ok" onclick="openSim('${x.aula}',true,'${x.id}')" style="cursor:pointer"><img loading="lazy" src="/ce-${x.id}-certo.jpg" alt="Certo: ${x.ok}"><figcaption><b>✅ CERTO</b>${x.ok}</figcaption></figure>
     <figure class="ce-no" onclick="openSim('${x.aula}',true,'${x.id}')" style="cursor:pointer"><img loading="lazy" src="/ce-${x.id}-errado.jpg" alt="Errado: ${x.no}"><figcaption><b>❌ ERRADO</b>${x.no}<span class="ce-multa">${x.multa}</span></figcaption></figure></div>
     <button class="btn btn-primary" onclick="openSim('${x.aula}',true,'${x.id}')">▶ Ver em movimento: certo e errado</button></div>`).join('');
};
window.AIT_CE=CE;
window.openSimMenu=function(){
  simStop();navigate('screen-sim');
  const R=window.AIT_PASSEIOS||{},mods=window.APOSTILA||[];
  const icons={snt:'🛣️',sinal:'🚦',circ:'🚗',inf:'🚨',pesos:'🚛'};
  document.getElementById('simBody').innerHTML=`<div class="card ce-intro"><img src="/rodinha-avatar.jpg" alt="Instrutor AIT"><div><h3>Dirija com o Instrutor AIT</h3><p>Primeiro o Instrutor AIT dá a <b>aula em vídeo</b>; no fim, o <b>simulado</b> começa sozinho. Em cada situação você vê o jeito <b style="color:#4ade80">✅ certo</b> e depois o replay <b style="color:#f87171">❌ errado</b>, com o acidente que ele pode causar.</p></div></div>
   <div class="sim-list">`+Object.keys(R).map(id=>{const m=mods.find(x=>x.id===id);return `<div class="card" style="cursor:default;flex-wrap:wrap"><div class="sim-ic">${icons[id]||'🚗'}</div><div style="flex:1;min-width:0"><h3>${m?m.title:R[id].title}</h3><p style="font-size:12px;color:var(--gray)">Simulado: ${R[id].title}</p></div>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;width:100%">${m?`<button class="btn btn-primary" style="margin:0;padding:9px 4px;font-size:12px" onclick="openAula('${id}')">🎬 Aula + 🚗 simulado</button>`:''}<button class="btn btn-outline" style="margin:0;padding:9px 4px;font-size:12px" onclick="openSim('${id}')">🚗 Só o simulado</button></div></div>`;}).join('')+
   `<div class="card" onclick="openCertoErrado()"><div class="sim-ic">✅</div><div><h3>Galeria Certo × Errado</h3><p style="font-size:12px;color:var(--gray)">Imagens lado a lado do que fazer e do que nunca fazer</p></div></div></div>`;
};
// para a voz e a animação ao sair da tela
const nav0=window.navigate;if(typeof nav0==='function'){window.navigate=navigate=function(id){if(id!=='screen-sim')simStop();return nav0.apply(this,arguments);};}
document.addEventListener('visibilitychange',()=>{if(document.hidden&&SIM.playing)simToggle();});

})(typeof window!=='undefined'?window:globalThis);
