(() => {
  const $ = id => document.querySelector(id)
  const phone = $('#phone')
  let pl = navigator.language.startsWith('pl')
  try { const l=localStorage.getItem('most-language'); if(l) pl=l==='pl' } catch {}
  let tab='send', phase='', file=false, enabled=true, light=false, peer='Laptop', tick, percent=0
  const t=(p,e)=>pl?p:e
  const icon=n=>`<svg aria-hidden="true"><use href="#${n}"/></svg>`
  const btn=(id,label,cls='')=>`<button data-action="${id}" class="${cls}">${label}</button>`
  function render(focus=false){
    document.documentElement.lang=pl?'pl':'en'
    $('#peer').textContent=peer
    $('#lang').textContent=pl?'EN':'PL'
    $('h1').textContent=t('MOST na telefonie.','MOST on your phone.')
    $('#lead').textContent=t('Wybierz przykładowy plik i komputer. To symulacja bez dostępu do plików, aparatu i sieci lokalnej.','Pick a sample file and a computer. This simulation never accesses your files, camera or local network.')
    $('#hint').textContent=t('Porównaj ten kod z kodem na telefonie.','Compare this code with the one on the phone.')
    $('#reset').textContent=t('Zacznij od nowa','Start over')
    $('#log').textContent=t('Dziennik Androida →','Android devlog →')
    const send=tab==='send', settings=tab==='settings'
    let page=`<div class="row"><span>${icon('logo')}MOST.</span>${btn('toggle',enabled?t('● Wykrywanie','● Discovery'):t('Włącz','Enable'))}</div>`
    if(settings){
      page+=`<h2>${t('Ustawienia','Settings')}</h2><p>MOST · Android 0.2.0-dev</p>${btn('theme',light?t('Ciemny motyw','Dark theme'):t('Jasny motyw','Light theme'))}<p>${t('Historia wyłączona. Demo nie zapisuje transferów.','History is off. Demo transfers are never saved.')}</p>`
    } else {
      page+=`<h2>${send?t('Wyślij pliki','Send files'):t('Odbierz pliki','Receive files')}</h2><p>${t('Oba urządzenia muszą być w tej samej sieci.','Connect both devices to the same network.')}</p>
      <div class="zone">${send?icon('folderPic'):icon('i-receive')}<p>${send?(file?'Tatry.jpg · 2.4 MiB':t('Do 16 MiB na plik','Up to 16 MiB per file')):'MOST · Android'}</p>
      ${send?btn('pick',file?t('Usuń z kolejki','Remove file'):t('＋ Wybierz pliki','＋ Choose files'),'primary'):btn('receive',t('Symuluj odbiór','Simulate request'),'primary')}</div>
      <h3>${t('Urządzenia w pobliżu','Nearby devices')}</h3>`
      if(enabled) for(const [id,pic,last] of [['Laptop','laptop',24],['MOST-PC','computer',10]])page+=btn(id,`${icon(pic)}<span>${id}<em>192.168.1.${last} · ${t('Niezweryfikowane','Unverified')}</em></span>›`,'device')
      else page+=`<p>${t('Włącz wykrywanie, aby zobaczyć urządzenia.','Enable discovery to see devices.')}</p>`
    }
    page+='<div class="tabs">'+[['receiveTab','receive',t('Odbierz','Receive')],['send','send',t('Wyślij','Send')],['settings','settings',t('Ustawienia','Settings')]].map(([id,k,l])=>`<button data-action="${id}" aria-pressed="${tab===k}">${icon('i-'+k)}${l}</button>`).join('')+'</div>'
    const decline=btn('cancel',t('Odrzuć','Decline'))
    let modal=''
    if(phase==='verify')modal=icon('i-shield')+`<h2>${t('Porównaj kody','Compare codes')}</h2><p>${peer}</p><strong>4F12 A97B 08EC B501</strong><p>${t('Potwierdź tylko wtedy, gdy wszystkie 16 znaków na obu ekranach jest identycznych.','Confirm only if all 16 characters match on both screens.')}</p><div class="row">${decline}${btn('approve',t('Potwierdź','Confirm'),'primary')}</div>`
    if(phase==='offer')modal=icon('folderPic')+`<h2>${send?t('Wysłać plik?','Send file?'):t('Odebrać plik?','Receive file?')}</h2><p>Tatry.jpg · 2.4 MiB<br>${peer}</p><div class="row">${decline}${btn('accept',send?t('Wyślij','Send'):t('Akceptuj','Accept'),'primary')}</div>`
    if(phase==='moving')modal=`<h2>Tatry.jpg</h2><progress max="100" value="${percent}"></progress><p id="pc">${percent}%</p>${btn('cancel',t('Anuluj','Cancel'))}`
    if(phase==='done')modal=icon('i-tick')+`<h2>${t('Transfer zakończony','Transfer complete')}</h2><p>${t('Symulacja · SHA-256 zgodne','Simulation · SHA-256 matches')}</p>${btn('finish',t('Zakończ','Finish'),'primary')}`
    phone.classList.toggle('light',light)
    phone.innerHTML=`<div ${modal?'inert':''}>${page}</div>`+(modal?`<div class="overlay"><div class="modal" role="dialog" aria-modal="true" aria-label="MOST">${modal}</div></div>`:'')
    if(focus && modal){
      const box=phone.querySelector('.modal')
      const rect=box.getBoundingClientRect()
      if(rect.top<0||rect.bottom>window.innerHeight)box.scrollIntoView({block:'center'})
    }
    if(focus)phone.querySelector(modal?'.modal button':'.tabs [aria-pressed=true]')?.focus({preventScroll:true})
  }
  function act(id){
    clearInterval(tick)
    if(id==='reset'){tab='send';file=false;phase='';enabled=true;light=false;peer='Laptop'}
    else if(id==='toggle')enabled=!enabled
    else if(id==='theme')light=!light
    else if(id==='pick')file=!file
    else if(['receiveTab','send','settings'].includes(id))tab=id==='receiveTab'?'receive':id
    else if(['Laptop','MOST-PC','receive'].includes(id)){
      if(!enabled){enabled=true}
      peer=id==='Laptop'?'Laptop':'MOST-PC'
      if(tab==='send')file=true
      phase='verify'
    }else if(id==='cancel'||id==='finish'){phase='';if(id==='finish')file=false}
    else if(id==='approve')phase='offer'
    else if(id==='accept'){
      phase='moving';percent=0
      tick=setInterval(()=>{
        percent+=5
        $('progress').value=percent
        $('#pc').textContent=percent+'%'
        if(percent>=100){clearInterval(tick);phase='done';render(true)}
      },100)
    }
    render(true)
  }
  phone.onclick=e=>{const el=e.target.closest('button[data-action]');if(el)act(el.dataset.action)}
  $('#lang').onclick=()=>{
    pl=!pl
    try{localStorage.setItem('most-language',pl?'pl':'en')}catch{}
    render()
  }
  $('#reset').onclick=()=>act('reset')
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&phase)act('cancel')})
  render()
})()
