// ============================================
// AULA EM VÍDEO COM O PROFESSOR RODINHA
// Personagem original: um carrinho retrô, de pé, com capelo e varinha mágica.
// Usa a leitura em voz do próprio navegador (gratuita).
// ============================================
(function(){

// ---------- o personagem ----------
let rbN=0;
function robotSVG(){
  const u='rb'+(++rbN);
  return `<svg viewBox="0 0 220 250" xmlns="http://www.w3.org/2000/svg" class="rb-svg" role="img" aria-label="Instrutor AIT">
  <defs>
    <linearGradient id="${u}b" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#60a5fa"/><stop offset="1" stop-color="#2563eb"/></linearGradient>
    <radialGradient id="${u}g" cx=".35" cy=".3" r=".9"><stop offset="0" stop-color="#1e293b"/><stop offset="1" stop-color="#0b1120"/></radialGradient>
  </defs>
  <ellipse cx="100" cy="238" rx="56" ry="7" fill="#000" opacity=".35"/>
  <!-- pernas e rodas -->
  <rect x="72" y="186" width="12" height="28" rx="5" fill="#475569"/>
  <rect x="116" y="186" width="12" height="28" rx="5" fill="#475569"/>
  <g class="rb-wheel"><circle cx="78" cy="220" r="15" fill="#0f172a" stroke="#334155" stroke-width="4"/><circle cx="78" cy="220" r="6" fill="#94a3b8"/></g>
  <g class="rb-wheel"><circle cx="122" cy="220" r="15" fill="#0f172a" stroke="#334155" stroke-width="4"/><circle cx="122" cy="220" r="6" fill="#94a3b8"/></g>
  <g class="rb-body">
    <!-- braço esquerdo -->
    <g class="rb-arm-l"><path d="M44,128 Q24,140 26,162" fill="none" stroke="#475569" stroke-width="7" stroke-linecap="round"/><circle cx="26" cy="164" r="8" fill="#e2e8f0"/></g>
    <!-- braço direito com a varinha -->
    <path d="M156,126 Q172,120 176,110" fill="none" stroke="#475569" stroke-width="7" stroke-linecap="round"/>
    <g class="rb-wand">
      <line x1="176" y1="112" x2="200" y2="62" stroke="#78350f" stroke-width="5" stroke-linecap="round"/>
      <line x1="196" y1="70" x2="200" y2="62" stroke="#fef3c7" stroke-width="5" stroke-linecap="round"/>
      <polygon points="202,44 206,55 218,56 209,63 212,75 202,68 192,75 195,63 186,56 198,55" fill="#facc15" stroke="#f59e0b" stroke-width="1.5"/>
      <g class="rb-spark"><path d="M188,36 l2,6 6,2 -6,2 -2,6 -2,-6 -6,-2 6,-2z" fill="#fde68a"/><path d="M214,80 l1.5,4 4,1.5 -4,1.5 -1.5,4 -1.5,-4 -4,-1.5 4,-1.5z" fill="#a5f3fc"/><path d="M178,58 l1.2,3.5 3.5,1.2 -3.5,1.2 -1.2,3.5 -1.2,-3.5 -3.5,-1.2 3.5,-1.2z" fill="#fff"/></g>
    </g>
    <circle cx="176" cy="112" r="8" fill="#e2e8f0"/>
    <!-- espelhos (orelhas) -->
    <path d="M44,90 L34,84" stroke="#475569" stroke-width="4"/><ellipse cx="30" cy="82" rx="9" ry="7" fill="#93c5fd" stroke="#1e3a8a" stroke-width="2"/>
    <path d="M156,90 L166,84" stroke="#475569" stroke-width="4"/><ellipse cx="170" cy="82" rx="9" ry="7" fill="#93c5fd" stroke="#1e3a8a" stroke-width="2"/>
    <!-- carroceria -->
    <rect x="40" y="44" width="120" height="152" rx="54" fill="url(#${u}b)" stroke="#1e3a8a" stroke-width="3"/>
    <path d="M58,70 Q62,54 84,50" fill="none" stroke="#bfdbfe" stroke-width="5" stroke-linecap="round" opacity=".7"/>
    <!-- para-brisa = rosto -->
    <rect x="58" y="64" width="84" height="62" rx="24" fill="url(#${u}g)" stroke="#93c5fd" stroke-width="3"/>
    <g class="rb-eyes"><ellipse cx="84" cy="90" rx="8" ry="10" fill="#67e8f9"/><ellipse cx="116" cy="90" rx="8" ry="10" fill="#67e8f9"/><circle cx="87" cy="86" r="2.6" fill="#fff"/><circle cx="119" cy="86" r="2.6" fill="#fff"/></g>
    <rect class="rb-mouth" x="88" y="106" width="24" height="9" rx="4.5" fill="#67e8f9"/>
    <g fill="none" stroke="#38bdf8" stroke-width="2.6"><rect x="72" y="79" width="24" height="22" rx="7"/><rect x="104" y="79" width="24" height="22" rx="7"/><path d="M96,89 Q100,85 104,89"/></g>
    <g transform="translate(100 135)"><polygon points="0,0 -12,-7 -12,7" fill="#1e3a8a"/><polygon points="0,0 12,-7 12,7" fill="#1e3a8a"/><circle r="3.5" fill="#172554"/></g>
    <!-- faróis, grade e para-choque -->
    <circle cx="68" cy="148" r="11" fill="#fde68a" stroke="#f59e0b" stroke-width="3"/><circle cx="65" cy="145" r="3" fill="#fff"/>
    <circle cx="132" cy="148" r="11" fill="#fde68a" stroke="#f59e0b" stroke-width="3"/><circle cx="129" cy="145" r="3" fill="#fff"/>
    <path d="M86,150 Q100,160 114,150" fill="none" stroke="#1e3a8a" stroke-width="4" stroke-linecap="round"/>
    <rect x="44" y="168" width="112" height="13" rx="6.5" fill="#cbd5e1" stroke="#64748b" stroke-width="2"/>
    <rect x="88" y="171" width="24" height="7" rx="2" fill="#facc15"/>
    <!-- capelo de professor -->
    <polygon points="62,40 100,24 138,40 100,56" fill="#111827" stroke="#334155" stroke-width="2"/>
    <rect x="84" y="42" width="32" height="10" rx="3" fill="#111827"/>
    <path d="M100,40 L132,44 L132,60" fill="none" stroke="#facc15" stroke-width="2.5"/><circle cx="132" cy="62" r="3.5" fill="#facc15"/>
  </g>
  </svg>`;
}
window.robotSVG=robotSVG;
// o Instrutor AIT da imagem, com boca, piscada e brilho animados por cima
function rodinha(){
  return `<img src="/rodinha.jpg" alt="Instrutor AIT, um carrinho azul de óculos e capelo, com uma varinha mágica">
  <i class="rb2-lid l"></i><i class="rb2-lid r"></i><i class="rb2-patch"></i><i class="rb2-mouth"></i>
  <i class="rb2-glow"></i><i class="rb2-spark s1"></i><i class="rb2-spark s2"></i><i class="rb2-spark s3"></i>`;
}
const AVATAR='<img class="rb-av" src="/rodinha-avatar.jpg" alt="Instrutor AIT">';

// ---------- texto para fala ----------
const EMOJI=/[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\u{2B00}-\u{2BFF}\u{FE0F}\u{200D}]/gu;
function speakable(s){
  return s.replace(EMOJI,'').replace(/\bAIT\b/g,'A I T')
    .replace(/R\$\s*([\d.]+),(\d{2})/g,(m,a,b)=>`${a.replace(/\./g,'')} reais e ${+b} centavos`)
    .replace(/(\d+),(\d+)\s*t\b/g,'$1 vírgula $2 toneladas').replace(/(\d+)\s*t\b/g,'$1 toneladas')
    .replace(/(\d+),(\d+)\s*m\b/g,'$1 vírgula $2 metros').replace(/(\d+)\s*m\b/g,'$1 metros')
    .replace(/(\d+),(\d+)\s*mm\b/g,'$1 vírgula $2 milímetros')
    .replace(/km\/h/g,'quilômetros por hora').replace(/mg\/L/g,'miligramas por litro')
    .replace(/\bArts?\.\s*/g,'artigo ').replace(/\bnº\s*/g,'número ').replace(/§\s*/g,'parágrafo ')
    .replace(/×\s*(\d+)/g,'vezes $1').replace(/→/g,', depois ').replace(/·/g,', ').replace(/\s*\/\s*/g,' ou ')
    .replace(/\s+/g,' ').trim();
}
function nodeSpeech(el){
  const out=[];
  const walk=n=>{
    if(n.nodeType!==1)return;
    const tag=n.tagName,cls=n.className||'';
    if(n.id==='apTruckBox'||n.id==='apSignRow')return;
    if(tag==='TABLE'){
      const rows=[...n.querySelectorAll('tr')];
      const head=rows[0]&&rows[0].querySelector('th')?[...rows[0].children].map(x=>x.textContent.trim()):null;
      rows.forEach((r,i)=>{if(i===0&&head)return;const c=[...r.children].map(x=>x.textContent.trim());if(!c.filter(Boolean).length)return;
        const rest=c.slice(1).map((v,k)=>head&&head.length>2&&head[k+1]?`${head[k+1].toLowerCase()}: ${v}`:v).filter(Boolean);
        out.push(c[0]+(rest.length?', '+rest.join(', '):'')+'.');});
      return;
    }
    if(/tip-box/.test(cls)){out.push('Macete! '+n.querySelector('.value').textContent.trim());return;}
    if(/highlight-box|alert-box/.test(cls)){const l=n.querySelector('.label'),v=n.querySelector('.value');out.push((l?l.textContent.trim().toLowerCase().replace(/^./,c=>c.toUpperCase())+': ':'')+(v?v.textContent.trim():''));return;}
    if(tag==='P'||tag==='LI'){out.push(n.textContent.trim());return;}
    [...n.children].forEach(walk);
  };
  walk(el);
  return out.map(speakable).filter(Boolean).map(s=>/[.!?:]$/.test(s)?s:s+'.');
}
function sentences(lines){
  const res=[];
  lines.forEach(l=>l.split(/(?<=[.!?])\s+/).forEach(s=>{
    s=s.trim();if(!s)return;
    while(s.length>190){let cut=s.lastIndexOf(',',180);if(cut<60)cut=s.lastIndexOf(' ',180);res.push(s.slice(0,cut+1).trim());s=s.slice(cut+1).trim();}
    if(s)res.push(s);
  }));
  return res;
}

// ---------- monta as cenas a partir da aula ----------
function buildScenes(mod,idx){
  const d=document.createElement('div');d.innerHTML=mod.html;
  const scenes=[];
  const h2=d.querySelector('h2');
  let cur={title:h2?h2.textContent:mod.title,nodes:[]};
  [...d.children].forEach(n=>{
    if(n.tagName==='H2')return;
    if(n.tagName==='H3'){if(cur.nodes.length||scenes.length===0)scenes.push(cur);cur={title:n.textContent,nodes:[]};return;}
    cur.nodes.push(n);
  });
  scenes.push(cur);
  const out=[];
  out.push({title:mod.title,html:`<div class="aula-cover"><div style="font-size:54px">${mod.icon}</div><h2>Aula ${idx+1}</h2><h3>${mod.title}</h3><p>${mod.desc}</p></div>`,
    lines:[`Olá! Eu sou o Instrutor A I T, o seu instrutor de trânsito!`,`Hoje a nossa aula ${idx+1} é sobre: ${speakable(mod.title)}.`,`Preste atenção, porque no final tem exercícios!`]});
  scenes.forEach((s,i)=>{
    if(!s.nodes.length)return;
    const box=document.createElement('div');s.nodes.forEach(n=>box.appendChild(n.cloneNode(true)));
    const intro=i===0?[]:[`${['Agora','Vamos ver','Próximo assunto','Atenção agora'][i%4]}: ${speakable(s.title)}.`];
    box.querySelectorAll('#apTruckBox').forEach(e=>{e.outerHTML='<div class="highlight-box"><div class="label">NA APOSTILA</div><div class="value">Depois da aula, abra o texto da aula para usar o "Monte o caminhão".</div></div>';});
    box.querySelectorAll('#apSignRow').forEach(e=>{e.outerHTML=`<div class="sign-grid">${['R-14','R-15','R-16','R-17','R-18','A-46'].map(c=>(window.SIGNS||[]).find(x=>x.code===c)).filter(Boolean).map(x=>`<div class="sign-card"><div class="sign-img">${x.svg}</div><div class="sign-code">${x.code}</div><div class="sign-name">${x.name}</div></div>`).join('')}</div>`;});
    out.push({title:s.title,html:`<h3 class="aula-h">${s.title}</h3>`+box.innerHTML,lines:intro.concat(nodeSpeech(box))});
  });
  out.push({title:'Fim da aula',end:true,html:`<div class="aula-cover"><div style="font-size:54px">🎉</div><h2>Muito bem!</h2><p>Você terminou a aula <strong>${mod.title}</strong>.</p></div>`,
    lines:[`Muito bem! Você terminou a aula.`].concat((window.AIT_PASSEIOS||{})[mod.id]?[`Agora vamos ver tudo isso no trânsito! Daqui a pouco começa o simulado: eu dirijo com você e mostro o jeito certo e o jeito errado.`]:[]).concat([`Depois, faça os exercícios.`,`Até a próxima aula!`])});
  out.forEach(s=>s.sent=sentences(s.lines));
  return out;
}

// ---------- o player ----------
let P=null; // {mod, idx, scenes, si, li, playing, gen, rate}
let GEN=0; // contador global: invalida falas antigas mesmo ao trocar de aula
const rates=[1,1.2,0.85];

// ---------- escolha da voz mais natural do aparelho ----------
function ptVoices(){if(!('speechSynthesis' in window))return[];return speechSynthesis.getVoices().filter(v=>/^pt/i.test(v.lang));}
function voiceScore(v){
  let s=0;const n=v.name||'';
  if(/pt[-_]BR/i.test(v.lang))s+=50;else s+=10;
  if(/natural|neural|online/i.test(n))s+=45;
  if(/premium|enhanced|melhorad|aprimorad/i.test(n))s+=40;
  if(/google/i.test(n))s+=30;
  if(/luciana|francisca|thalita|fernanda|felipe|antonio|daniel/i.test(n))s+=8;
  if(/eddy|flo|grandma|grandpa|reed|rocko|sandy|shelley|vovó|vovô|compact/i.test(n))s-=30;
  if(v.localService===false)s+=5;
  return s;
}
window.bestVoice=function(){
  const vs=ptVoices();if(!vs.length)return null;
  const pref=(typeof state!=='undefined'&&state&&state.voiceName)||null;
  const f=pref&&vs.find(v=>v.name===pref);if(f)return f;
  return vs.slice().sort((a,b)=>voiceScore(b)-voiceScore(a))[0];
};
function voice(){return bestVoice();}
// leitura geral do app (leis, assistente) usando a mesma voz
window.speakText=function(t){
  if(!('speechSynthesis' in window))return;
  if(speechSynthesis.speaking){speechSynthesis.cancel();return;}
  const u=new SpeechSynthesisUtterance(t);u.lang='pt-BR';u.rate=1;u.pitch=1;
  const v=bestVoice();if(v)u.voice=v;speechSynthesis.speak(u);
};
if('speechSynthesis' in window)try{speechSynthesis.onvoiceschanged=()=>{};speechSynthesis.getVoices();}catch(e){}

window.openAula=function(modId){
  const mods=window.APOSTILA||[];const idx=mods.findIndex(m=>m.id===modId);if(idx<0)return;
  stopAll();
  P={mod:mods[idx],idx,scenes:buildScenes(mods[idx],idx),si:0,li:0,playing:false,gen:++GEN,rate:P?P.rate:0};
  navigate('screen-aula');
  document.getElementById('aulaBody').innerHTML=`
   <div class="aula-stage">
     <div class="aula-top"><button class="btn btn-sm btn-outline" onclick="closeAula()">✕ Sair</button><div class="aula-name">Aula ${idx+1}: ${P.mod.title}</div><span class="aula-count" id="aulaCount"></span></div>
     <div class="aula-board" id="aulaBoard"></div>
     <div class="aula-bottom"><div class="robot rb2" id="aulaRobot">${rodinha()}</div><div class="aula-bubble" id="aulaBubble">Toque em ▶ para começar a aula!</div></div>
     <div class="aula-prog"><div class="aula-prog-fill" id="aulaProg"></div></div>
     <div class="aula-controls">
       <button class="aula-btn" onclick="aulaPrev()" aria-label="Cena anterior">⏮</button>
       <button class="aula-btn aula-play" id="aulaPlay" onclick="aulaToggle()" aria-label="Tocar ou pausar">▶</button>
       <button class="aula-btn" onclick="aulaNext()" aria-label="Próxima cena">⏭</button>
       <button class="aula-btn aula-speed" id="aulaSpeed" onclick="aulaSpeed()">1x</button>
       <button class="aula-btn" onclick="aulaVoicePanel()" aria-label="Escolher a voz">🗣️</button>
     </div>
     <div class="aula-voice" id="aulaVoice" style="display:none"></div>
   </div>`;
  showScene();
  aulaToggle(); // o toque no botão que abriu a aula libera a voz
};
function showScene(){
  const s=P.scenes[P.si];
  const b=document.getElementById('aulaBoard');
  b.innerHTML=s.html+(s.end?`<div style="margin-top:14px">${(window.AIT_PASSEIOS||{})[P.mod.id]?`<button class="btn btn-primary" style="background:linear-gradient(135deg,#16a34a,#0ea5e9);margin-bottom:8px" onclick="closeAula();openSim('${P.mod.id}')">🚗 Ver na prática: dirigir com o Instrutor AIT</button>`:''}<button class="btn btn-primary" onclick="closeAula();apExercises('${P.mod.id}')">📝 Fazer os exercícios</button><button class="btn btn-outline" style="margin-top:8px" onclick="aulaGo(0)">↺ Rever a aula</button>${(window.APOSTILA||[])[P.idx+1]?`<button class="btn btn-outline" style="margin-top:8px" onclick="openAula('${window.APOSTILA[P.idx+1].id}')">Próxima aula ▶</button>`:''}</div>`:'');
  b.scrollTop=0;b.classList.remove('aula-in');void b.offsetWidth;b.classList.add('aula-in');
  document.getElementById('aulaCount').textContent=`${P.si+1}/${P.scenes.length}`;
  document.getElementById('aulaProg').style.width=Math.round((P.si+1)/P.scenes.length*100)+'%';
  cast();
}
function cast(){const r=document.getElementById('aulaRobot');if(!r)return;r.classList.remove('cast');void r.offsetWidth;r.classList.add('cast');}
function setTalking(on){const r=document.getElementById('aulaRobot');if(r)r.classList.toggle('talking',on);}
function setPlayBtn(){const b=document.getElementById('aulaPlay');if(b)b.textContent=P&&P.playing?'⏸':'▶';}
function stopAll(){clearTimeout(window.__aulaSimT);clearTimeout(window.__aulaT2);if(P){P.gen=++GEN;P.playing=false;}if('speechSynthesis' in window)speechSynthesis.cancel();setTalking(false);clearTimeout(window.__aulaT);}

// aviso quando o som não sai
function soundTip(){
  const ua=navigator.userAgent||'';
  if(/iPhone|iPad|iPod/i.test(ua))return '1) Tire o iPhone do <b>modo silencioso</b> (botão na lateral). 2) Aumente o volume. 3) Em Ajustes → Acessibilidade → Conteúdo Falado → Vozes, baixe uma voz de <b>Português (Brasil)</b>.';
  if(/Android/i.test(ua))return '1) Aumente o <b>volume de mídia</b>. 2) Em Configurações → Acessibilidade → <b>Conversão de texto em voz</b>, escolha o Google e baixe a voz <b>Português (Brasil)</b>. 3) Abra o app de novo.';
  return 'Aumente o volume e confira se o computador tem uma voz em Português (Brasil) instalada.';
}
window.aulaNoSound=function(){
  const b=document.getElementById('aulaBoard');if(!b||document.getElementById('aulaNoSnd'))return;
  const d=document.createElement('div');d.id='aulaNoSnd';d.className='aula-nosnd';
  d.innerHTML=`<b>🔇 O som não saiu?</b><p>${soundTip()}</p><p>Enquanto isso, a aula segue com a <b>legenda</b> no balão do Instrutor AIT.</p>
    <button class="btn btn-primary" style="margin:0" onclick="aulaSoundTest()">🔊 Testar som</button> <button class="btn btn-outline" style="margin:6px 0 0" onclick="this.parentNode.remove()">Fechar</button>`;
  b.prepend(d);
};
window.aulaSoundTest=function(){
  try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance('Olá! Se você está ouvindo a minha voz, o som está funcionando.');u.lang='pt-BR';const v=bestVoice();if(v)u.voice=v;speechSynthesis.speak(u);}catch(e){}
};
// fim da aula -> o simulado começa sozinho
function autoSim(){
  const id=P&&P.mod.id;if(!(window.AIT_PASSEIOS||{})[id]||typeof openSim!=='function')return;
  const b=document.getElementById('aulaBoard');if(!b)return;
  const box=document.createElement('div');box.className='aula-next-sim';box.id='aulaNextSim';
  let n=5;const g=P.gen;
  box.innerHTML=`<div style="font-size:34px">🚗</div><b>Agora o simulado!</b><p>Começa em <span id="aulaNextN">${n}</span>…</p>
    <button class="btn btn-primary" onclick="aulaGoSim()">▶ Começar agora</button><button class="btn btn-outline" style="margin-top:6px" onclick="aulaStaySim()">Ficar na aula</button>`;
  b.prepend(box);b.scrollTop=0;
  const tick=()=>{if(!P||g!==P.gen||!document.getElementById('aulaNextSim'))return;n--;const e=document.getElementById('aulaNextN');if(e)e.textContent=n;
    if(n<=0)aulaGoSim();else window.__aulaSimT=setTimeout(tick,1000);};
  window.__aulaSimT=setTimeout(tick,1000);
}
window.aulaGoSim=function(){clearTimeout(window.__aulaSimT);const id=P&&P.mod.id;if(!id)return;closeAula();openSim(id,true);};
window.aulaStaySim=function(){clearTimeout(window.__aulaSimT);const e=document.getElementById('aulaNextSim');if(e)e.remove();};
function speakNext(){
  if(!P||!P.playing)return;
  const s=P.scenes[P.si];if(!s)return;
  if(P.li>=s.sent.length){
    setTalking(false);
    if(P.si<P.scenes.length-1){const g=P.gen;window.__aulaT=setTimeout(()=>{if(!P||g!==P.gen||!P.playing)return;P.si++;P.li=0;showScene();speakNext();},900);}
    else{P.playing=false;setPlayBtn();autoSim();}
    return;
  }
  const text=s.sent[P.li];
  document.getElementById('aulaBubble').textContent=text;
  const g=P.gen;
  // tempo mínimo de cada frase: mesmo sem som dá tempo de ler a legenda
  const minMs=Math.max(1800,text.length*58/(rates[P.rate]));const t0=Date.now();let fired=false;
  const done=()=>{if(fired||!P||g!==P.gen)return;fired=true;const el=Date.now()-t0;
    if(el<minMs*.45){P.silent=(P.silent||0)+1;if(P.silent>=2)window.aulaNoSound&&aulaNoSound();}else P.silent=0;
    const rest=Math.max(0,minMs*.75-el);window.__aulaT=setTimeout(()=>{if(!P||g!==P.gen)return;P.li++;speakNext();},rest);};
  if(!('speechSynthesis' in window)){setTalking(true);window.__aulaT=setTimeout(done,Math.max(1500,text.length*60/(rates[P.rate])));return;}
  const u=new SpeechSynthesisUtterance(text);
  u.lang='pt-BR';u.rate=rates[P.rate];u.pitch=1;const v=voice();if(v)u.voice=v;
  u.onstart=()=>{if(g===P.gen)setTalking(true);};
  u.onend=()=>{setTalking(false);done();};
  u.onerror=e=>{setTalking(false);if(e.error!=='interrupted'&&e.error!=='canceled')done();};
  // segurança: se o celular nunca avisar o fim da fala, segue mesmo assim
  window.__aulaT2=setTimeout(()=>{setTalking(false);done();},minMs*1.4+1500);
  try{if(speechSynthesis.paused)speechSynthesis.resume();}catch(e){}
  speechSynthesis.speak(u);
}
window.aulaToggle=function(){
  if(!P)return;
  if(P.playing){stopAll();setPlayBtn();return;}
  if(P.si===P.scenes.length-1&&P.li>=P.scenes[P.si].sent.length){P.si=0;P.li=0;showScene();}
  P.gen=++GEN;P.playing=true;setPlayBtn();speakNext();
};
window.aulaGo=function(i){if(!P)return;const was=P.playing||true;stopAll();P.si=Math.max(0,Math.min(P.scenes.length-1,i));P.li=0;showScene();if(was){P.gen=++GEN;P.playing=true;setPlayBtn();speakNext();}};
window.aulaNext=function(){if(P&&P.si<P.scenes.length-1)aulaGo(P.si+1);};
window.aulaPrev=function(){if(P)aulaGo(P.si-1);};
window.aulaSpeed=function(){if(!P)return;P.rate=(P.rate+1)%rates.length;document.getElementById('aulaSpeed').textContent=String(rates[P.rate]).replace('.',',')+'x';if(P.playing){stopAll();P.gen=++GEN;P.playing=true;setPlayBtn();speakNext();}};
// ---------- painel de escolha de voz ----------
function voiceTip(){
  const ua=navigator.userAgent||'';
  if(/iPhone|iPad|iPod/i.test(ua))return 'No iPhone: Ajustes → Acessibilidade → Conteúdo Falado → Vozes → Português (Brasil). Baixe a voz "Luciana" na versão Melhorada ou Premium e abra o app de novo.';
  if(/Android/i.test(ua))return 'No Android: Configurações → Acessibilidade (ou Sistema) → Conversão de texto em voz. Use o mecanismo do Google, baixe a voz em Português (Brasil) e abra o app de novo.';
  if(/Edg\//.test(ua))return 'No Microsoft Edge, as vozes com "Online (Natural)" são as mais humanas, como a Francisca e o Antonio.';
  if(/Macintosh/i.test(ua))return 'No Mac: Ajustes do Sistema → Acessibilidade → Conteúdo Falado → Voz do Sistema → Gerenciar Vozes → Português (Brasil). Baixe a "Luciana" Melhorada ou Premium. No Chrome, a voz "Google português do Brasil" também é bem natural.';
  if(/Windows/i.test(ua))return 'No Windows, abra o app no Microsoft Edge: ele tem vozes "Online (Natural)" bem humanas, como a Francisca e o Antonio.';
  return 'As vozes com "Natural", "Premium", "Melhorada" ou "Google" no nome costumam ser as mais humanas.';
}
window.aulaVoicePanel=function(){
  const el=document.getElementById('aulaVoice');if(!el)return;
  if(el.style.display!=='none'){el.style.display='none';return;}
  const vs=ptVoices().slice().sort((a,b)=>voiceScore(b)-voiceScore(a));const cur=bestVoice();
  el.innerHTML=vs.length?`<div class="label-sm">🗣️ VOZ DO PROFESSOR</div>
    <select id="aulaVoiceSel" class="search-input" onchange="aulaSetVoice(this.value)">${vs.map(v=>`<option value="${v.name.replace(/"/g,'&quot;')}"${cur&&v.name===cur.name?' selected':''}>${v.name}${voiceScore(v)>=85?' ⭐':''}</option>`).join('')}</select>
    <button class="btn btn-sm btn-outline" style="margin-top:8px" onclick="aulaTestVoice()">▶ Ouvir exemplo</button>
    <p style="font-size:12px;margin-top:8px;line-height:1.4">⭐ = voz mais natural. 💡 ${voiceTip()}</p>`
    :`<p style="font-size:13px">Este navegador não tem vozes em português. 💡 ${voiceTip()}</p>`;
  el.style.display='block';
};
window.aulaSetVoice=function(name){state.voiceName=name;saveState();};
window.aulaTestVoice=function(){
  if(!('speechSynthesis' in window))return;
  const was=P&&P.playing;if(was){stopAll();setPlayBtn();}
  const u=new SpeechSynthesisUtterance('Olá! Eu sou o Instrutor A I T. Esta é a minha voz. Vamos estudar juntos?');
  u.lang='pt-BR';u.pitch=1;u.rate=P?rates[P.rate]:1;const v=bestVoice();if(v)u.voice=v;
  u.onstart=()=>setTalking(true);u.onend=()=>setTalking(false);speechSynthesis.speak(u);
};

window.closeAula=function(){const m=P&&P.mod;stopAll();if(m){apMarkRead(m.id);openApostila(m.id);}else navigate('screen-home');};

// para a voz se o aluno sair da tela por outro caminho
if(typeof navigate==='function'){
  const orig=navigate;
  navigate=function(id){if(id!=='screen-aula')stopAll();return orig.apply(this,arguments);};
}

// ---------- botões na apostila e na tela inicial ----------
function decorate(){
  const body=document.getElementById('apostilaBody');if(!body)return;
  const back=body.querySelector('.ap-content');
  if(back&&!body.querySelector('.aula-cta')&&window.APOSTILA){
    const h=back.querySelector('h2');const mod=window.APOSTILA.find(m=>h&&h.textContent.trim()===m.html.match(/<h2>([^<]*)<\/h2>/)[1].trim());
    if(mod){
      const c=document.createElement('div');c.className='card aula-cta';c.onclick=()=>openAula(mod.id);
      c.innerHTML=`<div class="aula-cta-rb">${AVATAR}</div><div><h3>🎬 Assistir à aula em vídeo</h3><p>O <strong>Instrutor AIT</strong> explica tudo falando, com legenda.</p></div>`;
      back.parentNode.insertBefore(c,back);
      if((window.AIT_PASSEIOS||{})[mod.id]){const d=document.createElement('div');d.className='card aula-cta';d.style.borderColor='#22c55e';d.onclick=()=>openSim(mod.id);
        d.innerHTML=`<div class="aula-cta-rb" style="font-size:40px;text-align:center">🚗</div><div><h3>Ver na prática: dirigir com o Instrutor AIT</h3><p>Simulador com o jeito ✅ certo e o replay ❌ errado.</p></div>`;back.parentNode.insertBefore(d,back);}
    }
  }
  if(!body.querySelector('.aula-cta')&&body.querySelector('.topic-item')&&!body.querySelector('.aula-hello')){
    const c=document.createElement('div');c.className='card aula-cta aula-hello';
    c.innerHTML=`<div class="aula-cta-rb">${AVATAR}</div><div><h3>Oi! Eu sou o Instrutor AIT 👋</h3><p>Escolha uma aula e toque em <strong>🎬 Assistir à aula em vídeo</strong>. Eu explico tudo para você!</p></div>`;
    const first=body.querySelector('.card');if(first)first.after(c);else body.prepend(c);
  }
}
const obs=new MutationObserver(()=>decorate());
function start(){const b=document.getElementById('apostilaBody');if(b)obs.observe(b,{childList:true});
  const home=document.querySelector('.ap-home');if(home&&!home.querySelector('.ap-home-rb')){const r=document.createElement('div');r.className='ap-home-rb';r.innerHTML=AVATAR;home.appendChild(r);}}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
})();
