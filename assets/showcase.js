(() => {
'use strict'
const $ = s => document.querySelector(s)
const app = $('#app'), demo = document.body.classList.contains('demo')
const viewport=document.createElement('div')
app.appendChild(viewport)
const reduce = matchMedia('(prefers-reduced-motion: reduce)')
const phoneQuery=matchMedia('(max-width: 760px), (pointer: coarse) and (max-height: 540px)')
let mobile=phoneQuery.matches
const WORD='<svg role="img" aria-label="Flit" style="height:.8em;width:auto;display:block" viewBox="0 0 122.5 72.5"><path fill="currentColor" d="M6.9 72.5L6.9 17.6Q6.9 11.3 9 7.6Q11.2 3.9 15.1 2.2Q19 0.5 24.3 0.5L30.5 0.5L30.5 12L26.4 12Q23.2 12 21.8 13.3Q20.4 14.5 20.4 17.6L20.4 72.5ZM0 33.4L0 22.1L31.3 22.1L31.3 33.4ZM40.2 72.5L40.2 0.5L53.7 0.5L53.7 72.5ZM65.4 72.5L65.4 22.1L78.9 22.1L78.9 72.5ZM113.3 72.5Q108 72.5 104.1 70.8Q100.1 69.2 97.9 65.3Q95.7 61.5 95.7 54.8L95.7 33.4L87.1 33.4L87.1 22.1L95.7 22.1L97.2 8.4L109.2 8.4L109.2 22.1L122.5 22.1L122.5 33.4L109.2 33.4L109.2 55Q109.2 58.4 110.7 59.7Q112.2 61 115.8 61L122.4 61L122.4 72.5Z"/><circle cx="72.2" cy="7.8" r="7.8" fill="#ff793d"/></svg>'
const deviceDefault=()=>mobile?'Flit-Android':'Flit-PC'
const systemLight = matchMedia('(prefers-color-scheme: light)')
let lang = navigator.language.startsWith('pl') ? 'pl' : 'en'
try { const stored = localStorage.getItem('most-language'); if (['pl','en'].includes(stored)) lang = stored } catch {}
const t = (pl,en) => lang === 'pl' ? pl : en
const esc = s => String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
const svg = (name,cls='ic') => `<svg class="${cls}" aria-hidden="true"><use href="#${name}"/></svg>`
const icon = name => svg('i-'+name)
const button = (action,body,cls='',attrs='')=>`<button type="button" class="${cls}" data-action="${action}" ${attrs}>${body}</button>`
const solo = (act,i,label)=>button(act,icon(i),'',`aria-label="${label}" title="${label}"`)
const primary = (act,label,i='')=>button(act,(i?icon(i):'')+label,'primary')
const ghost = (act,label)=>button(act,label,'ghost')
const picture = i => svg(i===1?'computer':'laptop','hardware')
const waves = $('#waves').innerHTML
const files = [['Tatry.jpg',4.8],['Dokument.pdf',2.4],['Archiwum.zip',12],['Film.mp4',128]]
const peers = [['Laptop','Wi-Fi',24],['Desktop','Ethernet',32],['Laptop Pro','Ethernet',28]]
const choices = ()=>files.filter((f,i)=>selected.includes(i))
const size = ()=>choices().reduce((s,f)=>s+f[1],0)
const number = n=>n.toFixed(1).replace('.',t(',','.'))
const fileNames = ()=>choices().map(f=>f[0]).join(', ')
let page, modal, selected, peer, online, prefs, theme, name, localOK, remoteOK, mismatch, code
let deadline, phaseStart, duration, percent, incoming, log, past, notice, focusReturn
let step=0, elapsed=0, playing=!reduce.matches, visible=true, last=0, lastPaint=0
let motionPaused=false
// Demo only: a dropped connection and resuming where it stopped.
let resumeFrom=0, dropped=0
function reset(){
  page='send'; modal=''; selected=[]; peer=0; online=true
  prefs=[true,true,true,true,!reduce.matches,true];theme='dark';name=deviceDefault()
  localOK=remoteOK=mismatch=incoming=false;code='';deadline=percent=phaseStart=0;duration=5000
  log=[];past=[];notice=null
}
reset()
function add(pl,en){
  if(!demo)return
  log.unshift([new Date().toLocaleTimeString(),pl,en]);log.length=Math.min(40,log.length)
  $('#announce').textContent=t(pl,en);renderLog()
}
function renderLog(){
  if(!demo)return
  $('#log').innerHTML=log.map(([when,pl,en])=>`<li><time>${esc(when)}</time>${esc(t(pl,en))}</li>`).join('') || `<li>${t('Czekam na pierwszą czynność.','Waiting for your first action.')}</li>`
}
function switchPic(on){return `<span aria-hidden="true" class="switch ${on?'on':''}"></span>`}
function sidebar(){
  const tabs=[['send','Wyślij','Send'],['receive','Odbierz','Receive'],['history','Historia','History'],['bolt','Szybki zrzut','Quick drop'],['settings','Ustawienia','Settings']]
  return `<aside>
    ${button('welcome',svg('logo')+'<b>'+WORD+'</b>','winbrand',`aria-label="${t('Powitanie','Welcome')}"`)}
    ${tabs.map(([id,p,e])=>button(id,icon(id)+t(p,e),'tab '+(page===id?'active ':'')+(id==='bolt'?'push quick-tab':''),page===id?'aria-current="page"':'')).join('')}
    <div class="mine"><small>${t('TO URZĄDZENIE','THIS DEVICE')}</small><div class="person">${icon('pc')}<div><b>${esc(name)}</b><span>192.168.1.10</span></div></div></div>
  </aside>`
}
function title(s,p,extra=''){return `<div class="title"><div><h2>${s}</h2><p>${p}</p></div>${extra}</div>`}
function devices(quick=false){
  return peers.slice(0,demo?3:2).map(([label,conn,ip],i)=>button((quick?'fast':'peer')+i,
    picture(i)+`<div><b>${label}</b><span>Windows · ${conn}</span><span>192.168.1.${ip}</span></div>`+icon('right'),
    'device '+(!demo && step===1 && i===0?'chosen':''))).join('')
}
function discovery(){return button('discover',t(online?'Wykrywanie włączone':'Wykrywanie wyłączone',online?'Discovery on':'Discovery off')+switchPic(online),'avail '+(online?'':'off'),`role="switch" aria-checked="${online}"`)}
function phoneShell(){
  const tabs=[['receive','Odbierz','Receive'],['send','Wyślij','Send'],['settings','Ustawienia','Settings']]
  const active=page==='history'?'settings':page
  const nav=tabs.map(([id,pl,en])=>button(id,icon(id)+t(pl,en),'phone-tab',active===id?'aria-current="page"':'')).join('')
  const brand=button('welcome',svg('logo')+'<b>'+WORD+'</b>','phone-brand')
  const history=button('history',icon('history')+t('Historia transferów','Transfer history')+icon('right'),'phone-history')
  const content=page==='settings'?history+settings():page==='history'?historyView():home()
  const tools=page==='settings'?solo('theme',isLight()?'moon':'sun',t('Zmień motyw','Change theme')):discovery()
  return `<div class="shell phone" ${modal?'inert':''}>
    <div class="phone-head">${brand}${tools}</div>
    <div class="phone-body" data-page="${page}">${prefs[4]?waves:''}${content}</div>
    <div class="phone-nav">${nav}</div>
  </div>`
}
function home(){
  const sending=page==='send'
  let status=mobile?'':discovery()
  let heading=sending?title(t('Wyślij pliki','Send files'),t('Wybierz plik i urządzenie w tej samej sieci.','Choose a file and a device on your network.'),status)
    :title(t('Odbierz pliki','Receive files'),t('Sprawdź, kto chce Ci wysłać plik.','Check who wants to send you a file.'),status)
  let body
  if(!sending)body=(mobile?'<svg class="phone-art" viewBox="0 0 42 60" fill="none" stroke="currentColor" stroke-width="3"><rect x="5" y="2" width="32" height="56" rx="7"/><path d="M16 7h10M16 52h10"/></svg>':picture(1))+`<h3>${online?t('Czekam na plik','Waiting for a file'):t('Wykrywanie wyłączone','Discovery off')}</h3><p>${esc(name)} · 192.168.1.10</p>`+
    (online?primary('incoming',t('Symuluj odbiór','Simulate incoming file'),'receive'):primary('discover',t('Włącz wykrywanie','Enable discovery'),'wifi'))
  else if(!selected.length)body=svg('folderPic','folderPic')+`<h3>${mobile?t('Pliki z telefonu','Files from your phone'):t('Przeciągnij pliki tutaj','Drop files here')}</h3><p>${t('Kolejka plików · symulacja','File queue · simulation')}</p>`+primary('pick',t('Wybierz pliki','Choose files'),'plus')
  else body=`<div class="picked">${icon('file')}<b>${fileNames()}</b></div><p>${number(size())} MiB · ${t('Wybierz urządzenie poniżej','Choose a device below')}</p>
    ${selected.length>1?'<p>'+t('W aplikacji pliki są wysyłane po kolei.','The app sends queued files one at a time.')+'</p>':''}
    <div class="row">${ghost('pick',t('Zmień wybór','Edit selection'))}${ghost('remove',t('Usuń','Remove'))}</div>`
  return heading+`<div class="drop">${prefs[4]&&!mobile?waves:''}<div class="center">${body}</div></div>
  <div class="near"><h3>${t('Urządzenia w pobliżu','Nearby devices')}</h3>${button('refresh',icon('reload')+t('Odśwież','Refresh'))}</div>
  ${notice?'<p class="note" role="status">'+t(...notice)+'</p>':''}
  <div class="devices">${online?devices():primary('discover',t('Włącz wykrywanie','Enable discovery'),'wifi')}</div>`
}
function settings(){
  const options=[['Wykrywanie przy starcie','Discovery on startup'],['Po zamknięciu pozostaw w zasobniku','Minimize to tray on close'],['Powiadomienia Windows','Windows notifications'],['Dźwięki powiadomień','Notification sounds'],['Animowane fale','Animated waves'],['Historia transferów','Transfer history']]
  if(mobile)options[2]=['Powiadomienia o transferze','Transfer notifications']
  let rows=options.map(([p,e],i)=>mobile&&i===1?'':`<div class="setting">${t(p,e)}${button('opt'+i,switchPic(prefs[i]),'',`role="switch" aria-label="${t(p,e)}" aria-checked="${prefs[i]}"`)}</div>`).join('')
  return title(t('Ustawienia','Settings'),t('Zmiany dotyczą wyłącznie symulacji w tej karcie.','These settings only affect the simulation in this tab.'))+
  `<div class="rows"><label class="setting">${t('Nazwa urządzenia','Device name')}<input id="name" maxlength="24" value="${esc(name)}"></label>${rows}
  <div class="setting">${t('Folder pobierania','Download folder')}${button('destination',t('Pytaj przy odbiorze','Ask on receipt'))}</div>
  <div class="setting">${t('Język aplikacji','App language')}${button('lang',t('Polski','English'))}</div>
  <label class="setting">${t('Motyw','Theme')}<select id="theme">${[['dark','Ciemny','Dark'],['light','Jasny','Light'],['auto','Systemowy','System']].map(([key,p,e])=>`<option value="${key}" ${key===theme?'selected':''}>${t(p,e)}</option>`).join('')}</select></label>
  <div class="setting">${t('Zaufane urządzenia','Trusted devices')}${button('trusted',t('Zarządzaj','Manage'))}</div></div>`
}
function historyView(){
  return title(t('Historia','History'),t('Tylko transfery z tej symulacji.','Only transfers from this simulation.'))+
    (past.length?`<div class="rows">${past.map(([names,who,inc])=>`<div class="setting"><div><b>${names}</b><small>${inc?t('Odebrano od','Received from'):t('Wysłano do','Sent to')} · ${who}</small></div>${icon('tick')}</div>`).join('')}</div>${ghost('clear',t('Wyczyść historię','Clear history'))}`:
    `<div class="blank">${icon('history')}<p>${prefs[5]?t('Brak zakończonych transferów','No completed transfers'):t('Zapisywanie historii jest wyłączone','History is off')}</p></div>`)
}
function tool(){
  return `<div class="tool">${solo('theme',isLight()?'moon':'sun',t('Zmień motyw','Change theme'))}${button('lang',lang.toUpperCase(),'',`aria-label="${t('Switch to English','Zmień na polski')}"`)}
  ${demo?solo('welcome','info',t('Pokaż powitanie','Show welcome')):`<span class="win">${icon('min')+icon('max')+icon('close')}</span>`}</div>`
}
function isLight(){return theme==='light'||(theme==='auto'&&systemLight.matches)}

function dialog(){
  let body='', label=''
  const row=content=>'<div class="row">'+content+'</div>'
  const h=s=>{label=s;return '<h3>'+s+'</h3>'}
  const p=s=>'<p>'+s+'</p>'
  const dismiss=ghost('dismiss',t('Anuluj','Cancel'))
  if(modal==='pick'){
    body=h(t('Wybierz przykładowe pliki','Choose sample files'))+p(t('Demo używa wyłącznie wirtualnych plików.','The demo only uses virtual files.'))+
      '<div class="samples">'+files.map(([s,n],i)=>button('file'+i,icon('file')+`<span>${s}</span>${number(n)} MiB`+icon(selected.includes(i)?'tick':'plus'),'sample',`aria-pressed="${selected.includes(i)}"`)).join('')+'</div>'+
      row(dismiss+button('choose',t('Wybierz','Choose')+' ('+selected.length+')','primary',selected.length?'':'disabled'))
  }else if(modal==='quick'){
    body=icon('bolt')+h(t('Szybki zrzut','Quick drop'))+p(t('Wybierz odbiorcę pliku Tatry.jpg lub upuść plik na jego karcie. Demo korzysta z przykładu.','Choose a recipient for Tatry.jpg or drop on a device. The demo uses a sample.'))+
      (online?'<div class="samples">'+devices(true)+'</div>':row(primary('discover',t('Włącz wykrywanie','Enable discovery'))))
  }else if(modal==='verify'){
    const other=mismatch?code.slice(0,-1)+(code.endsWith('A')?'B':'A'):code
    const blocked=mismatch?'disabled':''
    body=picture(peer)+h(t('Potwierdź połączenie','Verify connection'))+p(esc(name)+' ↔ '+peers[peer][0])+
      `<b class="code">${code}</b>`+(demo?`<b class="code ${mismatch?'warn':''}">${other}</b>`:'')+
      p(mismatch?'<span class="warn">'+t('Kody różnią się. Odrzuć połączenie.','Codes differ. Reject this connection.')+'</span>':t('Porównaj cały kod na obu ekranach.','Compare the entire code on both screens.'))+
      (demo?`<label class="remember"><input id="mismatch" type="checkbox" ${mismatch?'checked':''} ${localOK||remoteOK?'disabled':''}>${t('Symuluj różne kody','Simulate different codes')}</label>
      <p>${t('Pozostało','Remaining')} <b id="timer">${Math.max(0,Math.ceil((deadline-Date.now())/1000))}</b> s · ${Number(localOK)+Number(remoteOK)}/2</p>`+
      row(button('local',(localOK?'✓ ':'')+t('Akceptuj tutaj','Approve here'),'primary',localOK?'disabled':blocked)+button('remote',(remoteOK?'✓ ':'')+t('Akceptuj na drugim','Approve on peer'),'primary',remoteOK?'disabled':blocked))+
      button('dismiss',t('Odrzuć połączenie','Reject connection'),'link'):
      row(ghost('dismiss',t('Odrzuć','Reject'))+primary('confirm',t('Kody są identyczne','Codes match'),'tick')))
  }else if(modal==='offer'){
    body=svg('folderPic','large')+h(incoming?t('Odebrać plik?','Receive file?'):t('Decyzja odbiorcy','Receiver approval'))+p(fileNames()+' · '+number(size())+' MiB')+
      p(incoming?peers[peer][0]+t(' chce wysłać Ci plik.',' wants to send you a file.'):t('Teraz działasz jako odbiorca na urządzeniu ','Now acting as the recipient on ')+peers[peer][0]+'.')+
      row(ghost('dismiss',t('Odrzuć','Decline'))+primary('accept',t('Akceptuj','Accept'),'tick'))
  }else if(modal==='transfer'||modal==='done'){
    const done=modal==='done'
    body=svg(done?'i-tick':'i-file','large')+h(done?t('Symulacja zakończona','Simulation complete'):t('Symulacja transferu','Simulated transfer'))+p(fileNames()+' · '+peers[peer][0])+
      `<div class="bar"><div style="width:${percent}%"></div></div><div class="reading">${percent}%</div><p id="rate">${stats()}</p>`+
      (done?p(t('Pliki pozostały na Twoim urządzeniu.','No files left your device.')):'')+
      (done&&resumeFrom?p(t('Wznowiono od '+resumeFrom+'%. SHA-256 sprawdziło cały plik.','Resumed at '+resumeFrom+'%. SHA-256 checked the whole file.')):'')+
      row(done?primary('dismiss',t('Gotowe','Done')):dismiss+(demo&&!resumeFrom?ghost('drop',t('Symuluj zerwanie','Simulate a drop')):''))
  }else if(modal==='dropped'){
    body=svg('i-file','large')+h(t('Połączenie przerwane','Connection dropped'))+p(fileNames()+' · '+peers[peer][0])+
      `<div class="bar"><div style="width:${dropped}%"></div></div><div class="reading">${dropped}%</div>`+
      p(t('Odbiorca zachował odebraną część na 24 godziny. Wyślij ten sam plik ponownie, a transfer ruszy od miejsca przerwania.',
        'The recipient kept the received part for 24 hours. Send the same file again and the transfer continues where it stopped.'))+
      row(ghost('dismiss',t('Zamknij','Close'))+primary('resume',t('Wyślij ponownie','Send again'),'send'))
  }else if(modal==='welcome'){
    body=svg('logo','large')+h(t('Witaj we Flit.','Welcome to Flit.'))+p(t('Różne urządzenia. Jedno połączenie.','Different devices. One connection.'))+p(t('Aplikacja Flit podczas wykrywania udostępnia nazwę urządzenia i adres IP w sieci lokalnej. Tutaj urządzenia są wirtualne.','Flit discovery shares your device name and IP on the local network. Here the devices are virtual.'))+
      row(ghost('skip',t('Bez wykrywania','Skip discovery'))+primary('start',t('Włącz i rozpocznij','Enable and start')))
  }else if(modal==='trusted'||modal==='destination'){
    body=icon('info')+h(modal==='trusted'?t('Zaufane urządzenia','Trusted devices'):t('Folder pobierania','Download folder'))+
      p(modal==='trusted'?t('To planowana funkcja. W demie każda sesja wymaga porównania kodu.','This feature is planned. Each demo session requires code verification.'):t('Wybór folderu odbywa się w aplikacji Flit. Demo niczego nie zapisuje na dysku.','Choose a folder in the Flit app. This demo does not save files to disk.'))+row(primary('dismiss','OK'))
  }
  return `<div class="shade ${demo?'demo-dialog':''}"><div role="dialog" aria-modal="true" aria-label="${label}" tabindex="-1" class="dialog">${button('dismiss',icon('close'),'exit',`aria-label="${t('Zamknij','Close')}"`)}${body}</div></div>`
}
function stats(){
  const sum=size()
  return number(sum*percent/100)+' / '+number(sum)+' MiB · '+number(sum*1000/duration)+' MiB/s · '+Math.ceil(duration*(100-percent)/100000)+' s'+
    (resumeFrom?' · '+t('wznowiono od '+resumeFrom+'%','resumed at '+resumeFrom+'%'):'')
}
function render(animate=true,focusId=''){
  app.classList.toggle('light',isLight())
  app.classList.toggle('paused',!demo&&!playing)
  app.classList.toggle('animate',animate)
  app.classList.toggle('phone-mode',mobile)
  const previous=mobile&&app.querySelector('.phone-body')
  const offset=previous&&previous.dataset.page===page?previous.scrollTop:0
  viewport.innerHTML=mobile?phoneShell()+(modal?dialog():''):`<div class="shell" ${modal?'inert':''}>${sidebar()}<div class="desk">
    ${tool()}${page==='settings'?settings():page==='history'?historyView():home()}
    <div class="foot"><span>${icon('shield')}${t('Transfer lokalny · bez chmury','Local transfer · no cloud')}</span><span>GUI 2.0 · ${t('Symulacja','Simulation')}</span></div>
    </div></div>${modal?dialog():''}`
  if(mobile)app.querySelector('.phone-body').scrollTop=offset
  if(demo){
    const focus=focusId&&app.querySelector(`[data-action="${focusId}"]:not(:disabled)`)
    if(focus&&!focus.closest('[inert]'))focus.focus({preventScroll:true})
    else if(modal)app.querySelector('.dialog').focus({preventScroll:true})
  }else pointer()
}
function startCheck(i){
  if(!online)return
  peer=i;modal='verify';deadline=Date.now()+90000;localOK=remoteOK=mismatch=false
  const bytes=crypto.getRandomValues(new Uint8Array(8))
  code=Array.from(bytes,b=>b.toString(16).padStart(2,'0')).join('').toUpperCase().match(/.{4}/g).join(' ')
  add('Połączono przez TCP z '+peers[peer][0]+' · symulacja','TCP connected to '+peers[peer][0]+' · simulation')
}
function close(){
  if(modal==='pick')selected=backup
  if(['verify','offer','transfer'].includes(modal)){
    notice=modal==='transfer'?['Anulowano transfer.','Transfer cancelled.']:['Odrzucono prośbę.','Request declined.'];add(...notice)
  }
  if(modal==='dropped'){notice=['Odebrana część czeka 24 godziny.','The received part is kept for 24 hours.'];add(...notice)}
  resumeFrom=dropped=0
  if(modal==='done'||incoming)selected=[]
  incoming=false;modal=''
}
let backup=[],waitingPeer=null
function action(id){
  const before=modal
  if(!modal)focusReturn=id
  notice=null
  if(['send','receive','settings','history'].includes(id)){page=id;incoming=false}
  else if(['welcome','trusted','destination'].includes(id))modal=id
  else if(id==='dismiss')close()
  else if(id==='bolt')modal='quick'
  else if(id==='lang'){language(lang==='pl'?'en':'pl');return}
  else if(id==='theme')theme=isLight()?'dark':'light'
  else if(id==='start'||id==='skip'){online=prefs[0]=id==='start';modal='';page='send'}
  else if(id==='discover'){online=!online;add(online?'Wykrywanie włączone':'Wykrywanie wyłączone',online?'Discovery on':'Discovery off')}
  else if(id==='refresh'){notice=online?['Znaleziono 3 wirtualne urządzenia.','Found 3 virtual devices.']:['Wykrywanie jest wyłączone.','Discovery is off.'];add(...notice)}
  else if(id==='remove')selected=[]
  else if(id==='pick'){backup=[...selected];waitingPeer=null;modal='pick'}
  else if(id.startsWith('file')){
    const i=+id.at(-1);selected=selected.includes(i)?selected.filter(x=>x!==i):[...selected,i]
  }else if(id==='choose'&&selected.length){
    modal='';add('Wybrano '+fileNames(),'Selected '+fileNames())
    if(waitingPeer!==null)startCheck(waitingPeer)
  }else if(id.startsWith('peer')){
    const i=+id.at(-1)
    if(page==='receive'){incoming=true;selected=[0];startCheck(i)}
    else if(selected.length)startCheck(i)
    else{backup=[];waitingPeer=i;modal='pick'}
  }else if(id.startsWith('fast')||id==='incoming'){
    selected=[0];incoming=id==='incoming';page=incoming?'receive':'send';startCheck(incoming?0:+id.at(-1))
  }else if(id==='local'||id==='remote'){
    if(Date.now()>=deadline){expire();return}
    if(mismatch||modal!=='verify')return
    if(id==='local')localOK=true;else remoteOK=true
    add(id==='local'?'Akceptacja lokalna':'Akceptacja zdalna',id==='local'?'Local approval':'Peer approval')
    if(localOK&&remoteOK)modal='offer'
  }else if(id==='accept'&&modal==='offer'){
    modal='transfer';phaseStart=performance.now();duration=Math.min(9000,3200+size()*95);percent=0;resumeFrom=0
    add('Rozpoczęto symulację transferu.','Transfer simulation started.')
  }else if(id==='drop'&&modal==='transfer'){
    dropped=Math.max(1,percent);modal='dropped'
    add('Połączenie przerwane przy '+dropped+'%. Zachowano odebraną część.','Connection dropped at '+dropped+'%. The received part was kept.')
  }else if(id==='resume'&&modal==='dropped'){
    resumeFrom=dropped;modal='transfer';percent=dropped
    phaseStart=performance.now()-duration*dropped/100
    add('Wznowiono od '+dropped+'%.','Resumed at '+dropped+'%.')
  }else if(id.startsWith('opt')){
    const i=+id.at(-1);prefs[i]=!prefs[i]
  }else if(id==='clear')past=[]
  render(before!==modal||['send','receive','settings','history','refresh'].includes(id),before&&!modal?focusReturn:id)
}
function expire(){
  modal='';if(incoming)selected=[];incoming=false
  notice=['Minęło 90 sekund. Połącz się ponownie.','90 seconds elapsed. Connect again.'];add(...notice);render()
}
function updateBar(){
  $('.bar div').style.width=percent+'%'
  $('.reading').textContent=percent+'%'
  $('#rate').textContent=stats()
}
function demoTick(){
  if(modal==='verify'){
    const left=Math.ceil((deadline-Date.now())/1000)
    if(left<=0)expire();else $('#timer').textContent=left
  }else if(modal==='transfer'){
    percent=Math.min(100,Math.floor((performance.now()-phaseStart)*100/duration))
    if(percent===100){
      modal='done'
      if(prefs[5]){past.unshift([fileNames(),peers[peer][0],incoming]);past.length=Math.min(40,past.length)}
      add('Zakończono symulację.','Simulation complete.');render()
    }else updateBar()
  }
}

// The homepage is a deterministic, pausable tour. No demo events run here.
const scenes=[['Wybierz plik','Choose a file'],['Wskaż urządzenie','Select a device'],['Porównaj kody','Compare codes'],['Prześlij plik','Transfer the file'],['Gotowe','All done']]
const times=[4150,3200,4150,4550,2900]
let cursor
function pointer(){
  if(!cursor){
    cursor=document.createElement('span');cursor.className='cursor'
    cursor.innerHTML='<svg viewBox="0 0 32 32"><path d="M3 2 28 17 16 19 10 29Z" fill="#faf8f2" stroke="#1b1b1c" stroke-width="2" stroke-linejoin="round"/></svg>'
  }
  if(!cursor.isConnected)app.appendChild(cursor)
  const target=app.querySelector('[data-action="'+['pick','peer0','confirm','dismiss','dismiss'][step]+'"]:not(.exit)')
  cursor.style.opacity=step>=3||reduce.matches?'0':'1'
  if(!target)return
  const to=target.getBoundingClientRect(), box=app.getBoundingClientRect()
  cursor.style.left=(to.left-box.left+to.width*.68)+'px'
  cursor.style.top=(to.top-box.top+to.height*.65)+'px'
}
function controls(){
  const btn=$('#play')
  btn.innerHTML=playing?'Ⅱ':'▶'
  btn.setAttribute('aria-label',playing?t('Wstrzymaj pokaz','Pause tour'):t('Odtwórz pokaz','Play tour'))
  $('#caption').textContent=t(...scenes[step])
  $('#counter').textContent='0'+(step+1)+' / 05'
  $('#prev').setAttribute('aria-label',t('Poprzedni krok','Previous step'))
  $('#next').setAttribute('aria-label',t('Następny krok','Next step'))
  $('#steps').innerHTML=scenes.map((labels,i)=>`<button aria-label="${t(...labels)}" data-step="${i}" aria-current="${step===i}"></button>`).join('')
}
function scene(i,animate=true){
  step=(i+scenes.length)%scenes.length;elapsed=0
  selected=step===0?[]:[0];peer=0;code='A49C 702B D318 E6F1'
  modal=['','','verify','transfer','done'][step]
  percent=step===4?100:step===3&&!playing?54:0;duration=times[3]
  if(percent===54)elapsed=(duration-320)*.54
  render(animate&&playing);controls()
}
function pause(value){
  playing=!value;last=0
  app.classList.toggle('paused',!playing)
  controls()
}
function manual(i){pause(true);scene(i,false)}
function tick(now){
  const delta=last?Math.min(100,now-last):0
  last=now
  if(playing&&visible&&!document.hidden){
    elapsed+=delta
    if(step<3)cursor.classList.toggle('click',elapsed>times[step]-570)
    if(step===3&&now-lastPaint>70){
      lastPaint=now
      percent=Math.min(100,Math.round(elapsed*100/(duration-320)));updateBar()
    }
    if(elapsed>=times[step])scene(step+1)
  }
  requestAnimationFrame(tick)
}
function updateMotion(){
  const motion=$('#motion-toggle')
  motion.textContent=motionPaused?t('Wznów tło','Resume background'):t('Zatrzymaj tło','Pause background')
  motion.setAttribute('aria-pressed',String(motionPaused))
  document.body.classList.toggle('motion-paused',motionPaused)
}
function language(value){
  lang=value
  document.documentElement.lang=lang
  document.querySelectorAll('[data-pl][data-en]').forEach(n=>{n.textContent=n.dataset[lang]})
  document.title=demo?t('Flit - Interaktywne demo GUI 2.0','Flit - Interactive GUI 2.0 demo'):t('Flit - Pliki. Bez granic.','Flit - Files. Without borders.')
  $('#lang').textContent=t('EN','PL')
  try{localStorage.setItem('most-language',lang)}catch{}
  updateMotion();render(false);renderLog()
  if(!demo)controls()
}
$('#lang').onclick=()=>language(lang==='pl'?'en':'pl')
$('#motion-toggle').onclick=()=>{motionPaused=!motionPaused;updateMotion()}
const meter=$('.scroll-meter')
function scrollMeter(){meter.style.width=100*scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight)+'%'}
window.addEventListener('scroll',scrollMeter,{passive:true})
function setPhoneView(enabled){
  if(demo&&$('#preview-phone'))$('#preview-phone').setAttribute('aria-pressed',String(enabled))
  const useDefault=name===deviceDefault()
  mobile=enabled
  if(useDefault)name=deviceDefault()
  render(false)
}
phoneQuery.addEventListener('change',()=>setPhoneView(phoneQuery.matches))
if(demo&&$('#preview-phone'))$('#preview-phone').onclick=()=>setPhoneView(!mobile)
window.addEventListener('resize',()=>{scrollMeter();if(!demo)pointer()})
if(demo){
  app.addEventListener('click',event=>{
    const target=event.target.closest('button[data-action]')
    if(target&&!target.disabled&&!target.closest('[inert]'))action(target.dataset.action)
  })
  app.addEventListener('input',event=>{
    if(event.target.id==='name'){
      name=event.target.value.trim().slice(0,24)||deviceDefault()
      if(!mobile) $('.person b').textContent=name
    }
  })
  app.addEventListener('change',event=>{
    if(event.target.id==='mismatch'){mismatch=event.target.checked;render(false);$('#mismatch').focus({preventScroll:true})}
    if(event.target.id==='theme'){theme=event.target.value;app.classList.toggle('light',isLight())}
  })
  document.addEventListener('keydown',event=>{
    if(!modal)return
    if(event.key==='Escape'){action('dismiss');return}
    if(event.key!=='Tab')return
    const list=[...app.querySelectorAll('.dialog button:enabled,.dialog input:enabled')]
    const first=list[0],end=list.at(-1)
    if(event.shiftKey&&[first,$('.dialog')].includes(document.activeElement)){event.preventDefault();end.focus()}
    else if(!event.shiftKey&&document.activeElement===end){event.preventDefault();first.focus()}
  })
  window.addEventListener('dragover',e=>e.preventDefault())
  window.addEventListener('drop',e=>{
    e.preventDefault()
    const hit=e.target.closest('[data-action^="fast"]')
    if(modal==='quick'&&hit)action(hit.dataset.action)
    else if(!modal&&page==='send'&&e.target.closest('.drop')){
      selected=[0];notice=['Użyto przykładu Tatry.jpg. Nie odczytano Twojego pliku.','Using sample Tatry.jpg. Your file was not read.'];add(...notice);render()
    }
  })
  systemLight.addEventListener('change',()=>app.classList.toggle('light',isLight()))
  $('#reset').onclick=()=>{reset();add('Rozpoczęto od nowa.','Demo reset.');render()}
  setInterval(demoTick,100)
}else{
  $('#play').onclick=()=>pause(playing)
  $('#prev').onclick=()=>manual(step-1)
  $('#next').onclick=()=>manual(step+1)
  $('#steps').onclick=e=>{const target=e.target.closest('[data-step]');if(target)manual(+target.dataset.step)}
  reduce.addEventListener('change',()=>{if(reduce.matches)pause(true)})
  if('IntersectionObserver' in window)new IntersectionObserver(([entry])=>{visible=entry.isIntersecting}).observe(app)
  requestAnimationFrame(tick)
}
language(lang);scrollMeter()
})()
