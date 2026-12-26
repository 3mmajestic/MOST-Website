// The warning about beta versions, shown before every download.
// Nothing about it is stored or sent anywhere.
(()=>{
'use strict';
const T=(en,pl)=>`data-en="${en}" data-pl="${pl}"`;
const veil=document.createElement('div');
veil.className='risk-veil';
veil.innerHTML=`<div class="risk-box" role="dialog" aria-modal="true" aria-labelledby="risk-title">
<div class="tile red"><h2 id="risk-title" ${T('Beta version','Wersja beta')}></h2><p ${T('For testing only.','Tylko do testów.')}></p></div>
<div class="tile body"><ul class="bullets">
<li ${T('Flit is at an early stage of development and may contain bugs: a transfer can stop, and a file can be damaged or not saved at all.','Flit jest we wczesnej fazie rozwoju i może zawierać błędy: transfer może się przerwać, a plik może zostać uszkodzony albo nie zostać zapisany.')}></li>
<li ${T('The app has not had an independent security audit. Do not send confidential data or the only copy of an important file.','Aplikacja nie przeszła niezależnego audytu bezpieczeństwa. Nie przesyłaj poufnych danych ani jedynych kopii ważnych plików.')}></li>
<li ${T('Windows SmartScreen or Android may warn you before installing: the Windows app has no publisher certificate, and the APK does not come from an app store. The iPhone file has no signature: you sign it with your own account.','Windows SmartScreen lub Android mogą ostrzec przed instalacją: aplikacja na Windows nie ma certyfikatu wydawcy, a plik APK nie pochodzi ze sklepu. Plik na iPhone’a nie ma podpisu: podpisujesz go swoim kontem.')}></li>
<li ${T('Back up important data before you start testing.','Zanim zaczniesz testować, zrób kopię zapasową ważnych danych.')}></li></ul>
<p class="fine" ${T('Flit is provided “as is”, without any warranty. To the extent permitted by law, the author is not liable for any damage, data loss or other consequences of downloading, installing or using the app.','Flit jest udostępniany „tak jak jest”, bez jakichkolwiek gwarancji. W zakresie dozwolonym przez prawo autor nie ponosi odpowiedzialności za szkody, utratę danych ani inne skutki pobrania, instalacji lub korzystania z aplikacji.')}></p>
<label class="risk-check"><input type="checkbox" id="risk-ok"><span ${T('I understand the risk and use Flit at my own responsibility.','Rozumiem ryzyko i korzystam z Flit na własną odpowiedzialność.')}></span></label></div>
<div class="risk-actions"><button type="button" class="risk-no" ${T('Cancel','Anuluj')}></button><button type="button" class="risk-go" disabled ${T('I accept the risk, download','Akceptuję ryzyko, pobierz')}></button></div></div>`;
document.body.append(veil);
const box=veil.querySelector('#risk-ok'),go=veil.querySelector('.risk-go'),no=veil.querySelector('.risk-no');
let pending=null;
const others=()=>[...document.body.children].filter(one=>one!==veil);
function close(){
  veil.classList.remove('open');
  for(const one of others())one.inert=false;
  pending?.focus();
  pending=null;
}
function open(link){
  pending=link;
  box.checked=false;
  go.disabled=true;
  Flit.apply(veil);
  veil.classList.add('open');
  for(const one of others())one.inert=true;
  box.focus();
}
box.addEventListener('change',()=>{go.disabled=!box.checked});
no.addEventListener('click',close);
veil.addEventListener('click',event=>{if(event.target===veil)close()});
addEventListener('keydown',event=>{if(event.key==='Escape'&&veil.classList.contains('open'))close()});
go.addEventListener('click',()=>{
  if(!box.checked||!pending)return;
  const link=pending;
  close();
  link.dataset.riskOk='1';
  link.click();
  delete link.dataset.riskOk;
});
document.addEventListener('click',event=>{
  const link=event.target.closest('a.dl-button,a[data-risk]');
  if(!link||link.getAttribute('aria-disabled')==='true'||link.dataset.riskOk==='1')return;
  event.preventDefault();
  open(link);
},true);
})();
