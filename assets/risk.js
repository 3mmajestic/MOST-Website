// Development-build warning shown before any download starts.
// Asked before every download; nothing is stored or sent anywhere.
(()=>{
const css=`.risk-veil{position:fixed;inset:0;z-index:90;display:none;align-items:center;justify-content:center;padding:18px;background:rgba(6,6,8,.72);backdrop-filter:blur(3px)}
.risk-veil.open{display:flex}
.risk-box{position:relative;max-width:560px;width:100%;max-height:calc(100vh - 36px);overflow:auto;background:#17181c;color:#f4f2ee;border:1.5px solid rgba(229,72,77,.75);border-radius:22px;box-shadow:0 30px 80px rgba(0,0,0,.55);font:15px/1.5 inherit}
.risk-box:before{content:"";display:block;height:5px;background:#e5484d}
.risk-in{padding:22px 24px}
.risk-head{display:flex;gap:14px;align-items:center;margin-bottom:14px}
.risk-icon{flex:none;width:48px;height:48px;border-radius:50%;display:grid;place-items:center;background:rgba(229,72,77,.14);border:1px solid rgba(229,72,77,.5);color:#e5484d;font-size:26px;font-weight:900}
.risk-head h2{margin:0;font-size:23px;letter-spacing:-.4px}
.risk-head small{color:#e5484d;font-weight:700}
.risk-box ul{margin:0 0 12px;padding-left:20px}.risk-box li{margin:0 0 8px}.risk-box li::marker{color:#e5484d}
.risk-legal{padding:13px 14px;border-radius:13px;background:rgba(229,72,77,.08);border:1px solid rgba(229,72,77,.35);font-size:14px}
.risk-check{display:flex;gap:10px;align-items:flex-start;margin:16px 0;font-weight:600;cursor:pointer}
.risk-check input{accent-color:#e5484d;width:18px;height:18px;margin-top:3px;flex:none}
.risk-actions{display:flex;flex-wrap:wrap;gap:10px;justify-content:flex-end}
.risk-actions button{font:inherit;font-weight:800;border-radius:12px;padding:12px 18px;cursor:pointer;border:1px solid #3a3c44;background:transparent;color:#f4f2ee}
.risk-actions .risk-go{background:#e5484d;border-color:#e5484d;color:#fff}
.risk-actions .risk-go:disabled{opacity:.35;cursor:not-allowed}`;
const style=document.createElement('style');style.textContent=css;document.head.append(style);
const T=(en,pl)=>`data-en="${en}" data-pl="${pl}"`;
const veil=document.createElement('div');veil.className='risk-veil';
veil.innerHTML=`<div class="risk-box" role="dialog" aria-modal="true" aria-labelledby="risk-title"><div class="risk-in">
<div class="risk-head"><div class="risk-icon" aria-hidden="true">!</div><div><h2 id="risk-title" ${T('Development build','Wersja rozwojowa')}></h2><small ${T('For testing only','Tylko do testów')}></small></div></div>
<ul>
<li ${T('MOST is at an early stage of development and may contain bugs: a transfer can stop, and a file can be damaged or not saved at all.','MOST jest we wczesnej fazie rozwoju i może zawierać błędy: transfer może się przerwać, a plik może zostać uszkodzony albo nie zostać zapisany.')}></li>
<li ${T('The app has not had an independent security audit. Do not send confidential data or the only copy of an important file.','Aplikacja nie przeszła niezależnego audytu bezpieczeństwa. Nie przesyłaj poufnych danych ani jedynych kopii ważnych plików.')}></li>
<li ${T('Builds are not code-signed yet, so Windows SmartScreen or Android may warn you before installing.','Wersje nie są jeszcze podpisane certyfikatem wydawcy, więc Windows SmartScreen lub Android mogą ostrzec przed instalacją.')}></li>
<li ${T('Back up important data before you start testing.','Zanim zaczniesz testować, zrób kopię zapasową ważnych danych.')}></li>
</ul>
<div class="risk-legal" ${T('MOST is provided “as is”, without any warranty. To the extent permitted by law, the author is not liable for any damage, data loss or other consequences of downloading, installing or using the app.','MOST jest udostępniany „tak jak jest”, bez jakichkolwiek gwarancji. W zakresie dozwolonym przez prawo autor nie ponosi odpowiedzialności za szkody, utratę danych ani inne skutki pobrania, instalacji lub korzystania z aplikacji.')}></div>
<label class="risk-check"><input type="checkbox" id="risk-ok"><span ${T('I understand the risk and use MOST at my own responsibility.','Rozumiem ryzyko i korzystam z MOST na własną odpowiedzialność.')}></span></label>
<div class="risk-actions"><button type="button" class="risk-no" ${T('Cancel','Anuluj')}></button><button type="button" class="risk-go" disabled ${T('I accept the risk and download','Akceptuję ryzyko i pobieram')}></button></div>
</div></div>`;
document.body.append(veil);
const box=veil.querySelector('#risk-ok'),go=veil.querySelector('.risk-go'),no=veil.querySelector('.risk-no');
let pending=null,opener=null;
function fill(){const l=document.documentElement.lang==='pl'?'pl':'en';veil.querySelectorAll('[data-en][data-pl]').forEach(el=>{el.textContent=el.dataset[l]})}
function close(){veil.classList.remove('open');pending=null;if(opener)opener.focus()}
function open(link){pending=link;opener=link;box.checked=false;go.disabled=true;fill();veil.classList.add('open');box.focus()}
box.addEventListener('change',()=>{go.disabled=!box.checked});
no.addEventListener('click',close);
veil.addEventListener('click',e=>{if(e.target===veil)close()});
addEventListener('keydown',e=>{if(e.key==='Escape'&&veil.classList.contains('open'))close()});
go.addEventListener('click',()=>{if(!box.checked||!pending)return;const link=pending;close();link.dataset.riskOk='1';link.click();delete link.dataset.riskOk});
document.addEventListener('click',e=>{const link=e.target.closest('a.dl-button,a[data-risk]');if(!link||link.getAttribute('aria-disabled')==='true')return;if(link.dataset.riskOk==='1')return;e.preventDefault();open(link)},true);
})();
