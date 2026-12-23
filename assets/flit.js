// A simulation of Flit: a computer and a phone that send files to each other
// inside this page. It looks and answers like the app, but nothing is read,
// sent or stored. The home page plays it by itself until someone clicks.
(()=>{
'use strict';
// The icons, the wing and the name, as in icons.svg.
const LINE={laptop:'M5 5h14v10H5zM2 19h20',
  computer:'M3 4h18v12H3zM8 20h8M12 16v4',
  phone:'M7 2.5h10v19H7zM11 18h2',
  plus:'M12 5v14M5 12h14',
  close:'M6 6l12 12M18 6L6 18',
  shield:'M12 3l7 3v5c0 5-3 8-7 10-4-2-7-5-7-10V6zM9 12l2 2 4-4',
  tune:'M4 7h10M18 7h2M4 17h2M10 17h10M14 4.5v5M6 14.5v5',
  qr:'M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h2v2M20 14v6h-6v-2',
  file:'M6 3h8l4 4v14H6zM14 3v4h4',
  folder:'M3 6h6l2 3h10v10H3z',
  photo:'M4 5h16v14H4zM4 16l5-5 4 4 2.5-2.5L20 17M15.5 8.5h.01',
  text:'M5 6h14M5 12h14M5 18h8',
  next:'M9 5l7 7-7 7',
  back:'M15 5l-7 7 7 7',
  again:'M4 12a8 8 0 1 0 3-6.2M4 4v4h4',
  sent:'M12 20V9M7 13l5-5 5 5M5 4h14',
  received:'M12 4v11M7 11l5 5 5-5M5 20h14',
  clock:'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18M12 7v5l3 2',
  info:'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18M12 11v5M12 7.5h.01',
  check:'M5 12.5l5 5L19 7',
  unlink:'M9 17H7a5 5 0 0 1 0-10h2M15 7h2a5 5 0 0 1 3.5 8.5M8 12h3M4 4l16 16',
  pause:'M9 6v12M15 6v12',
  play:'M8 5l11 7-11 7z',
  lock:'M6 11h12v9H6zM8 11V8a4 4 0 0 1 8 0v3',
  minimize:'M5 12h14',
  square:'M6 6h12v12H6z',
  trash:'M4.5 7h15M9 7V4h6v3M6.5 7l1 13h9l1-13',
  ring:'M12 4a8 8 0 1 0 0 16 8 8 0 0 0 0-16',
  ringed:'M12 4a8 8 0 1 0 0 16 8 8 0 0 0 0-16M8.5 12.2l2.4 2.4 4.6-4.8',
  film:'M4 5h16v14H4zM8 5v14M16 5v14M4 9.7h4M4 14.3h4M16 9.7h4M16 14.3h4',
  music:'M9 18V6l10-2v12M9 18a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0M19 16a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0',
  alert:'M12 4L2.8 20h18.4zM12 10v4.5M12 17.3h.01'};
const WING='M12 53C10 28 26 12 54 11C52 21 45 27 35 28.5C40 28.5 43 28 46 27C43 36 36 40.5 27 41.5C31 41.8 33 41.5 36 41C32 48.5 22 50 12 53Z',WORD='M6.9 72.5L6.9 17.6Q6.9 11.3 9 7.6Q11.2 3.9 15.1 2.2Q19 0.5 24.3 0.5L30.5 0.5L30.5 12L26.4 12Q23.2 12 21.8 13.3Q20.4 14.5 20.4 17.6L20.4 72.5ZM0 33.4L0 22.1L31.3 22.1L31.3 33.4ZM40.2 72.5L40.2 0.5L53.7 0.5L53.7 72.5ZM65.4 72.5L65.4 22.1L78.9 22.1L78.9 72.5ZM113.3 72.5Q108 72.5 104.1 70.8Q100.1 69.2 97.9 65.3Q95.7 61.5 95.7 54.8L95.7 33.4L87.1 33.4L87.1 22.1L95.7 22.1L97.2 8.4L109.2 8.4L109.2 22.1L122.5 22.1L122.5 33.4L109.2 33.4L109.2 55Q109.2 58.4 110.7 59.7Q112.2 61 115.8 61L122.4 61L122.4 72.5Z';
// Opens the demo page.
const QR='M0 0h7v1h-7zM11 0h2v1h-2zM15 0h2v1h-2zM19 0h2v1h-2zM23 0h1v1h-1zM26 0h7v1h-7zM0 1h1v1h-1zM6 1h1v1h-1zM9 1h2v1h-2zM15 1h2v1h-2zM18 1h1v1h-1zM20 1h3v1h-3zM24 1h1v1h-1zM26 1h1v1h-1zM32 1h1v1h-1zM0 2h1v1h-1zM2 2h3v1h-3zM6 2h1v1h-1zM8 2h1v1h-1zM11 2h2v1h-2zM14 2h1v1h-1zM16 2h1v1h-1zM21 2h4v1h-4zM26 2h1v1h-1zM28 2h3v1h-3zM32 2h1v1h-1zM0 3h1v1h-1zM2 3h3v1h-3zM6 3h1v1h-1zM8 3h3v1h-3zM18 3h2v1h-2zM22 3h3v1h-3zM26 3h1v1h-1zM28 3h3v1h-3zM32 3h1v1h-1zM0 4h1v1h-1zM2 4h3v1h-3zM6 4h1v1h-1zM8 4h1v1h-1zM11 4h6v1h-6zM20 4h2v1h-2zM23 4h1v1h-1zM26 4h1v1h-1zM28 4h3v1h-3zM32 4h1v1h-1zM0 5h1v1h-1zM6 5h1v1h-1zM8 5h2v1h-2zM11 5h1v1h-1zM14 5h1v1h-1zM19 5h1v1h-1zM21 5h2v1h-2zM26 5h1v1h-1zM32 5h1v1h-1zM0 6h7v1h-7zM8 6h1v1h-1zM10 6h1v1h-1zM12 6h1v1h-1zM14 6h1v1h-1zM16 6h1v1h-1zM18 6h1v1h-1zM20 6h1v1h-1zM22 6h1v1h-1zM24 6h1v1h-1zM26 6h7v1h-7zM8 7h3v1h-3zM14 7h1v1h-1zM16 7h1v1h-1zM18 7h5v1h-5zM0 8h1v1h-1zM2 8h5v1h-5zM9 8h1v1h-1zM11 8h2v1h-2zM14 8h1v1h-1zM17 8h1v1h-1zM19 8h1v1h-1zM22 8h1v1h-1zM24 8h1v1h-1zM26 8h5v1h-5zM0 9h2v1h-2zM3 9h2v1h-2zM7 9h1v1h-1zM12 9h2v1h-2zM17 9h4v1h-4zM22 9h2v1h-2zM26 9h2v1h-2zM29 9h2v1h-2zM32 9h1v1h-1zM1 10h1v1h-1zM3 10h1v1h-1zM6 10h1v1h-1zM8 10h1v1h-1zM10 10h1v1h-1zM12 10h6v1h-6zM20 10h1v1h-1zM22 10h1v1h-1zM26 10h1v1h-1zM28 10h1v1h-1zM30 10h1v1h-1zM0 11h1v1h-1zM2 11h3v1h-3zM7 11h1v1h-1zM10 11h1v1h-1zM12 11h2v1h-2zM16 11h7v1h-7zM24 11h2v1h-2zM28 11h3v1h-3zM0 12h1v1h-1zM3 12h10v1h-10zM14 12h1v1h-1zM16 12h1v1h-1zM20 12h1v1h-1zM24 12h2v1h-2zM27 12h3v1h-3zM31 12h1v1h-1zM1 13h2v1h-2zM8 13h5v1h-5zM15 13h1v1h-1zM17 13h2v1h-2zM21 13h1v1h-1zM23 13h1v1h-1zM25 13h2v1h-2zM29 13h1v1h-1zM31 13h2v1h-2zM0 14h1v1h-1zM5 14h2v1h-2zM8 14h1v1h-1zM13 14h1v1h-1zM15 14h2v1h-2zM18 14h1v1h-1zM20 14h1v1h-1zM24 14h3v1h-3zM28 14h4v1h-4zM1 15h3v1h-3zM9 15h1v1h-1zM11 15h1v1h-1zM13 15h1v1h-1zM15 15h1v1h-1zM18 15h1v1h-1zM21 15h2v1h-2zM25 15h3v1h-3zM29 15h2v1h-2zM0 16h1v1h-1zM2 16h1v1h-1zM5 16h6v1h-6zM12 16h1v1h-1zM15 16h1v1h-1zM17 16h1v1h-1zM22 16h1v1h-1zM24 16h1v1h-1zM27 16h4v1h-4zM32 16h1v1h-1zM0 17h1v1h-1zM2 17h1v1h-1zM4 17h1v1h-1zM7 17h1v1h-1zM9 17h6v1h-6zM16 17h1v1h-1zM19 17h2v1h-2zM22 17h2v1h-2zM25 17h3v1h-3zM29 17h3v1h-3zM1 18h1v1h-1zM5 18h2v1h-2zM9 18h1v1h-1zM11 18h2v1h-2zM15 18h2v1h-2zM18 18h1v1h-1zM22 18h1v1h-1zM25 18h1v1h-1zM27 18h2v1h-2zM30 18h2v1h-2zM1 19h2v1h-2zM5 19h1v1h-1zM9 19h2v1h-2zM12 19h2v1h-2zM15 19h1v1h-1zM19 19h4v1h-4zM27 19h6v1h-6zM0 20h1v1h-1zM6 20h1v1h-1zM9 20h1v1h-1zM11 20h4v1h-4zM18 20h2v1h-2zM21 20h1v1h-1zM23 20h3v1h-3zM28 20h2v1h-2zM0 21h6v1h-6zM7 21h1v1h-1zM10 21h1v1h-1zM12 21h1v1h-1zM14 21h3v1h-3zM20 21h2v1h-2zM23 21h1v1h-1zM26 21h1v1h-1zM29 21h2v1h-2zM32 21h1v1h-1zM0 22h1v1h-1zM2 22h1v1h-1zM5 22h2v1h-2zM11 22h2v1h-2zM14 22h1v1h-1zM19 22h1v1h-1zM21 22h2v1h-2zM27 22h3v1h-3zM31 22h1v1h-1zM0 23h1v1h-1zM2 23h1v1h-1zM4 23h2v1h-2zM8 23h1v1h-1zM10 23h2v1h-2zM14 23h1v1h-1zM16 23h1v1h-1zM19 23h3v1h-3zM23 23h1v1h-1zM25 23h3v1h-3zM29 23h4v1h-4zM0 24h3v1h-3zM6 24h4v1h-4zM17 24h1v1h-1zM19 24h1v1h-1zM22 24h7v1h-7zM31 24h2v1h-2zM8 25h7v1h-7zM16 25h4v1h-4zM24 25h1v1h-1zM28 25h1v1h-1zM30 25h2v1h-2zM0 26h7v1h-7zM9 26h3v1h-3zM13 26h3v1h-3zM17 26h1v1h-1zM20 26h1v1h-1zM22 26h3v1h-3zM26 26h1v1h-1zM28 26h1v1h-1zM30 26h2v1h-2zM0 27h1v1h-1zM6 27h1v1h-1zM8 27h1v1h-1zM10 27h1v1h-1zM12 27h1v1h-1zM16 27h4v1h-4zM23 27h2v1h-2zM28 27h5v1h-5zM0 28h1v1h-1zM2 28h3v1h-3zM6 28h1v1h-1zM8 28h1v1h-1zM14 28h1v1h-1zM16 28h1v1h-1zM20 28h3v1h-3zM24 28h6v1h-6zM31 28h2v1h-2zM0 29h1v1h-1zM2 29h3v1h-3zM6 29h1v1h-1zM8 29h1v1h-1zM11 29h3v1h-3zM15 29h1v1h-1zM18 29h1v1h-1zM23 29h3v1h-3zM28 29h3v1h-3zM32 29h1v1h-1zM0 30h1v1h-1zM2 30h3v1h-3zM6 30h1v1h-1zM8 30h5v1h-5zM14 30h5v1h-5zM20 30h2v1h-2zM23 30h1v1h-1zM26 30h2v1h-2zM29 30h2v1h-2zM0 31h1v1h-1zM6 31h1v1h-1zM10 31h1v1h-1zM13 31h3v1h-3zM18 31h1v1h-1zM21 31h2v1h-2zM25 31h1v1h-1zM28 31h3v1h-3zM0 32h7v1h-7zM8 32h3v1h-3zM12 32h1v1h-1zM15 32h1v1h-1zM17 32h2v1h-2zM22 32h1v1h-1zM24 32h2v1h-2zM27 32h1v1h-1zM31 32h1v1h-1z';
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
const pl=()=>document.documentElement.lang==='pl';
const t=(en,po)=>pl()?po:en;
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const bilingual=(en,po)=>`<span data-en="${esc(en)}" data-pl="${esc(po)}">${esc(t(en,po))}</span>`;
const I=(name,c='')=>`<svg class="ln ${c}" viewBox="0 0 24 24" aria-hidden="true"><path d="${LINE[name]}"/></svg>`;
const wing=(c='wing')=>`<svg class="${c}" viewBox="10 9 46 46" aria-hidden="true"><path fill="currentColor" d="${WING}"/></svg>`;
const word=`<svg class="word" viewBox="0 0 122.5 72.5" aria-hidden="true"><path fill="currentColor" d="${WORD}"/><circle cx="72.2" cy="7.8" r="7.8" fill="#ff793d"/></svg>`;

// ---------------------------------------------------------- Devices and files

const WHO={
  pc:{glyph:'computer',at:'192.168.1.20',name:()=>t('My computer','Mój komputer')},
  phone:{glyph:'phone',at:'192.168.1.24',name:()=>t('Ola’s phone','Telefon Oli')},
  // Not on the page: a known device that takes everything by itself.
  laptop:{glyph:'laptop',at:'192.168.1.31',name:()=>t('Living room laptop','Laptop salon')},
};
const name=id=>WHO[id].name();
// Broken where the two lines come out even, as in the app.
const twoLines=s=>{
  if(s.length<9)return s;
  let cut=-1;
  for(let i=1;i<s.length-1;i++)if(s[i]===' '&&(cut<0||Math.abs(i*2-s.length)<Math.abs(cut*2-s.length)))cut=i;
  return cut<0?s:s.slice(0,cut)+'\n'+s.slice(cut+1);
};
const K=1024,M=K*K,G=M*K;
const F=(en,po,size)=>({en,pl:po,size});
const SAMPLES={
  pc:[F('holiday.zip','wakacje.zip',1.2*G),F('slides.pdf','prezentacja.pdf',12.4*M),F('beach.jpg','plaża.jpg',3.1*M),
    F('concert.mp4','koncert.mp4',640*M),F('setup.exe','instalator.exe',22*M)],
  phone:[F('VID_0317.mp4','VID_0317.mp4',310*M),F('IMG_2041.jpg','IMG_2041.jpg',3.4*M),F('IMG_2042.jpg','IMG_2042.jpg',2.9*M),
    F('ticket.pdf','bilet.pdf',180*K),F('app.apk','aplikacja.apk',24*M)],
};
const FOLDER={pc:F('Documents.zip','Dokumenty.zip',86*M),phone:F('Camera.zip','Aparat.zip',420*M)};
const fname=f=>pl()?f.pl:f.en;
const ext=f=>f.en.split('.').pop();
const risky=f=>ext(f)==='exe'||ext(f)==='apk';
const KIND={zip:['folder','Archive · ZIP','Archiwum · ZIP'],pdf:['file','PDF document','Dokument PDF'],jpg:['photo','Image · JPG','Obraz · JPG'],
  mp4:['film','Video · MP4','Wideo · MP4'],mp3:['music','Audio · MP3','Dźwięk · MP3'],exe:['square','App · EXE','Aplikacja · EXE'],apk:['square','App · APK','Aplikacja · APK']};
const kind=f=>t(KIND[ext(f)][1],KIND[ext(f)][2]);
const size=b=>{
  let v=b/K,u=0;const names=['KB','MB','GB'];
  while(v>=999.5&&u<2){v/=K;u++}
  const s=(v<9.95||u===2?v.toFixed(1):v.toFixed(0)).replace(/\.0$/,'');
  return (pl()?s.replace('.',','):s)+'\u00a0'+names[u];
};
const total=list=>list.reduce((sum,f)=>sum+f.size,0);
const files=n=>{
  if(!pl())return n+(n===1?' file':' files');
  const d=n%10,h=n%100;
  return n+(n===1?' plik':d>=2&&d<=4&&(h<12||h>14)?' pliki':' plików');
};
const now=()=>{const d=new Date();return d.getHours()+':'+String(d.getMinutes()).padStart(2,'0')};
const hexCode=()=>Array.from(crypto.getRandomValues(new Uint8Array(8)),b=>b.toString(16).padStart(2,'0')).join('').toUpperCase();
const groups=code=>code.match(/.{4}/g);

// --------------------------------------------------------------------- Pieces

const act=(glyph,label,a,{c='',off=false,next=false}={})=>
  `<button type="button" class="a-act ${c}" data-a="${a}"${off?' disabled':''}>${I(glyph)}<span>${label}</span>${next?I('next'):''}</button>`;
const pill=(glyph,label,a,{c='',off=false,on=null}={})=>
  `<button type="button" class="a-pill ${c}" data-a="${a}"${off?' disabled':''}${on===null?'':` aria-pressed="${on}"`}>${glyph?I(glyph):''}${label}</button>`;
const round=(glyph,label,a,c='',off=false)=>
  `<button type="button" class="a-round ${c}" data-a="${a}" aria-label="${label}" title="${label}"${off?' disabled':''}>${I(glyph)}</button>`;
const flip=(on,label,a,off=false)=>
  `<button type="button" class="a-switch" role="switch" aria-checked="${on}" aria-label="${label}" data-a="${a}"${off?' disabled':''}></button>`;
const badge=f=>`<i class="a-kind k-${ext(f)}">${I(KIND[ext(f)][0])}${ext(f).toUpperCase()}</i>`;
const fileRow=(f,detail,after='',before)=>
  `<div class="a-file">${before||badge(f)}<div><b>${esc(fname(f))}</b><small>${detail}</small></div>${after}</div>`;
const big=text=>`<div class="a-fit"><div class="a-big">${esc(text)}</div></div>`;
const back=()=>round('back',t('Back','Wróć'),'back');

class Sim{
  constructor(host){
    this.host=host;
    this.auto=false;this.run=0;this.walks=0;this.logs=[];this.twist=false;this.shown='pc';
    host.classList.add('sim');
    host.innerHTML=`<div class="sim-switch" role="group"></div><div class="sim-stage"><div class="frame pc"><div class="app"></div></div><div class="frame phone"><div class="app"></div></div></div>`;
    this.el={};
    for(const id of ['pc','phone']){
      const frame=host.querySelector('.frame.'+id);
      this.el[id]={frame,app:frame.firstElementChild,key:''};
      frame.addEventListener('click',event=>{
        const at=event.target.closest('[data-a]');
        if(!at||at.disabled||!frame.contains(at))return;
        this.takeOver();
        this.act(id,at.dataset.a);
      });
      // Someone who walks in with the keyboard gets still windows.
      frame.addEventListener('focusin',event=>{if(event.target.matches(':focus-visible'))this.takeOver()});
      frame.addEventListener('input',event=>{
        if(!event.target.matches('.a-field'))return;
        this.s[id].compose=event.target.value;
        frame.querySelector('[data-a=text-send]').disabled=!event.target.value.trim();
      });
    }
    this.switcher=host.querySelector('.sim-switch');
    this.switcher.addEventListener('click',event=>{
      const at=event.target.closest('button');
      if(at){this.takeOver();this.show(at.dataset.id)}
    });
    this.reset(false);
    this.fit();
    new ResizeObserver(()=>this.fit()).observe(host);
    document.addEventListener('flit-language',()=>{this.draw();this.told()});
    setInterval(()=>this.second(),1000);
  }

  // ------------------------------------------------------------------ State

  reset(draw=true){
    this.run++;
    clearTimeout(this.pauseTimer);
    cancelAnimationFrame(this.raf);
    const past=(f,sent,day)=>({f,sent,peer:'laptop',day});
    const fresh=(keep,hist)=>({page:'',trail:[],files:[],text:'',compose:null,got:[],pick:null,on:true,light:false,keep,hist,
      knows:new Set(['laptop']),toast:null});
    this.s={
      pc:fresh(true,[{...past(F('holiday.zip','wakacje.zip',1.2*G),true,['today','dziś']),again:true},
        past(F('cabin-photos.zip','zdjecia-domek.zip',84*M),false,['yesterday','wczoraj']),
        past(F('invoice-12.pdf','faktura-12.pdf',310*K),true,['20 December','20 grudnia'])]),
      phone:fresh(false,[]),
    };
    this.link=null;this.move=null;this.kept={};this.logs=[];
    if(draw)this.draw();
    this.told();
  }

  // Later, unless everything was started over in the meantime.
  later(ms,then){const run=this.run;setTimeout(()=>{if(run===this.run)then()},ms)}
  other(id){return !this.link?null:this.link.a===id?this.link.b:this.link.b===id?this.link.a:null}
  ready(id){return !!this.other(id)&&this.link.stage==='open'}
  // What moves to or from this device.
  mine(id){const m=this.move;return m&&(m.from===id||m.to===id)&&!m.closed.has(id)?m:null}
  busy(id){const m=this.mine(id);return !!m&&m.stage!=='done'}
  question(id){
    if(this.other(id)&&this.link.stage==='code'&&!(this.link.trust[id]))return 'code';
    const m=this.move;
    return m&&m.to===id&&m.stage==='offer'?'offer':'';
  }
  waits(id){const q=this.question(id);return q==='offer'||q==='code'&&!this.link.ok[id]}

  // [say] is called whenever it is shown, so it follows the language.
  log(say){
    const d=new Date();
    this.logs.unshift({at:[d.getHours(),d.getMinutes(),d.getSeconds()].map(n=>String(n).padStart(2,'0')).join(':'),say});
    this.logs.length=Math.min(this.logs.length,30);
    this.told();
  }
  told(){this.host.dispatchEvent(new CustomEvent('flit-log'))}
  toast(id,say,kind=''){
    if(!this.s[id])return;
    const one=this.s[id].toast={say,kind};
    this.later(3800,()=>{if(this.s[id].toast===one){this.s[id].toast=null;this.draw()}});
  }

  // ------------------------------------------------------------- Moving around

  go(id,page){
    const s=this.s[id];
    if(!s)return;
    if(!s.page)s.trail=[];
    else if(s.page!==page&&!s.trail.includes(s.page))s.trail.push(s.page);
    const seen=s.trail.indexOf(page);
    if(seen>=0)s.trail.length=seen;
    s.page=page;
  }
  leave(id){
    const s=this.s[id];
    if(!s)return;
    const ofSession=p=>p==='device'||p==='transfer';
    s.trail=s.trail.filter(p=>!ofSession(p));
    if(ofSession(s.page))s.page='';
  }
  show(id){this.shown=id;this.draw()}

  // ---------------------------------------------------------------- Connecting

  open(id,peer,scanned=false){
    const s=this.s[id];
    if(this.link){
      if(this.other(id)!==peer){
        if(this.busy(id)){this.toast(id,()=>t('Wait until the current transfer ends.','Poczekaj, aż skończy się bieżący transfer.'),'warn');return}
        if(!this.other(id)){this.toast(id,()=>t('The other device is busy. Try again in a moment.','Drugie urządzenie jest zajęte. Spróbuj za chwilę.'),'warn');return}
        this.unlink();
      }else{
        if(this.link.stage==='open'){
          this.go(id,'device');
          this.finish(id);this.sendWaiting(id);
        }
        return;
      }
    }
    const code=hexCode();
    // Someone in the middle would give each side a different code.
    const wrong=this.twist&&peer!=='laptop'&&!scanned?code.slice(0,8)+hexCode().slice(0,8):code;
    const link=this.link={a:id,b:peer,stage:'linking',ok:{},trust:{},keep:{},left:90,code:{[id]:code,[peer]:wrong},send:s.files.length>0||!!s.text,scanned};
    this.go(id,'device');
    this.log(()=>t(`${WHO[id].name()} → ${WHO[peer].name()}: connecting`,`${WHO[id].name()} → ${WHO[peer].name()}: łączenie`));
    this.later(calm?200:750,()=>{
      if(this.link!==link)return;
      const knows=(x,y)=>scanned||x==='laptop'||this.s[x].knows.has(y);
      for(const [x,y] of [[id,peer],[peer,id]])if(knows(x,y))link.ok[x]=link.trust[x]=true;
      if(link.ok[id]&&link.ok[peer])this.opened(scanned?'scan':'known');
      else{link.stage='code';this.log(()=>t('Both screens show the code. Compare all 16 characters.','Oba ekrany pokazują kod. Porównaj wszystkie 16 znaków.'))}
      this.draw();
    });
  }
  confirm(id){
    const link=this.link;
    if(!link||link.stage!=='code'||link.ok[id])return;
    link.ok[id]=true;
    this.log(()=>t(`Code confirmed on: ${name(id)}`,`Kod potwierdzony na: ${name(id)}`));
    if(link.ok[link.a]&&link.ok[link.b])this.later(350,()=>{if(this.link===link){this.opened('code');this.draw()}});
  }
  opened(how){
    const link=this.link,asked=how!=='known';
    link.stage='open';
    for(const [x,y] of [[link.a,link.b],[link.b,link.a]]){
      if(!this.s[x])continue;
      if(link.scanned||link.keep[x])this.s[x].knows.add(y);
      if(asked)this.go(x,'device');
    }
    if(link.code[link.a]!==link.code[link.b]&&how==='code'){
      this.log(()=>t('The codes were different, yet both sides confirmed. In real life somebody could be reading everything.','Kody były różne, a obie strony potwierdziły. Naprawdę ktoś mógłby teraz czytać wszystko.'));
      for(const x of [link.a,link.b])this.toast(x,()=>t('The codes were different! Always compare all 16 characters.','Kody były różne! Zawsze porównuj wszystkie 16 znaków.'),'warn');
    }else this.log({scan:()=>t('Connected with the QR code, nothing to compare','Połączono kodem QR, bez porównywania'),
      known:()=>t('A known device: connected without the code','Znane urządzenie: połączono bez kodu'),
      code:()=>t('Connected, encrypted','Połączono, połączenie szyfrowane')}[how]);
    if(link.send)this.later(calm?100:500,()=>{if(this.link===link&&!this.move)this.sendWaiting(link.a)});
  }
  unlink(say){
    const link=this.link;
    if(!link)return;
    clearTimeout(this.pauseTimer);
    this.giveBack();
    this.link=null;this.move=null;
    for(const x of [link.a,link.b]){this.leave(x);if(say)this.toast(x,say,'warn')}
    this.log(say||(()=>t('Disconnected','Rozłączono')));
  }
  // Files that were not sent wait on the list again.
  giveBack(){
    const m=this.move;
    if(m&&m.stage!=='done'&&this.s[m.from])this.s[m.from].files=[...m.list.slice(m.i),...m.follow,...this.s[m.from].files];
  }

  // ------------------------------------------------------------------- Sending

  // Closes a finished transfer on this device.
  finish(id){
    const m=this.mine(id);
    if(!m||m.stage!=='done')return;
    m.closed.add(id);
    if(this.s[id].page==='transfer')this.go(id,'device');
  }
  sendWaiting(id){
    const s=this.s[id],peer=this.other(id);
    if(!peer||!this.ready(id))return;
    if(s.text){
      if(this.s[peer])this.s[peer].got.push(s.text);
      s.text='';
      this.toast(id,()=>t('Text sent','Tekst wysłany'));
      this.log(()=>t(`Text sent to: ${name(peer)}`,`Tekst wysłany na: ${name(peer)}`));
    }
    const m=this.mine(id);
    if(s.files.length&&this.busy(id)){
      // Behind the files on their way; while this side receives, they wait.
      if(m.from===id)this.follow(id,s.files.splice(0));
    }else if(s.files.length)this.offer(id,s.files.slice());
    this.draw();
  }
  follow(id,list){
    this.move.follow.push(...list);
    this.log(()=>t(`Added on the way: ${files(list.length)}`,`Dorzucono w trakcie: ${files(list.length)}`));
  }
  offer(id,list){
    const s=this.s[id],to=this.other(id);
    s.files=s.files.filter(f=>!list.includes(f));
    this.move={from:id,to,list,i:0,upTo:0,stage:'offer',bytes:0,follow:[],all:false,paused:false,pauseAfter:false,closed:new Set()};
    this.go(id,'transfer');
    this.log(()=>t(`${name(id)} asks: ${files(list.length)}, ${size(total(list))}`,`${name(id)} pyta: ${files(list.length)}, ${size(total(list))}`));
    const m=this.move;
    if(to==='laptop')this.later(calm?200:1100,()=>{if(this.move===m&&m.stage==='offer'){m.all=true;this.accept()}});
    this.draw();
  }
  accept(){
    const m=this.move;
    m.upTo=m.all?m.list.length:m.i+1;
    this.go(m.to,'transfer');
    this.log(()=>t(`Accepted on: ${name(m.to)}`,`Przyjęto na: ${name(m.to)}`));
    this.startFile();
  }
  startFile(){
    const m=this.move,f=m.list[m.i],from=this.kept[f.en]||0;
    delete this.kept[f.en];
    m.bytes=from;
    m.takes=Math.min(5.5,1.9+.34*Math.max(0,Math.log2(f.size/M)))*(this.auto?.6:1);
    if(from){
      m.stage='checking';
      this.log(()=>t(`Resuming ${fname(f)} at ${Math.floor(from/f.size*100)}%`,`Wznawianie ${fname(f)} od ${Math.floor(from/f.size*100)}%`));
      this.later(900,()=>{if(this.move===m&&m.stage==='checking'){m.stage='moving';this.draw();this.roll()}});
    }else{m.stage='moving';this.roll()}
    this.draw();
  }
  pause(m){
    m.paused=true;
    cancelAnimationFrame(this.raf);
    this.pauseTimer=setTimeout(()=>{
      if(this.move===m&&m.paused){this.resume(m);this.draw()}
    },75000);
  }
  resume(m){
    clearTimeout(this.pauseTimer);
    m.paused=false;
    this.roll();
  }
  roll(){
    cancelAnimationFrame(this.raf);
    let last=performance.now();
    const m=this.move,step=at=>{
      if(this.move!==m||m.stage!=='moving')return;
      const f=m.list[m.i];
      m.bytes=Math.min(f.size,m.bytes+f.size/m.takes*Math.min(.1,Math.max(0,at-last)/1000));
      last=at;
      this.patch();
      if(m.bytes>=f.size)this.arrived();else this.raf=requestAnimationFrame(step);
    };
    this.raf=requestAnimationFrame(step);
  }
  arrived(){
    const m=this.move,f=m.list[m.i];
    m.stage='saving';
    this.draw();
    this.later(calm?300:this.auto?500:800,()=>{
      if(this.move!==m)return;
      for(const [x,sent] of [[m.from,true],[m.to,false]])
        if(this.s[x]&&this.s[x].keep)this.s[x].hist.unshift({f,sent,peer:sent?m.to:m.from,day:['today','dziś'],at:now(),again:sent});
      this.log(()=>t(`${fname(f)}: SHA-256 matches, saved`,`${fname(f)}: suma SHA-256 się zgadza, zapisano`));
      m.i++;m.bytes=0;
      if(m.i<m.list.length){
        if(m.pauseAfter){
          // The file is saved. Only the sender can continue the queue.
          m.stage='between';
          m.approvalUntil=Date.now()+120000;
          this.draw();
        }else this.nextFile(m);
      }else if(m.follow.length){
        const next=m.follow;
        this.move=null;
        this.offer(m.from,next);
      }else{
        m.stage='done';
        this.draw();
      }
    });
  }
  nextFile(m){
    if(m.i<m.upTo)this.startFile();
    else{m.stage='offer';if(m.to==='laptop')this.accept();else this.draw()}
  }
  cut(){
    const m=this.move;
    if(!this.link)return;
    if(m&&(m.stage==='moving'||m.stage==='checking')){
      const f=m.list[m.i];
      if(m.bytes>0)this.kept[f.en]=m.bytes;
      this.unlink(()=>t('Connection interrupted. Send the file again to continue where it stopped.','Połączenie zostało przerwane. Wyślij plik ponownie, aby dokończyć od miejsca przerwania.'));
    }else this.unlink(()=>t('Connection interrupted','Połączenie zostało przerwane'));
    this.draw();
  }

  // ------------------------------------------------------------------- Actions

  act(id,a){
    const s=this.s[id],peer=this.other(id),m=this.mine(id);
    const [what,arg]=a.split(':');
    switch(what){
      case 'files':case 'more':this.finish(id);s.pick={more:what==='more',of:new Set(what==='more'?[]:[0,1,2])};
        if(what==='more')s.pick.of.add(3);break;
      case 'folder':this.finish(id);this.chosen(id,[FOLDER[id]],s.page==='device');break;
      case 'mark':{const n=+arg;s.pick.of.has(n)?s.pick.of.delete(n):s.pick.of.add(n);break}
      case 'pick-no':s.pick=null;break;
      case 'pick-ok':{
        const list=[...s.pick.of].sort().map(n=>SAMPLES[id][n]),more=s.pick.more;
        s.pick=null;
        if(more&&m&&m.from===id&&m.stage!=='done'){
          this.follow(id,list);
        }else this.chosen(id,list,s.page==='device');
        break;
      }
      case 'text':s.compose='';break;
      case 'text-no':s.compose=null;break;
      case 'text-send':{
        const text=(s.compose||'').trim();
        if(!text)break;
        s.compose=null;s.text=text;
        if(s.page==='device'&&this.ready(id))this.sendWaiting(id);
        break;
      }
      case 'copy':s.got.shift();this.toast(id,()=>t('Copied (in the demo only in name)','Skopiowano (w demie tylko na niby)'));break;
      case 'got-no':s.got.shift();break;
      case 'list':this.go(id,'queue');break;
      case 'drop':s.files.splice(+arg,1);break;
      case 'drop-text':s.text='';break;
      case 'clear':s.files=[];s.text='';break;
      case 'peer':this.open(id,arg);break;
      case 'send':this.finish(id);this.sendWaiting(id);break;
      case 'back':
        if(s.page==='transfer'&&m&&m.stage==='done'){this.finish(id);break}
        s.page=s.trail.pop()||'';break;
      case 'transfer':case 'history':case 'settings':case 'link':case 'security':this.go(id,what);break;
      case 'visible':
        s.on=!s.on;
        this.log(s.on?()=>t(`${name(id)} is visible on the network`,`${name(id)}: widoczność włączona`):()=>t(`${name(id)} left the network list`,`${name(id)}: widoczność wyłączona`));
        break;
      case 'yes':this.confirm(id);break;
      case 'no':this.unlink(()=>t('Connection declined','Połączenie odrzucone'));break;
      case 'keep':this.link.keep[id]=!this.link.keep[id];break;
      case 'unlink':this.unlink();break;
      case 'all':this.move.all=!this.move.all;break;
      case 'take':this.accept();break;
      case 'decline':{
        const from=this.move.from;
        this.giveBack();this.move=null;
        this.go(from,'device');this.leaveTransfer(id);
        this.toast(from,()=>t('The recipient declined the file','Odbiorca odrzucił plik'),'warn');
        this.log(()=>t(`Declined on: ${name(id)}`,`Odrzucono na: ${name(id)}`));
        break;
      }
      case 'pause':
        if(m?.from===id&&m.stage==='moving')m.paused?this.resume(m):this.pause(m);
        break;
      case 'pause-after':m.pauseAfter=!m.pauseAfter;break;
      case 'continue':
        if(m?.from===id&&m.stage==='between'){
          m.pauseAfter=false;
          if(Date.now()>=m.approvalUntil){m.all=false;m.upTo=m.i}
          this.nextFile(m);
        }
        break;
      case 'stop':this.unlink(()=>t('Transfer cancelled and disconnected','Anulowano transfer i rozłączono'));break;
      case 'done':this.finish(id);break;
      case 'folder-show':this.toast(id,()=>t('There is no real folder in the demo.','W demie nie ma prawdziwego folderu.'),'info');break;
      case 'again':{
        const f=s.hist[+arg].f,to=s.hist[+arg].peer;
        this.finish(id);s.files.push(f);
        if(this.other(id)===to&&this.ready(id)&&!this.busy(id))this.offer(id,[f]);
        else if(this.other(id)===to&&this.busy(id)&&m.from===id){s.files.pop();this.follow(id,[f])}
        else this.open(id,to);
        break;
      }
      case 'forget-entry':s.hist.splice(+arg,1);break;
      case 'history-on':s.keep=!s.keep;if(!s.keep)s.hist=[];break;
      case 'language':if(window.Flit&&Flit.language)Flit.language(arg);return;
      case 'theme':s.light=arg==='light';break;
      case 'forget':s.knows.delete(arg);this.toast(id,()=>t('Forgotten. Next time you compare the code.','Zapomniano. Następnym razem porównasz kod.'));break;
      case 'scan':this.open('phone','pc',true);break;
    }
    this.draw();
  }
  leaveTransfer(id){if(this.s[id]&&this.s[id].page==='transfer')this.go(id,'device')}
  chosen(id,list,now){
    const s=this.s[id];
    for(const f of list)if(!s.files.includes(f))s.files.push(f);
    if(!now||!this.ready(id))return;
    if(!this.busy(id))this.offer(id,list);
    else if(this.move.from===id){s.files=s.files.filter(f=>!list.includes(f));this.follow(id,list)}
  }
  // Once a second: the time left to compare the code.
  second(){
    const link=this.link;
    if(!link||link.stage!=='code')return;
    if(--link.left<=0){this.unlink(()=>t('Time to compare the code ran out','Minął czas na porównanie kodu'));this.draw();return}
    for(const node of this.host.querySelectorAll('[data-left]'))node.textContent=link.left+' s';
  }

  // ------------------------------------------------------------------- Drawing

  fit(){
    const one=this.host.clientWidth<860;
    if(one!==this.one){
      this.one=one;
      this.host.classList.toggle('one',one);
      this.shown=this.host.dataset.sim==='tour'&&one?'phone':'pc';
      this.draw();
      this.host.dispatchEvent(new CustomEvent('flit-size'));
    }
    for(const id of ['pc','phone']){
      const {frame,app}=this.el[id];
      const wide=id==='pc'&&!one,scale=frame.clientWidth/(wide?1040:380);
      app.style.transform=`scale(${scale})`;
      frame.style.borderRadius=(wide?22:44)*scale+'px';
    }
  }

  draw(){
    if(!this.el)return;
    for(const id of ['pc','phone']){
      const e=this.el[id],s=this.s[id],wide=id==='pc'&&!this.one;
      const key=this.question(id)||s.page||'start';
      const html=this.html(id,wide,key);
      const enter=!calm&&e.key&&e.key!==key;
      if(html!==e.html||enter){
        const held=e.app.contains(document.activeElement)?document.activeElement.dataset.a||(document.activeElement.matches('.a-field')?'':null):null;
        const top=e.key===key?e.app.querySelector('.a-scroll')?.scrollTop:0;
        e.app.className=`app${wide?' wide':''}${s.light?' light':''}${enter?' enter':''}`;
        e.app.innerHTML=html;
        // Titles and buttons shrink to the room they have, as in the app.
        for(const words of e.app.querySelectorAll('.a-big,.a-act span')){
          const big=words.matches('.a-big'),room=big?words.parentElement.clientWidth:words.clientWidth,need=words.scrollWidth;
          if(need>room+1)words.style.fontSize=Math.floor(parseFloat(getComputedStyle(words).fontSize)*room/need)+'px';
        }
        const scroll=e.app.querySelector('.a-scroll');
        if(scroll&&top)scroll.scrollTop=top;
        const field=e.app.querySelector('.a-field');
        if(field&&!this.auto)field.focus({preventScroll:true});
        else if(held)(e.app.querySelector(`[data-a="${CSS.escape(held)}"]`)||e.app.querySelector('button:not(:disabled)'))?.focus({preventScroll:true});
      }
      e.html=html;e.key=key;
      e.frame.classList.toggle('asks',this.waits(id));
      e.frame.classList.toggle('shown',this.shown===id);
      e.frame.inert=!!this.one&&this.shown!==id;
    }
    this.switcher.innerHTML=['pc','phone'].map(id=>
      `<button type="button" class="pill${this.waits(id)?' asks':''}" data-id="${id}" aria-pressed="${this.shown===id}">${I(WHO[id].glyph)}${name(id)}</button>`).join('');
    this.patch();
    // On a phone only one device fits: go where an answer is needed.
    const next=['pc','phone'].find(id=>this.waits(id));
    if(this.one&&next&&next!==this.shown&&!this.waits(this.shown))this.later(1300,()=>{
      if(this.waits(next)&&!this.waits(this.shown))this.show(next);
    });
    this.host.dispatchEvent(new CustomEvent('flit-state'));
  }

  // Only what changes with every frame of a transfer.
  patch(){
    const m=this.move;
    if(!m||m.stage==='offer'||m.stage==='done'||m.stage==='between')return;
    const f=m.list[Math.min(m.i,m.list.length-1)];
    const part=m.stage==='saving'?1:m.bytes/f.size,percent=Math.floor(part*100)+'%';
    for(const level of this.host.querySelectorAll('.a-level')){
      level.style.setProperty('--l',part);
      level.classList.toggle('full',part>.92);
    }
    for(const node of this.host.querySelectorAll('[data-percent]'))node.textContent=percent;
    for(const node of this.host.querySelectorAll('[data-moved]'))node.textContent=t(`${size(part*f.size)} of ${size(f.size)}`,`${size(part*f.size)} z ${size(f.size)}`);
    for(const bar of this.host.querySelectorAll('.a-bar i'))bar.style.width=part*100+'%';
  }

  html(id,wide,key){
    const s=this.s[id];
    const head=id==='pc'||key==='start'?this.head(id,!!this.question(id)):'';
    let over='';
    if(s.pick)over=this.picker(id);
    else if(!this.question(id)&&s.compose!==null)over=this.composer(id);
    else if(!this.question(id)&&s.got.length)over=this.received(id);
    const toast=s.toast?`<div class="a-toast ${s.toast.kind}" role="status"><i>${I({warn:'alert',info:'info'}[s.toast.kind]||'check')}</i><span>${esc(s.toast.say())}</span></div>`:'';
    return head+`<div class="a-page${head?'':' bare'}${/^(start|queue|history|settings|link|security)$/.test(key)&&!(wide&&key==='start')?' a-scroll':''}">${this['v'+key[0].toUpperCase()+key.slice(1)](id,wide)}</div>`+over+toast;
  }

  head(id,asked){
    const s=this.s[id],open=this.ready(id);
    return `<div class="a-head">${wing()}${word}
      <span>${open?(id==='pc'&&this.one?'':t('Connected','Połączono')):s.on?t('Visible','Widoczny'):t('Hidden','Niewidoczny')}</span>
      ${flip(s.on,t('Visibility on the network','Widoczność w sieci'),'visible',!!this.other(id))}
      ${round('tune',t('Settings','Ustawienia'),'settings','s',asked)}
      ${id==='pc'?`<div class="a-win" aria-hidden="true"><i>${I('minimize')}</i><i>${I('square')}</i><i>${I('close')}</i></div>`:''}</div>`;
  }

  vStart(id,wide){
    const s=this.s[id],n=s.files.length,waiting=n||s.text;
    const title=!waiting?t('What are\nwe sending?','Co\nwysyłamy?'):!n?t('Text\nready','Tekst\ngotowy'):s.text?files(n)+'\n'+t('and a text','i tekst'):files(n);
    const names=s.files.slice(0,8).map(fname).join(', ');
    const line=n?`${size(total(s.files))}: ${esc(names)}`:s.text?t('Now choose a device.','Teraz wybierz urządzenie.')
      :id==='pc'?t('Choose files, then tap a device.','Wybierz pliki, a potem kliknij urządzenie.'):t('Choose, then pick a device.','Wybierz, a potem wskaż urządzenie.');
    const first=`<div class="a-tile a-main t-flit a-hero" data-a="${n?'list':'files'}">${wing('a-art a-wing')}
      ${big(title)}<p class="a-line${wide?'':' one-line'}">${line}</p>
      <div class="a-pills">${waiting?pill('plus',t('Add','Dodaj'),'files')+(n?pill('file',t('List','Lista'),'list',{c:'q'}):'')+pill('close',t('Clear','Wyczyść'),'clear',{c:'q'})
        :pill('file',t('Files','Pliki'),'files')+pill('folder','Folder','folder',{c:'q'})+pill('text',t('Text','Tekst'),'text',{c:'q'})}</div></div>`;
    const peers=[id==='pc'?'phone':'pc','laptop'].filter(p=>!this.s[p]||this.s[p].on);
    const cells=!s.on?`<div class="a-tile a-nobody">${big(t('Nobody in sight','Nikogo nie widać'))}<p class="a-line">${t('Turn visibility on on both devices.','Włącz widoczność na obu urządzeniach.')}</p><div class="a-pills">${pill('',t('Turn on','Włącz'),'visible',{c:'o'})}</div></div>`
      :`<div class="a-cells">${peers.map(p=>this.peer(id,p)).join('')}${peers.length===1?`<button type="button" class="a-tile a-peer q" data-a="link">${I('qr')}<span class="a-name">${t('Add with\na QR code','Dodaj\nkodem QR')}</span></button>`:''}</div>`;
    const list=cells+(peers.length===1&&s.on?'':act('qr',t('Add with a QR code','Dodaj kodem QR'),'link',{next:true}))+(this.mine(id)&&!this.question(id)?this.moving(id):'')
      +`<button type="button" class="a-tile a-row" data-a="history">${I('clock')}<div><b>${t('History','Historia')}</b><small class="one-line">${!s.keep?t('Off','Wyłączona'):s.hist[0]?t('Last: ','Ostatnio: ')+esc(fname(s.hist[0].f)):t('Nothing yet','Jeszcze pusta')}</small></div>${I('next')}</button>
      <div class="a-note"><span>${t('Names come from the network. A known device proves its key; with a new one you compare a code.','Nazwy pochodzą z sieci. Znane urządzenie potwierdza się kluczem, z nowym porównacie kod.')}</span></div>`;
    return `<div class="a-two">${first}<div class="a-side grow">${list}</div></div>`;
  }
  peer(id,p){
    const s=this.s[id],linked=this.other(id)===p,open=linked&&this.link.stage==='open';
    const state=open?t('Connected','Połączono'):linked?t('Connecting…','Łączenie…'):s.knows.has(p)?t('Known','Znane'):t('New','Nowe');
    return `<button type="button" class="a-tile a-peer t-${p}" data-a="peer:${p}">${I(WHO[p].glyph)}${open?I('lock','lock'):linked?'<i class="a-spin"></i>':''}<span class="a-name">${esc(twoLines(name(p)))}</span><small>${state}</small></button>`;
  }
  moving(id){
    const m=this.move,f=m.list[Math.min(m.i,m.list.length-1)],p=this.other(id);
    const words=m.stage==='done'?(m.from===id?t('Sent!','Wysłane!'):t('Received!','Odebrane!')):m.stage==='offer'?t('Waiting for approval','Czekam na zgodę')
      :m.stage==='between'?bilingual('Queue paused','Kolejka wstrzymana'):m.paused?t('Paused','Pauza')
      :`<span data-percent></span>, <span data-moved></span>`;
    return `<button type="button" class="a-tile a-moving t-${p}" data-a="transfer">${fileRow(f,words,I('next'))}<div class="a-bar"><i></i></div></button>`;
  }

  vDevice(id,wide){
    const s=this.s[id],p=this.other(id)||'laptop',open=this.ready(id),m=this.mine(id),busy=this.busy(id),free=open&&!busy;
    const sending=open&&busy&&m.from===id,n=s.files.length;
    const main=`<div class="a-tile a-main a-dev t-${p}">${I(WHO[p].glyph,'a-art a-glyph')}
      <div class="a-top">${round('back',t('Back','Wróć'),'back','on')}<span class="sp"></span>${round('shield',t('Security','Bezpieczeństwo'),'security','on')}${round('unlink',t('Disconnect','Rozłącz'),'unlink','on')}</div>
      ${big(twoLines(name(p)))}<p class="a-line a-state">${open?I('lock')+(s.knows.has(p)?t('Trusted, encrypted connection','Zaufane, połączenie szyfrowane'):t('Encrypted connection','Połączenie szyfrowane')):t('Connecting…','Łączenie…')}</p></div>`;
    const first=sending?act('plus',n?t('Add ','Dorzuć ')+files(n):t('Add more','Dorzuć'),n?'send':'more',{c:'o b'}):n?act('sent',t('Send ','Wyślij ')+files(n),'send',{c:'o b',off:!free})
      :act('file',t('Send files','Wyślij pliki'),'files',{c:'o b',off:!free,next:true});
    const rows=s.hist.map((e,i)=>[e,i]).filter(([e])=>e.peer===p).slice(0,wide?4:3);
    const recent=`<div class="a-tile a-recent t-${p}"><div class="a-h">${t('Recent','Ostatnio')}</div>${!s.keep
      ?`<p class="a-quiet">${t('History is off. Turn it on to see the files sent and received here.','Historia jest wyłączona. Gdy ją włączysz, zobaczysz tu pliki wysłane i odebrane.')}</p><button type="button" class="a-link" data-a="history-on">${t('Turn history on','Włącz historię')}</button>`
      :!rows.length?`<p class="a-quiet">${t('Files exchanged with this device will appear here.','Tu pojawią się pliki wymienione z tym urządzeniem.')}</p>`
      :rows.map(([e,i])=>this.entry(e,i,free||sending,true)).join('')}</div>`;
    const more=wide?act(WHO[p==='laptop'?'phone':'laptop'].glyph,esc(name(p==='laptop'?'phone':'laptop')),'peer:'+(p==='laptop'?'phone':'laptop'),{c:`c t-${p==='laptop'?'phone':'laptop'}`,off:busy}):'';
    return `<div class="a-two">${main}<div class="a-side grow">${m&&!this.question(id)?this.moving(id):''}${first}
      <div class="a-pair">${n&&!sending?act('file',t('List','Lista'),'list'):act('folder','Folder','folder',{off:!free&&!sending})}${act('text',t('Text','Tekst'),'text',{off:!open})}</div>${recent}${more}</div></div>`;
  }
  entry(e,i,free,short){
    const word=e.sent?t('Sent','Wysłano'):t('Received','Odebrano');
    const detail=short?`${word} ${pl()?e.day[1]:e.day[0]}, ${size(e.f.size)}`
      :`${e.sent?t('To','Do'):t('From','Od')}: ${esc(name(e.peer))}<br>${pl()?e.day[1]:e.day[0]}${e.at?' '+e.at:''}, ${size(e.f.size)}`;
    const after=(e.again?round('again',t('Send again','Wyślij ponownie'),'again:'+i,'s in',!free):'')+(short?'':round('trash',t('Remove','Usuń'),'forget-entry:'+i,'s in'));
    return fileRow(e.f,detail,`<div class="a-after">${after}</div>`,`<i class="a-dir t-${e.peer}${e.sent?'':' in'}">${I(e.sent?'sent':'received')}</i>`);
  }

  who(id,detail,after=''){const p=this.other(id);return `<div class="a-who">${I(WHO[p].glyph)}<div><b>${esc(name(p))}</b><small>${detail}</small></div>${after}</div>`}

  vCode(id,wide){
    const link=this.link,p=this.other(id),mine=link.ok[id],theirs=link.ok[p];
    const mark=(label,yes)=>`<span class="${yes?'y':''}">${I(yes?'ringed':'ring')}${label}</span>`;
    const main=`<div class="a-tile a-main t-${p}">${this.who(id,WHO[p].at,`<strong data-left>${link.left} s</strong>`)}${big(t('The same\ncode?','Ten sam\nkod?'))}
      <p class="a-line">${t('Look at the other device. All 16 characters must be identical.','Spójrz na drugie urządzenie. Wszystkie 16 znaków musi być identyczne.')}</p>
      <div class="a-code">${groups(link.code[id]).map(g=>`<b>${g}</b>`).join('')}</div>
      <div class="a-marks">${mark(id==='pc'?t('This computer','Ten komputer'):t('This phone','Ten telefon'),mine)}${mark(t('Other device','Drugie urządzenie'),theirs)}</div></div>`;
    const keep=`<button type="button" class="a-tile a-row" role="checkbox" aria-checked="${!!link.keep[id]}" data-a="keep"${mine?' disabled':''}><i class="a-check${link.keep[id]?' y':''}">${link.keep[id]?I('check'):''}</i><div><b>${t('Remember this device','Zapamiętaj to urządzenie')}</b><small>${t('Next time you connect without the code.','Następnym razem połączysz się bez kodu.')}</small></div></button>`;
    const yes=mine?act('clock',t('Waiting for the other device','Czekam na drugie urządzenie'),'wait',{c:'o b tall wait',off:true}):act('check',t('Yes, the same','Tak, taki sam'),'yes',{c:'o b tall'});
    return `<div class="a-two">${main}<div class="a-side">${keep}${yes}${act('close',mine?t('Disconnect','Rozłącz'):t('It differs, disconnect','Różni się, rozłącz'),'no')}</div></div>`;
  }

  vOffer(id,wide){
    const m=this.move,p=m.from,f=m.list[m.i],many=m.list.length>1&&m.i===0,care=m.list.some(risky),bad=risky(f);
    const title=many?t(`${files(m.list.length)}\non the way`,`Leci do Ciebie\n${files(m.list.length)}`):m.i?t('The next file\nis on its way','Leci\nkolejny plik'):t('A file is\non its way','Leci do\nCiebie plik');
    const where=t('You choose the folder next.','Folder zapisu wybierzesz za chwilę.');
    const paper=many?`<ol>${m.list.map((x,i)=>`<li><span>${i+1}. ${esc(fname(x))}</span>${size(x.size)}</li>`).join('')}</ol><p>${t('Total','Razem')} ${size(total(m.list))}. ${where}</p>`
      :fileRow(f,`${kind(f)}, ${size(f.size)}${m.list.length>1?', '+t(`file ${m.i+1} of ${m.list.length}`,`plik ${m.i+1} z ${m.list.length}`):''}`)+`<p>${where}</p>`;
    const alert=bad&&!many?t(`A .${ext(f)} file may run code or change settings. Accept only if expected and from a trusted sender.`,`Plik .${ext(f)} może uruchomić kod lub zmienić ustawienia. Przyjmij go tylko, jeśli się go spodziewasz i ufasz nadawcy.`)
      :many&&care?t('This list includes a file requiring review. Confirm each file separately.','Lista zawiera plik wymagający uwagi. Potwierdź każdy plik osobno.'):'';
    const main=`<div class="a-tile a-main t-${p}">${I(WHO[p].glyph,'a-art a-glyph up')}${this.who(id,this.s[id].knows.has(p)?t('Trusted device','Zaufane urządzenie'):t('Code confirmed','Kod potwierdzony'))}
      ${big(title)}<div class="a-paper">${paper}${alert?`<div class="a-care">${I('alert')}<span>${alert}</span></div>`:''}</div></div>`;
    const all=many&&!care?`<button type="button" class="a-tile a-row" role="checkbox" aria-checked="${m.all}" data-a="all"><i class="a-check${m.all?' y':''}">${m.all?I('check'):''}</i><div><b>${t(`Accept all (${m.list.length})`,`Odbierz wszystkie (${m.list.length})`)}</b><small>${t('Otherwise you are asked about each file.','Bez zaznaczenia zapytam o każdy plik osobno.')}</small></div></button>`:'';
    const label=t('Accept','Odbierz')+(m.all?' '+files(m.list.length):bad?' .'+ext(f):'');
    return `<div class="a-two">${main}<div class="a-side">${all}${act('received',label,'take',{c:'o b'+(bad?'':' tall')})}${act('close',t('Decline','Odrzuć'),'decline',{c:bad?'tall no':''})}</div></div>`;
  }

  vTransfer(id,wide){
    const m=this.mine(id),p=this.other(id);
    if(!m)return this.vDevice(id,wide);
    const sending=m.from===id,between=m.stage==='between',done=m.stage==='done'||between;
    const count=m.list.length,full=done||m.stage==='saving',index=done?m.i-1:m.i,f=m.list[index];
    const percent=m.stage==='moving'&&!(m.paused&&sending);
    const title=done?(sending?t('Sent!','Wysłane!'):t('Received!','Odebrane!')):m.stage==='offer'?t('Waiting for\napproval','Czekam\nna zgodę'):m.stage==='checking'?t('Checking','Sprawdzam')
      :m.stage==='saving'?(sending?t('Almost\nthere','Jeszcze\nchwila'):t('Saving','Zapisuję')):t('Paused','Pauza');
    let line=done?(sending?t(`Saved on: ${name(p)}`,`Zapisane na: ${name(p)}`):t('Saved in: Downloads','Zapisano w: Pobrane')):m.stage==='offer'?t(`Accept the file on: ${name(p)}`,`Odbierz plik na: ${name(p)}`)
      :m.stage==='checking'?t('Reading the part received before','Czytam część odebraną wcześniej'):m.stage==='saving'?t('Checking the SHA-256 sum','Sprawdzam sumę SHA-256'):'<span data-moved></span>';
    if(m.paused&&sending)line='<span data-percent></span>, '+bilingual('resumes by itself after 75 s','ruszy samo po 75 s');
    if(between)line=sending?bilingual('Queue paused','Kolejka wstrzymana'):bilingual('Waiting for the next file','Czekam na kolejny plik');
    if(count>1&&m.stage!=='done')line+=`, ${t(`file ${index+1} of ${count}`,`plik ${index+1} z ${count}`)}`;
    if(m.follow.length)line+=`, ${t('then ','potem ')+files(m.follow.length)}`;
    const steps=count<2?'':`<div class="a-steps">${m.list.map((x,i)=>`<p class="${!done&&i===index?'n':''}">${i<m.i?I('check'):!done&&i===index?I(sending?'sent':'received'):'<i></i>'}${esc(fname(x))}</p>`).join('')}</div>`;
    const words=`<div class="a-words">${percent?'<div class="a-pct" data-percent></div>':big(title).replace('a-big','a-big a-huge')}<div class="a-title">${esc(m.stage==='done'&&count>1?files(count):fname(f))}</div><p class="a-line">${line}</p></div>${steps}`;
    const level=`<div class="a-level t-${p}${full?' full':''}">${words}<div class="a-fill" aria-hidden="true">${wing()}${words}</div>
      <div class="a-bar-top">${back()}<span class="one-line">${sending?t('To','Do'):t('From','Od')}: ${esc(name(p))}</span>${sending&&m.stage==='moving'?round(m.paused?'play':'pause',m.paused?t('Resume','Wznów'):t('Pause','Wstrzymaj'),'pause'):''}</div></div>`;
    const label=['Pause after this file','Pauza po tym pliku'];
    const after=sending&&!done&&m.i+1<count?`<div class="a-tile a-row"><div>${bilingual(...label)}</div>${flip(m.pauseAfter,t(...label),'pause-after')}</div>`:'';
    const buttons=between?(sending?act('play',bilingual('Send the rest','Wyślij dalej'),'continue',{c:'o b'}):'')+act('close',t('Stop','Zatrzymaj'),'stop',{c:wide?'b':''})
      :done?act('check',t('Done','Gotowe'),'done',{c:'o b'})+(!sending&&id==='pc'?act('folder',t('Show in folder','Pokaż w folderze'),'folder-show',{c:wide?'b sm':''}):'')
      :act('close',t('Stop','Zatrzymaj'),'stop',{c:wide?'b':'',off:m.stage==='saving'})+(sending?act('plus',t('Add more','Dorzuć'),'more',{c:'o'+(wide?' b':'')}):'');
    const two=(buttons.match(/<button/g)||[]).length>1&&(wide||!done);
    return level+after+`<div class="${two?'a-pair':'a-side'}">${buttons}</div>`;
  }

  vQueue(id){
    const s=this.s[id];
    return this.titled(t('To send','Do wysłania'),`<p class="a-quiet a-lead">${t('The files go one by one to the device you choose on the start screen.','Pliki polecą po kolei do urządzenia, które wybierzesz na ekranie startowym.')}</p>
      ${!s.files.length&&!s.text?`<div class="a-tile a-quiet">${t('The list is empty.','Lista jest pusta.')}</div>`:''}
      ${s.text?`<div class="a-tile a-row">${I('text')}<div>${esc(s.text)}</div>${round('close',t('Remove the text','Usuń tekst'),'drop-text','s in')}</div>`:''}
      ${s.files.length?`<div class="a-tile a-files"><div class="a-h">${files(s.files.length)}, ${size(total(s.files))}</div>${s.files.map((f,i)=>fileRow(f,`${kind(f)}, ${size(f.size)}`,round('close',t('Remove from the list','Usuń z listy'),'drop:'+i,'s in'))).join('')}</div>`:''}
      <div class="a-pair">${act('plus',t('Add files','Dodaj pliki'),'files',{c:'o'})}${act('folder','Folder','folder')}</div>
      ${s.files.length?act('close',t('Clear the list','Wyczyść listę'),'clear'):''}`);
  }
  vHistory(id){
    const s=this.s[id],open=!this.busy(id);
    return this.titled(t('History','Historia'),`<div class="a-tile"><div class="a-set"><div><b>${t('Keep history','Zapisuj historię')}</b></div>${flip(s.keep,t('Keep history','Zapisuj historię'),'history-on')}</div>
      <p class="a-quiet a-small">${t('File name, size, device and time of successful transfers. Only on this device, without copies of files. Turning it off clears all entries.','Nazwa pliku, rozmiar, urządzenie i czas udanego transferu. Tylko na tym urządzeniu, bez kopii plików. Wyłączenie usuwa wpisy.')}</p></div>
      ${!s.keep?`<p class="a-empty">${t('History is off','Historia jest wyłączona')}</p>`:!s.hist.length?`<p class="a-empty">${t('No entries','Brak wpisów')}</p>`
      :s.hist.map((e,i)=>`<div class="a-tile a-entry">${this.entry(e,i,open)}</div>`).join('')}`);
  }
  vSettings(id){
    const s=this.s[id],seg=(a,values,at)=>`<div class="a-seg">${values.map(([v,label])=>`<button type="button" data-a="${a}:${v}" aria-pressed="${v===at}">${label}</button>`).join('')}</div>`;
    return this.titled(t('Settings','Ustawienia'),`<div class="a-doors"><button type="button" class="a-tile" data-a="security">${I('shield')}${t('Security','Bezpieczeństwo')}</button><button type="button" class="a-tile" data-a="history">${I('clock')}${t('History','Historia')}</button></div>
      <div class="a-tile"><div class="a-h">${t('Appearance','Wygląd')}</div><b class="a-small">${t('Language','Język')}</b>${seg('language',[['pl','Polski'],['en','English']],pl()?'pl':'en')}
      <b class="a-small">${t('Theme','Motyw')}</b>${seg('theme',[['dark',t('Dark','Ciemny')],['light',t('Light','Jasny')]],s.light?'light':'dark')}</div>
      <div class="a-tile"><div class="a-h">${t('Visibility','Widoczność')}</div><div class="a-set"><div>${t('Visible on the network','Widoczny w sieci')}<small>${t('Visibility shares your name and IP on the local network.','Widoczność udostępnia nazwę i adres IP w sieci lokalnej.')}</small></div>${flip(s.on,t('Visible on the network','Widoczny w sieci'),'visible',!!this.other(id))}</div></div>`);
  }
  vSecurity(id){
    const s=this.s[id],p=this.other(id),open=this.ready(id);
    return this.titled(t('Security','Bezpieczeństwo'),`<div class="a-tile"><div class="a-h">${t('This connection','To połączenie')}</div><p class="a-quiet">${open?`${esc(name(p))}: X25519, AES-256-GCM, ${t('code','kod')} ${groups(this.link.code[id]).join(' ')}`:t('No connection right now.','Teraz nie ma połączenia.')}</p></div>
      <div class="a-tile"><div class="a-h">${t('Trusted devices','Zaufane urządzenia')}</div>${s.knows.size?[...s.knows].map(k=>`<div class="a-set"><div><b>${esc(name(k))}</b><small>${t('Connects without the code, with a signature','Łączy się bez kodu, podpisem')}</small></div>${round('trash',t('Forget','Zapomnij'),'forget:'+k,'s in')}</div>`).join(''):`<p class="a-quiet">${t('Nobody yet. Tick “Remember this device” when you compare the code.','Jeszcze nikogo. Zaznacz „Zapamiętaj to urządzenie” przy porównywaniu kodu.')}</p>`}</div>
      <div class="a-tile"><div class="a-h">${t('Always on','Zawsze włączone')}</div><p class="a-quiet">${t('Encrypted session, the code or a signature, SHA-256 of every file, a question before each file that can run code.','Szyfrowana sesja, kod albo podpis, SHA-256 każdego pliku, pytanie przed każdym plikiem, który może uruchomić kod.')}</p></div>`);
  }
  vLink(id){
    const other=id==='pc'?'phone':'pc',can=this.s[other].on&&!this.link;
    return this.titled(t('Add with a QR code','Dodaj kodem QR'),`<div class="a-qr"><div class="a-tile pic"><svg viewBox="0 0 33 33" role="img" aria-label="${t('QR code that opens this demo','Kod QR, który otwiera to demo')}"><path fill="#141210" d="${QR}"/></svg></div>
      <div class="a-tile"><div class="a-h">${id==='pc'?t('Scan with a phone','Zeskanuj telefonem'):t('Show or scan','Pokaż albo zeskanuj')}</div><p>${t('The code carries the key of this device and a one-time token. The devices connect without comparing a code and remember each other.','Kod niesie klucz tego urządzenia i jednorazowy token. Urządzenia połączą się bez porównywania kodu i się zapamiętają.')}</p>
      <p class="a-quiet a-small">${t('In this demo the picture opens the demo on your phone.','W tym demie obrazek otwiera demo na Twoim telefonie.')}</p></div></div>
      ${act('qr',id==='pc'?t('Pretend the phone scans it','Udaj, że telefon skanuje'):t('Pretend to scan the computer','Udaj skan komputera'),'scan',{c:'o b',off:!can})}`);
  }
  titled(title,body){return `<div class="a-list"><div class="a-title-row">${back()}<h4>${title}</h4></div>${body}</div>`}

  picker(id){
    const s=this.s[id],n=s.pick.of.size;
    return `<div class="a-over"><div class="a-box" role="dialog" aria-label="${t('Sample files','Przykładowe pliki')}"><h4>${t('Sample files','Przykładowe pliki')}</h4><p class="a-quiet a-small">${t('In the app this is the file dialog of the system.','W aplikacji to okno wyboru plików systemu.')}</p>
      ${SAMPLES[id].map((f,i)=>`<button type="button" class="a-file" role="checkbox" aria-checked="${s.pick.of.has(i)}" data-a="mark:${i}"><i class="a-check${s.pick.of.has(i)?' y':''}">${s.pick.of.has(i)?I('check'):''}</i>${badge(f)}<span><b>${esc(fname(f))}</b><small>${kind(f)}, ${size(f.size)}</small></span></button>`).join('')}
      <div class="a-acts"><button type="button" data-a="pick-no">${t('Cancel','Anuluj')}</button><button type="button" class="o" data-a="pick-ok"${n?'':' disabled'}>${t('Choose','Wybierz')} ${n||''}</button></div></div></div>`;
  }
  composer(id){
    const s=this.s[id],p=this.ready(id)&&s.page==='device'?this.other(id):null;
    return `<div class="a-over"><div class="a-box" role="dialog" aria-label="${t('Send text','Wyślij tekst')}"><h4>${t('Send text','Wyślij tekst')}</h4><p class="a-quiet a-small">${p?t(`To: ${name(p)}, encrypted like files`,`Do: ${name(p)}, szyfrowane jak pliki`):t('You choose the device next.','Za chwilę wybierzesz urządzenie.')}</p>
      <textarea class="a-field" maxlength="600" aria-label="${t('Text','Tekst')}" placeholder="${t('Type or paste text, a link, a note…','Wpisz lub wklej tekst, link, notatkę…')}">${esc(s.compose)}</textarea>
      <div class="a-acts"><button type="button" data-a="text-no">${t('Cancel','Anuluj')}</button><button type="button" class="o" data-a="text-send"${s.compose.trim()?'':' disabled'}>${p?t('Send','Wyślij'):t('Next','Dalej')}</button></div></div></div>`;
  }
  received(id){
    const text=this.s[id].got[0],p=this.other(id);
    return `<div class="a-over"><div class="a-box" role="dialog" aria-label="${t('Received text','Otrzymany tekst')}"><h4>${t('Received text','Otrzymany tekst')}</h4><p class="a-quiet a-small">${p?t('From','Od')+': '+esc(name(p)):''}</p><div class="a-got">${esc(text)}</div>
      <div class="a-acts"><button type="button" data-a="got-no">${t('Close','Zamknij')}</button><button type="button" class="o" data-a="copy">${t('Copy','Kopiuj')}</button></div></div></div>`;
  }

  // ---------------------------------------------------------------- The tour

  // The way of a file in five steps: choose, tap a device, compare the code,
  // it flies, done. It plays until someone clicks in a window.
  play(from=0){
    const walk=++this.walks,a=this.one?'phone':'pc',b=this.one?'pc':'phone';
    const over=()=>!this.auto||walk!==this.walks;
    const wait=ms=>new Promise(then=>setTimeout(then,ms));
    const until=async ready=>{while(!over()&&!ready())await wait(90)};
    const tap=async(id,what,before)=>{
      await wait(before);
      await until(()=>!this.away&&!document.hidden);
      if(over())return;
      if(this.one)this.show(id);
      const done=this.point(id,what);
      await wait(430);
      if(over())return done();
      done();this.act(id,what);
    };
    const steps=[
      async()=>{await tap(a,'files',1300);await tap(a,'pick-ok',1500);await wait(900)},
      async()=>{await tap(a,'peer:'+b,700);await until(()=>this.link&&this.link.stage==='code')},
      async()=>{await tap(b,'keep',1900);await tap(b,'yes',800);await tap(a,'yes',1100);await until(()=>this.move)},
      async()=>{await tap(b,'all',1300);await tap(b,'take',800);await until(()=>this.move&&this.move.stage==='done')},
      async()=>{if(this.one)this.show(a);await wait(4200);await until(()=>!this.away&&!document.hidden)},
    ];
    this.auto=true;
    this.prepare(from,a,b);
    (async()=>{
      for(let n=from;!over();n=(n+1)%steps.length){
        if(n===0&&from!==0||n===0&&this.step!==0)this.prepare(0,a,b);
        from=0;
        this.at(n);
        await steps[n]();
      }
    })();
  }
  at(n){this.step=n;this.host.dispatchEvent(new CustomEvent('flit-step'))}
  // The state at the beginning of a step.
  prepare(n,a=this.one?'phone':'pc',b=this.one?'pc':'phone'){
    this.reset(false);
    const list=SAMPLES[a].slice(0,3),code=hexCode();
    if(n===1)this.s[a].files=list;
    if(n>1){
      this.link={a,b,stage:n>2?'open':'code',ok:{},trust:{},keep:{},left:90,code:{[a]:code,[b]:code},send:true};
      this.go(a,'device');
    }
    if(n===2)this.s[a].files=list;
    if(n>2){this.go(b,'device');this.offer(a,list)}
    if(n>3){Object.assign(this.move,{stage:'done',i:list.length});this.go(b,'transfer')}
    if(this.one)this.shown=n===3?b:a;
    this.at(n);
    this.draw();
  }
  takeOver(){
    if(!this.auto)return;
    this.auto=false;
    this.host.dispatchEvent(new CustomEvent('flit-step'));
  }
  // Shows where the tour taps; returns what takes the mark away.
  point(id,a){
    const {app,frame}=this.el[id],at=app.querySelector(`[data-a="${a}"]:not(:disabled)`);
    if(!at||calm)return()=>{};
    const box=at.getBoundingClientRect(),all=frame.getBoundingClientRect(),k=all.width/app.offsetWidth;
    const dot=document.createElement('i');
    dot.className='a-dot';
    dot.style.left=(box.left+box.width/2-all.left)/k+'px';
    dot.style.top=(box.top+box.height/2-all.top)/k+'px';
    app.append(dot);
    return()=>dot.remove();
  }

  // One line for the person: what can be done now.
  showHint(node,tourText){
    const m=this.move;
    if(m?.paused)node.innerHTML=bilingual('Sending resumes automatically after 75 seconds.','Wysyłka wznowi się sama po 75 sekundach.');
    else if(m?.stage==='between')node.innerHTML=bilingual('Select “Send the rest” on the sending device.','Na urządzeniu nadawcy wybierz „Wyślij dalej”.');
    else node.textContent=tourText||this.hint();
  }
  hint(){
    const link=this.link,m=this.move,asked=['pc','phone'].filter(id=>this.waits(id));
    if(link&&link.stage==='linking')return t('Connecting…','Łączenie…');
    if(link&&link.stage==='code')return this.twist?t('Somebody is in the middle: compare the codes carefully. They are not the same, so disconnect.','Ktoś jest pośrodku: porównaj uważnie kody. Nie są takie same, więc rozłącz.')
      :asked.length===2?t('Compare the code on both screens and confirm on each.','Porównaj kod na obu ekranach i potwierdź na każdym z nich.'):t(`Now confirm on: ${name(asked[0]||'pc')}`,`Teraz potwierdź na: ${name(asked[0]||'pc')}`);
    if(m&&m.stage==='offer')return asked.length?t(`${name(m.to)} asks about the files. Accept or decline.`,`${name(m.to)} pyta o pliki. Odbierz albo odrzuć.`):t('Waiting for the other device.','Czekam na drugie urządzenie.');
    if(m&&m.stage!=='done')return t('On its way. Add more files, or break the connection with the button below.','Leci. Dorzuć pliki albo zerwij połączenie przyciskiem poniżej.');
    if(Object.keys(this.kept).length)return t('The received part waits. Tap the device again and the file continues where it stopped.','Odebrana część czeka. Kliknij urządzenie jeszcze raz, a plik ruszy od miejsca przerwania.');
    if(m&&m.closed.size<1)return t('Done. Close the screens or send something back.','Gotowe. Zamknij ekrany albo odeślij coś w drugą stronę.');
    if(['pc','phone'].some(id=>this.s[id].files.length||this.s[id].text))return t('Now tap a device.','Teraz kliknij urządzenie.');
    return link?t('Connected. Send files or a text either way.','Połączono. Wyślij pliki albo tekst w dowolną stronę.'):t('Choose files on one of the devices, then tap the other one.','Wybierz pliki na jednym z urządzeń, a potem kliknij drugie.');
  }
}

// ------------------------------------------------------------- In the pages

// Home page: the steps under the windows follow the tour and jump to it.
function tour(host){
  const sim=new Sim(host),box=host.closest('.tour'),steps=[...box.querySelectorAll('[data-step]')];
  const say=box.querySelector('.say'),again=box.querySelector('.again');
  const told=()=>{
    steps.forEach((step,n)=>step.setAttribute('aria-pressed',String((sim.auto||calm)&&n===sim.step)));
    const now=steps[sim.step||0],bar=now.parentElement;
    if(bar.scrollWidth>bar.clientWidth)bar.scrollTo({left:now.offsetLeft-(bar.clientWidth-now.offsetWidth)/2,behavior:calm?'auto':'smooth'});
    sim.showHint(say,sim.auto||calm?now.dataset[pl()?'sayPl':'sayEn']:null);
    again.hidden=sim.auto||calm;
  };
  const start=n=>calm?sim.prepare(n):sim.play(n);
  steps.forEach((step,n)=>step.addEventListener('click',()=>start(n)));
  again.addEventListener('click',()=>start(0));
  for(const event of ['flit-step','flit-state'])host.addEventListener(event,told);
  document.addEventListener('flit-language',told);
  sim.away=true;
  new IntersectionObserver(([seen])=>{sim.away=!seen.isIntersecting},{threshold:.35}).observe(host);
  // Turning a phone or resizing the window changes who sends.
  host.addEventListener('flit-size',()=>{if(sim.auto)start(0)});
  start(0);
}

// Demo page: the line above the windows, the buttons and the log.
function demo(host){
  const sim=new Sim(host),find=id=>document.getElementById(id);
  const hint=find('demo-hint'),log=find('demo-log'),cut=find('demo-cut'),spy=find('demo-spy');
  const told=()=>{
    sim.showHint(hint);
    cut.disabled=!sim.link;
    spy.setAttribute('aria-pressed',String(sim.twist));
  };
  const written=()=>{log.innerHTML=sim.logs.map(one=>`<li><time>${one.at}</time>${esc(one.say())}</li>`).join('')||`<li>${t('Nothing has happened yet.','Jeszcze nic się nie stało.')}</li>`};
  host.addEventListener('flit-state',told);
  host.addEventListener('flit-log',written);
  find('demo-again').addEventListener('click',()=>{sim.twist=false;sim.reset()});
  cut.addEventListener('click',()=>sim.cut());
  spy.addEventListener('click',()=>{sim.twist=!sim.twist;told()});
  told();written();
}

for(const host of document.querySelectorAll('[data-sim]'))host.dataset.sim==='tour'?tour(host):demo(host);
})();
