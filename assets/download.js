// The download page: finds the newest builds of this project on GitHub.
(()=>{
'use strict';
const api='https://api.github.com/repos/3mmajestic/MOST-Project/releases?per_page=40';
const all='https://github.com/3mmajestic/MOST-Project/releases';
const box=document.getElementById('get'),tabs=[...document.querySelectorAll('.system')];
if(!box)return;
const quote=text=>text.replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;');
const T=(en,pl)=>`data-en="${quote(en)}" data-pl="${quote(pl)}"`;
const say=(en,pl)=>Flit.polish?pl:en;
const icon=(name,cls='ln')=>`<svg class="${cls}" viewBox="0 0 24 24" aria-hidden="true"><use href="../assets/icons.svg#${name}"/></svg>`;
const size=bytes=>(bytes/1048576).toFixed(1).replace('.',Flit.polish?',':'.')+' MB';
const day=iso=>{const at=new Date(iso);return isNaN(at)?'':at.toLocaleDateString(Flit.polish?'pl-PL':'en-GB',{day:'numeric',month:'long',year:'numeric'})};
const builds={};
let asked=null,shown='windows';

function load(){
  return asked||=fetch(api,{headers:{Accept:'application/vnd.github+json'}}).then(answer=>{
    if(!answer.ok)throw new Error(answer.status);
    return answer.json();
  }).then(list=>{
    for(const os of ['windows','android']){
      // Only well-formed releases of this repository, never raw API text in HTML.
      const form=new RegExp('^'+os+'-(\\d{1,3}\\.\\d{1,3}\\.\\d{1,3}(?:-[a-z0-9]{1,12})?)-b(\\d{1,9})$');
      const release=list.find(one=>!one.draft&&typeof one.tag_name==='string'&&form.test(one.tag_name));
      if(!release)continue;
      const [,version,build]=release.tag_name.match(form);
      const base='https://github.com/3mmajestic/MOST-Project/releases/download/'+release.tag_name+'/';
      const known=file=>file&&typeof file.name==='string'&&/^[A-Za-z0-9._-]+$/.test(file.name)&&file.browser_download_url===base+file.name;
      const file=release.assets.find(one=>known(one)&&one.name.endsWith(os==='windows'?'.zip':'.apk'));
      const sum=release.assets.find(one=>known(one)&&one.name.endsWith('.sha256'));
      if(file)builds[os]={version,build,date:release.published_at,file:base+file.name,size:Number(file.size)||0,sum:sum&&base+sum.name,
        page:'https://github.com/3mmajestic/MOST-Project/releases/tag/'+release.tag_name};
    }
  }).catch(()=>{});
}

const STEPS={
  windows:[['Download the ZIP and extract it to a folder of your choice, for example Documents\\Flit.','Pobierz ZIP i rozpakuj go do wybranego folderu, np. Dokumenty\\Flit.'],
    ['Run most.exe. Windows SmartScreen may warn about an unknown app: choose “More info”, then “Run anyway”.','Uruchom most.exe. Windows SmartScreen może ostrzec o nieznanej aplikacji: wybierz „Więcej informacji”, a potem „Uruchom mimo to”.'],
    ['Allow Flit on private networks when Windows Firewall asks, so nearby devices can find it.','Zezwól Flit na dostęp w sieciach prywatnych, gdy zapyta Zapora Windows, aby urządzenia w pobliżu mogły go znaleźć.'],
    ['Turn on update checks in Settings → Updates to get new builds inside the app.','Włącz sprawdzanie aktualizacji w Ustawienia → Aktualizacje, aby dostawać nowe wersje w aplikacji.']],
  android:[['Download the APK on your phone.','Pobierz plik APK na telefonie.'],
    ['Open it and allow installing apps from your browser or file manager when Android asks.','Otwórz go i zezwól na instalowanie aplikacji z przeglądarki lub menedżera plików, gdy Android zapyta.'],
    ['Open Flit and allow notifications, so it can tell you about incoming files in the background.','Otwórz Flit i zezwól na powiadomienia, aby informował o przychodzących plikach w tle.'],
    ['Turn on update checks in Settings → Updates to get new builds inside the app.','Włącz sprawdzanie aktualizacji w Ustawienia → Aktualizacje, aby dostawać nowe wersje w aplikacji.']],
};
const NEEDS={windows:['Windows 10 or 11, 64-bit. No installer: the app runs from its folder.','Windows 10 lub 11, 64-bit. Bez instalatora: aplikacja działa z folderu.'],
  android:['An Android phone on the same Wi-Fi network as your other device.','Telefon z Androidem w tej samej sieci Wi-Fi co drugie urządzenie.']};
const LOOK={windows:['mint','computer'],android:['yellow','phone'],ios:['violet','phone'],other:['sky','laptop']};

function draw(){
  const os=shown,[tone,glyph]=LOOK[os],art=icon(glyph,'art ln');
  if(os==='ios'||os==='other'){
    const phone=os==='ios';
    box.innerHTML=`<section class="tile main later ${tone}">${art}<h2 ${phone?T('Flit for iPhone','Flit na iPhone’a'):T('Flit for macOS and Linux','Flit na macOS i Linuksa')}></h2>
      <p class="lead" ${phone?T('Work on the iPhone prototype is on hold. It has only been tested in a simulator. There is no download.','Prace nad prototypem na iPhone’a są wstrzymane. Testowaliśmy go tylko w symulatorze. Nie ma wersji do pobrania.'):T('Planned for later. No release date.','W dalszych planach. Bez daty wydania.')}></p>
      <div class="pills"><a class="pill ink" href="../${phone?'devlog/ios':'roadmap'}/" ${phone?T('About the prototype','O prototypie'):T('Roadmap','Plan rozwoju')}></a></div></section>
      <section class="tile article"><h2 ${T('Meanwhile','Tymczasem')}></h2><p ${T('Flit works between Windows computers and Android phones. You can try the interface in the browser.','Flit działa między komputerami z Windows i telefonami z Androidem. Wygląd i obsługę możesz wypróbować w przeglądarce.')}></p>
      <div class="pills"><a class="pill inner" href="../demo/" ${T('Open the demo','Otwórz demo')}></a></div></section>`;
    return Flit.apply(box);
  }
  const build=builds[os],title=os==='windows'?'Windows':'Android';
  const about=build?`${say('Version','Wersja')} ${build.version}, build ${build.build}<br>${day(build.date)}, ${size(build.size)}`
    :asked&&asked.over?say('The newest build could not be loaded here. All builds are on GitHub.','Nie udało się tu wczytać najnowszej wersji. Wszystkie wersje są na GitHubie.')
    :say('Looking for the newest build…','Szukam najnowszej wersji…');
  const waiting=!build&&!(asked&&asked.over);
  box.innerHTML=`<section class="tile main ${tone}">${art}<h2>${title}</h2><p class="lead">${about}</p>
    ${build?`<a class="big dl-button" href="${build.file}" download>${icon('received')}<span ${os==='windows'?T('Download the ZIP','Pobierz ZIP'):T('Download the APK','Pobierz APK')}></span></a>`
      :`<a class="big${waiting?'':' dl-button'}" href="${all}"${waiting?' aria-disabled="true"':' target="_blank" rel="noopener"'}>${icon(waiting?'clock':'out')}<span ${waiting?T('One moment','Chwila'):T('Open the builds on GitHub','Otwórz wersje na GitHubie')}></span></a>`}
    <div class="links">${build&&build.sum?`<a href="${build.sum}" ${T('SHA-256 checksum','Suma SHA-256')}></a>`:''}${build?`<a href="${build.page}" target="_blank" rel="noopener" ${T('Release notes','Opis wersji')}></a>`:''}<a href="${all}" target="_blank" rel="noopener" ${T('All builds','Wszystkie wersje')}></a></div></section>
    <section class="tile article"><h2 ${T('Installing','Instalacja')}></h2><ol class="steps">${STEPS[os].map(([en,pl])=>`<li><span ${T(en,pl)}></span></li>`).join('')}</ol><p class="end" ${T(...NEEDS[os])}></p></section>`;
  Flit.apply(box);
}

function show(os){
  shown=os;
  for(const tab of tabs){
    const on=tab.dataset.os===os;
    tab.setAttribute('aria-selected',String(on));
    tab.tabIndex=on?0:-1;
  }
  box.setAttribute('aria-labelledby','tab-'+os);
  try{history.replaceState(null,'','#'+os)}catch{}
  draw();
  if(os==='windows'||os==='android'){
    const asking=load();
    asking.then(()=>{asking.over=true;if(shown===os)draw()});
  }
}
tabs.forEach((tab,n)=>{
  tab.addEventListener('click',()=>show(tab.dataset.os));
  tab.addEventListener('keydown',event=>{
    const step={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1}[event.key];
    if(!step)return;
    event.preventDefault();
    const next=tabs[(n+step+tabs.length)%tabs.length];
    show(next.dataset.os);next.focus();
  });
});
document.addEventListener('flit-language',draw);
const chosen=()=>{const os=location.hash.slice(1);return LOOK[os]?os:null};
addEventListener('hashchange',()=>{const os=chosen();if(os&&os!==shown)show(os)});
const agent=navigator.userAgent;
show(chosen()||(/android/i.test(agent)?'android':/iphone|ipad|ipod/i.test(agent)?'ios':/mac os x|linux|cros/i.test(agent)&&!/windows/i.test(agent)?'other':'windows'));
})();
