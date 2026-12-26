// The download page: finds the newest builds of this project on GitHub, offers
// the iPhone test version and checks a downloaded file against them.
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
const builds={},sums=new Map();
const agent=navigator.userAgent,phone=/android|iphone|ipad|ipod/i.test(agent);
// The iPhone build is a file of this website, not a release on GitHub.
const IPHONE={version:'0.3.40',build:'52',date:'2026-12-26',size:9069638,file:'MOST-iOS-0.3.40-b52-unsigned.ipa',
  sum:'611b7f68a359b8b21c00bbff11b4a9ae88ef32bfec823138b69dbcd21932ce45'};
let asked=null,over=false,shown='windows',missingSum=false;

function remember(digest,info){
  if(typeof digest==='string'&&/^sha256:[0-9a-f]{64}$/i.test(digest)){
    const key=digest.slice(7).toLowerCase();
    if(!sums.has(key))sums.set(key,info);
  }else missingSum=true;
}

// After a failure the next call asks again.
function load(){
  if(asked)return asked;
  over=false;
  return asked=fetch(api,{headers:{Accept:'application/vnd.github+json'}}).then(answer=>{
    if(!answer.ok)throw new Error(answer.status);
    return answer.json();
  }).then(list=>{
    for(const os of ['windows','android','linux']){
      // Only well-formed releases of this repository, never raw API text in HTML.
      const form=new RegExp('^'+os+'-(\\d{1,3}\\.\\d{1,3}\\.\\d{1,3}(?:-[a-z0-9]{1,12})?)-b(\\d{1,9})$');
      let newest=true;
      const matches=list.filter(release=>!release.draft&&typeof release.tag_name==='string'&&form.test(release.tag_name));
      const number=release=>Number(release.tag_name.match(form)[2]);
      matches.sort((a,b)=>number(b)-number(a));
      for(const release of matches){
        const [,version,build]=release.tag_name.match(form);
        const base='https://github.com/3mmajestic/MOST-Project/releases/download/'+release.tag_name+'/';
        const known=file=>file&&typeof file.name==='string'&&/^[A-Za-z0-9._-]+$/.test(file.name)&&file.browser_download_url===base+file.name;
        if(os==='linux'){
          const stem='MOST-Linux-'+version+'-b'+build;
          const packages=[stem+'-amd64.deb',stem+'-x64.tar.gz'];
          const manifest=stem+'.release';
          const names=[manifest,manifest+'.sig',...packages.flatMap(name=>[name,name+'.sha256',name+'.sig'])];
          const assets=new Map(release.assets.filter(known).map(one=>[one.name,one]));
          // Do not offer a partial upload or mix files from different builds.
          if(!names.every(name=>assets.get(name)?.state==='uploaded'&&assets.get(name).size>0))continue;
          if(newest)builds.linux={version,build,base,manifest,packages,date:release.published_at};
          for(const name of packages)remember(assets.get(name).digest,{os,version,build,newest});
          newest=false;
          continue;
        }
        const file=release.assets.find(one=>known(one)&&one.name.endsWith(os==='windows'?'.zip':'.apk'));
        if(!file||file.state!=='uploaded'||!(file.size>0))continue;
        const sum=release.assets.find(one=>known(one)&&one.name===file.name+'.sha256'&&one.state==='uploaded'&&one.size>0);
        if(newest)builds[os]={version,build,date:release.published_at,file:base+file.name,size:Number(file.size)||0,sum:sum&&base+sum.name,
          page:'https://github.com/3mmajestic/MOST-Project/releases/tag/'+release.tag_name};
        // GitHub works this checksum out itself when a file is published.
        remember(file?.digest,{os,version,build,newest});
        newest=false;
      }
    }
  }).catch(()=>{asked=null;sums.clear();missingSum=false}).then(()=>{over=true});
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
  ios:[['Download the IPA. It is unsigned, so it does not open with a tap.','Pobierz plik IPA. Nie ma podpisu, więc nie zainstaluje się po dotknięciu.'],
    ['Sign and install it with your Apple Account, using a tool for installing apps from outside the App Store, for example <a href="https://sidestore.io/" target="_blank" rel="noopener">SideStore</a>. We haven’t tested Flit with it ourselves.','Podpisz go i zainstaluj ze swoim kontem Apple, narzędziem do aplikacji spoza App Store, na przykład <a href="https://sidestore.io/" target="_blank" rel="noopener">SideStore</a>. Sami nie sprawdzaliśmy go jeszcze z Flitem.'],
    ['If the iPhone does not open the app, trust your account in Settings → General → VPN & Device Management, and turn on Developer Mode in Settings → Privacy & Security.','Jeśli iPhone nie chce otworzyć aplikacji, zaufaj swojemu kontu w Ustawienia → Ogólne → VPN i zarządzanie urządzeniem oraz włącz Tryb dewelopera w Ustawienia → Prywatność i ochrona.'],
    ['Open Flit and let it find devices on local networks.','Otwórz Flit i pozwól mu znajdować urządzenia w sieciach lokalnych.'],
    ['Keep Flit on the screen during a transfer: iOS soon stops apps in the background.','W trakcie przesyłania nie wychodź z Flit: iOS szybko zatrzymuje aplikacje w tle.']],
};
const NEEDS={windows:['Windows 10 or 11, 64-bit. No installer: the app runs from its folder.','Windows 10 lub 11, 64-bit. Bez instalatora: aplikacja działa z folderu.'],
  android:['An Android phone on the same Wi-Fi network as your other device.','Telefon z Androidem w tej samej sieci Wi-Fi co drugie urządzenie.'],
  ios:['iOS 15 or newer; tested on one iPhone with iOS 26 or newer. With a free Apple account the signature lasts 7 days, then you have to renew it. The app does not update itself.','iOS 15 lub nowszy; sprawdzony na jednym iPhonie z iOS 26 lub nowszym. Przy bezpłatnym koncie Apple podpis działa 7 dni i trzeba go odnawiać. Aplikacja sama się nie aktualizuje.']};
const LOOK={linux:['sky','laptop'],windows:['mint','computer'],android:['yellow','phone'],ios:['violet','phone'],other:['sky','laptop']};

function drawLinux(){
  const build=builds.linux;
  const log=`<a href="../devlog/linux/" ${T('Linux devlog','Dziennik Linuksa')}></a>`;
  if(!build){
    const status=!over?T('Checking for releases…','Sprawdzam wydania…')
      :asked?T('No Linux build found. Please try GitHub.','Nie znaleziono wydania na Linuksa. Sprawdź na GitHubie.')
      :T('Could not check releases. Please try GitHub.','Nie udało się sprawdzić wydań. Sprawdź na GitHubie.');
    box.innerHTML=`<section class="tile main sky"><h2>Linux</h2><p class="lead" ${status}></p>
      <div class="links">${log}${over?`<a href="${all}">GitHub</a>`:''}</div></section>`;
    return Flit.apply(box);
  }
  const {base,packages,manifest,version,build:number,date}=build;
  box.innerHTML=packages.map((name,i)=>{
    const format=i?'TAR.GZ':'DEB';
    return `<section class="tile main ${i?'mint':'sky'}"><h2>Linux · ${format}</h2>
      <p>${version}, build ${number} · ${day(date)}</p>
      <p ${i?T('Archive for x86-64 Linux.','Archiwum dla Linuksa x86-64.'):T('Package for Debian-based systems (amd64).','Pakiet dla systemów opartych na Debianie (amd64).')}></p>
      <a class="big dl-button" href="${base+name}" download>${icon('received')}<span ${T('Download '+format,'Pobierz '+format)}></span></a>
      <div class="links"><a href="${base+name}.sha256">SHA-256</a>
      <a href="${base+name}.sig" ${T('Package signature','Podpis paczki')}></a></div>
      <div class="links">${i?log+`<a href="${all}" ${T('All builds','Wszystkie wersje')}></a>`
        :`<a href="${base+manifest}">Manifest</a><a href="${base+manifest}.sig" ${T('Manifest signature','Podpis manifestu')}></a>`}</div></section>`;
  }).join('')+`
    <section class="tile article">
      <h2 ${T('Installing','Instalacja')}></h2>
      <p ${T('Linux Mint 21+, Ubuntu 22.04+ or Debian 12+, 64-bit Intel or AMD. Run these commands in the download folder.','Linux Mint 21+, Ubuntu 22.04+ lub Debian 12+, 64-bitowy Intel lub AMD. Wpisz polecenia w folderze z pobraną paczką.')}></p>
      <h3>DEB</h3>
      <p><code>sudo apt install ./${packages[0]}</code></p>
      <p ${T('Start Flit','Uruchom Flit')}></p><code>flit-transfer</code>
      <p ${T('To uninstall','Aby odinstalować')}></p><code>sudo apt remove flit-transfer</code>
      <h3>TAR.GZ</h3>
      <p ${T('Extract the archive and run the program from the extracted folder.','Rozpakuj archiwum i uruchom program z rozpakowanego folderu.')}></p>
      <code>./flit-transfer/most</code>
    </section>
    <section class="tile article">
      <h2 ${T('Updates and network','Aktualizacje i sieć')}></h2>
      <p ${T('Flit tells you about new versions and opens this page. You install updates yourself.','Flit informuje o nowej wersji i otwiera tę stronę. Aktualizację instalujesz samodzielnie.')}></p>
      <p ${T('If your firewall blocks Flit, allow UDP 45873 and TCP 45874 only on your trusted local network.','Jeśli zapora blokuje Flit, zezwól na ruch UDP 45873 i TCP 45874 tylko w zaufanej sieci lokalnej.')}></p>
      <a href="https://github.com/3mmajestic/MOST-Project/blob/main/linux/flit-public-key.pem" ${T('Public key for checking signatures','Klucz publiczny do sprawdzania podpisów')}></a>
    </section>`;
  Flit.apply(box);
}

const installing=os=>`<section class="tile article"><h2 ${T('Installing','Instalacja')}></h2><ol class="steps">${STEPS[os].map(([en,pl])=>`<li><span ${T(en,pl)}></span></li>`).join('')}</ol><p class="end" ${T(...NEEDS[os])}></p></section>`;

function drawPhone(){
  const {version,build,date,size:bytes,file}=IPHONE,[tone,glyph]=LOOK.ios;
  box.innerHTML=`<section class="tile main ${tone}">${icon(glyph,'art ln')}<h2>iPhone</h2><p class="lead">${say('Test version','Wersja testowa')} ${version}, build ${build}<br>${day(date)}, ${size(bytes)}</p>
    <p ${T('It works on a real iPhone, apart from a few bugs we are still fixing.','Działa na prawdziwym iPhonie, oprócz kilku błędów, które jeszcze poprawiamy.')}></p>
    <a class="big dl-button" href="${file}" download>${icon('received')}<span ${T('Download the IPA','Pobierz IPA')}></span></a>
    <div class="links"><a href="${file}.sha256" ${T('SHA-256 checksum','Suma SHA-256')}></a><a href="../devlog/ios/" ${T('iPhone devlog','Dziennik iPhone’a')}></a></div></section>
    ${installing('ios')}`;
  Flit.apply(box);
}

function draw(){
  if(shown==='linux')return drawLinux();
  if(shown==='ios')return drawPhone();
  const os=shown,[tone,glyph]=LOOK[os],art=icon(glyph,'art ln');
  if(os==='other'){
    box.innerHTML=`<section class="tile main later ${tone}">${art}<h2 ${T('Flit for macOS','Flit na macOS')}></h2>
      <p class="lead" ${T('Planned for later. No release date.','W dalszych planach. Bez daty wydania.')}></p>
      <div class="pills"><a class="pill ink" href="../roadmap/" ${T('Roadmap','Plan rozwoju')}></a></div></section>
      <section class="tile article"><h2 ${T('Meanwhile','Tymczasem')}></h2><p ${T('Flit works on Windows, Linux and Android, and there is a test version for iPhone. You can try the interface in the browser.','Flit działa na Windows, Linuksie i Androidzie, a na iPhone’a jest wersja testowa. Wygląd i obsługę możesz wypróbować w przeglądarce.')}></p>
      <div class="pills"><a class="pill inner" href="../demo/" ${T('Open the demo','Otwórz demo')}></a></div></section>`;
    return Flit.apply(box);
  }
  const build=builds[os],title=os==='windows'?'Windows':'Android',scan=os==='android'&&!phone;
  const about=build?`${say('Version','Wersja')} ${build.version}, build ${build.build}<br>${day(build.date)}, ${size(build.size)}`
    :over?say('The newest build could not be loaded here. All builds are on GitHub.','Nie udało się tu wczytać najnowszej wersji. Wszystkie wersje są na GitHubie.')
    :say('Looking for the newest build…','Szukam najnowszej wersji…');
  const waiting=!build&&!over;
  box.innerHTML=`<section class="tile main ${tone}">${scan?`<div class="scan"><img src="../assets/qr-android.svg" width="210" height="210" alt=""><span ${T('Scan it with the phone','Zeskanuj telefonem')}></span></div>`:art}<h2>${title}</h2><p class="lead">${about}</p>
    ${build?`<a class="big dl-button" href="${build.file}" download>${icon('received')}<span ${os==='windows'?T('Download the ZIP','Pobierz ZIP'):T('Download the APK','Pobierz APK')}></span></a>`
      :`<a class="big${waiting?'':' dl-button'}" href="${all}"${waiting?' aria-disabled="true"':' target="_blank" rel="noopener"'}>${icon(waiting?'clock':'out')}<span ${waiting?T('One moment','Chwila'):T('Open the builds on GitHub','Otwórz wersje na GitHubie')}></span></a>`}
    <div class="links">${build&&build.sum?`<a href="${build.sum}" ${T('SHA-256 checksum','Suma SHA-256')}></a>`:''}${build?`<a href="${build.page}" target="_blank" rel="noopener" ${T('Release notes','Opis wersji')}></a>`:''}<a href="${all}" target="_blank" rel="noopener" ${T('All builds','Wszystkie wersje')}></a></div></section>
    ${installing(os)}`;
  Flit.apply(box);
}

// A link to another place on this page, for example download/#from-most
const place=()=>location.hash.length>1&&!chosen()?document.getElementById(location.hash.slice(1)):null;
function show(os,first){
  shown=os;
  for(const tab of tabs){
    const on=tab.dataset.os===os;
    tab.setAttribute('aria-selected',String(on));
    tab.tabIndex=on?0:-1;
  }
  box.setAttribute('aria-labelledby','tab-'+os);
  if(!first||!place())try{history.replaceState(null,'','#'+os)}catch{}
  draw();
  if(os==='windows'||os==='android'||os==='linux')load().then(()=>{if(shown===os)draw()});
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
const chosen=()=>{const os=location.hash.slice(1);return Object.hasOwn(LOOK,os)?os:null};
addEventListener('hashchange',()=>{const os=chosen();if(os&&os!==shown)show(os)});
show(chosen()||(/android/i.test(agent)?'android':/iphone|ipad|ipod/i.test(agent)?'ios':/linux/i.test(agent)&&!/windows|cros/i.test(agent)?'linux':/mac os x|cros/i.test(agent)&&!/windows/i.test(agent)?'other':'windows'),true);

// Checking a downloaded file. It is read here, in the browser, and sent nowhere.
const check=document.getElementById('check'),here=document.getElementById('check-here'),input=document.getElementById('check-file'),answer=document.getElementById('check-answer');
let turn=0;
function tell(kind,glyph,title,text,sum){
  answer.innerHTML=`<div class="verdict ${kind}">${icon(glyph)}<div><b ${T(...title)}></b>${text?`<span ${T(...text)}></span>`:''}${sum?`<code>${sum}</code>`:''}</div></div>`;
  Flit.apply(answer);
}
async function verify(file){
  const mine=++turn;
  if(file.size>300*1048576)return tell('bad','alert',['This is not a Flit build','To nie jest paczka Flit'],['The file is far too large. Choose the ZIP, APK, DEB, TAR.GZ or IPA from this page.','Plik jest o wiele za duży. Wybierz ZIP, APK, DEB, TAR.GZ albo IPA z tej strony.']);
  tell('','clock',['Checking…','Sprawdzam…']);
  let sum;
  try{sum=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',await file.arrayBuffer())),one=>one.toString(16).padStart(2,'0')).join('')}
  catch{
    if(mine===turn)tell('bad','alert',['The file could not be read','Nie udało się odczytać pliku'],['Check that the download has finished, then choose it again.','Sprawdź, czy pobieranie się skończyło, i wybierz plik jeszcze raz.']);
    return;
  }
  if(mine!==turn)return;
  if(sum===IPHONE.sum)return tell('good','check',['It matches','Zgadza się'],
    [`This is Flit for iPhone ${IPHONE.version}, build ${IPHONE.build}, exactly as published on this page.`,`To Flit (iPhone) ${IPHONE.version}, build ${IPHONE.build}, dokładnie taki jak na tej stronie.`],sum);
  await load();
  if(mine!==turn)return;
  const found=sums.get(sum);
  if(found){
    const os=found.os==='linux'?'Linux':found.os==='windows'?'Windows':'Android',what=`${found.version}, build ${found.build}`,now=builds[found.os];
    const old=!found.newest&&now;
    tell(old?'':'good',old?'info':'check',old?['It matches, but it is an older version','Zgadza się, ale to starsza wersja']:['It matches','Zgadza się'],
      [`This is Flit for ${os} ${what}, exactly as published on GitHub.${old?` The newest one is ${now.version}.`:''}`,`To Flit (${os}) ${what}, dokładnie taki jak na GitHubie.${old?` Najnowsza to ${now.version}.`:''}`],sum);
  }else if(missingSum||!sums.size)tell('','info',['Could not verify this file','Nie udało się potwierdzić zgodności pliku'],
    [(missingSum?'Some checksums are unavailable.':'GitHub did not respond. Try again shortly.')+' Before opening the file, compare the SHA-256 below with the .sha256 file for the same build on GitHub. If they differ, do not open it.',
      (missingSum?'Brakuje sum kontrolnych.':'GitHub nie odpowiedział. Spróbuj za chwilę.')+' Przed otwarciem pliku porównaj poniższą sumę SHA-256 z plikiem .sha256 tej samej wersji i kompilacji na GitHubie. Jeśli sumy się różnią, nie otwieraj pobranego pliku.'],sum);
  else tell('bad','alert',['It does not match','Nie pasuje'],
    ['No published version has this checksum. Do not run this file, download it again from this page. Choose the whole ZIP, APK, DEB, TAR.GZ or IPA, not a file taken out of it. Old versions that are no longer published are not recognised.',
      'Żadna opublikowana wersja nie ma takiej sumy. Nie uruchamiaj tego pliku i pobierz go jeszcze raz z tej strony. Wybierz cały ZIP, APK, DEB, TAR.GZ albo IPA, a nie plik z jego środka. Starych wersji, których już nie publikujemy, strona nie rozpozna.'],sum);
}
if(here&&window.crypto&&crypto.subtle){
  here.hidden=false;
  input.addEventListener('change',()=>{
    if(input.files[0])verify(input.files[0]);
    input.value='';
  });
  const files=event=>event.dataTransfer&&[...event.dataTransfer.types].includes('Files');
  for(const name of ['dragenter','dragover'])check.addEventListener(name,event=>{if(files(event)){event.preventDefault();check.classList.add('over')}});
  check.addEventListener('dragleave',event=>{if(!check.contains(event.relatedTarget))check.classList.remove('over')});
  check.addEventListener('drop',event=>{
    if(!files(event))return;
    event.preventDefault();
    check.classList.remove('over');
    if(event.dataTransfer.files[0])verify(event.dataTransfer.files[0]);
  });
}
})();
