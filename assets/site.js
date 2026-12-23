// Every page of the Flit website: the language, the menu, the questions.
// Texts are in the page itself, in data-en and data-pl.
(()=>{
'use strict';
const root=document.documentElement;
let language=null;
try{language=localStorage.getItem('most-language')}catch{}
if(language!=='pl'&&language!=='en')language=(navigator.language||'').toLowerCase().startsWith('pl')?'pl':'en';
root.lang=language;
// The page is written in English: hide it until the Polish texts are in.
if(language==='pl'){
  root.classList.add('wait');
  setTimeout(()=>root.classList.remove('wait'),1200);
}

function apply(scope=document){
  scope.querySelectorAll('[data-en][data-pl]').forEach(node=>{node.innerHTML=node.dataset[language]});
  scope.querySelectorAll('[data-label-en]').forEach(node=>node.setAttribute('aria-label',language==='pl'?node.dataset.labelPl:node.dataset.labelEn));
  scope.querySelectorAll('[data-hint-en]').forEach(node=>node.setAttribute('placeholder',language==='pl'?node.dataset.hintPl:node.dataset.hintEn));
}
function change(value){
  if(value!=='pl'&&value!=='en')return;
  language=root.lang=value;
  try{localStorage.setItem('most-language',value)}catch{}
  show();
  document.dispatchEvent(new CustomEvent('flit-language'));
}
function show(){
  apply();
  const button=document.getElementById('lang');
  if(button){
    button.textContent=language==='pl'?'EN':'PL';
    button.lang=language==='pl'?'en':'pl';
    button.setAttribute('aria-label',language==='pl'?'Switch to English':'Zmień język na polski');
  }
}
window.Flit={get polish(){return language==='pl'},language:change,apply};

// As soon as the page is read, before the other scripts have loaded.
document.addEventListener('readystatechange',()=>{
  show();
  root.classList.remove('wait');
  document.getElementById('lang')?.addEventListener('click',()=>change(language==='pl'?'en':'pl'));

  const top=document.querySelector('.top'),menu=document.getElementById('menu');
  const open=yes=>{top.classList.toggle('open',yes);menu.setAttribute('aria-expanded',String(yes))};
  menu?.addEventListener('click',()=>open(!top.classList.contains('open')));
  addEventListener('keydown',event=>{
    if(event.key==='Escape'&&top?.classList.contains('open')){open(false);menu.focus()}
  });
  document.addEventListener('click',event=>{
    if(top?.classList.contains('open')&&!event.target.closest('.top nav,#menu'))open(false);
  });

  questions();
},{once:true});

// The search on the FAQ page. A question can be linked to: faq/#large
function questions(){
  const input=document.getElementById('faq-search');
  if(!input)return;
  const count=document.getElementById('faq-count'),groups=[...document.querySelectorAll('.questions section')];
  const plain=text=>text.toLocaleLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/ł/g,'l');
  function filter(){
    const words=plain(input.value.trim()).split(/\s+/).filter(Boolean);
    let found=0;
    for(const group of groups){
      let here=0;
      for(const one of group.querySelectorAll('details')){
        const text=plain(one.textContent);
        one.hidden=!words.every(word=>text.includes(word));
        if(!one.hidden)here++;
      }
      group.hidden=!here;
      found+=here;
    }
    count.textContent=!words.length?'':language==='pl'?(found?'Pasujące pytania: '+found:'Nic nie pasuje. Spróbuj innego słowa.')
      :(found?'Matching questions: '+found:'Nothing matches. Try another word.');
  }
  input.addEventListener('input',filter);
  document.addEventListener('flit-language',filter);
  document.getElementById('faq-open').addEventListener('click',()=>document.querySelectorAll('.questions details:not([hidden])').forEach(one=>{one.open=true}));
  document.getElementById('faq-close').addEventListener('click',()=>document.querySelectorAll('.questions details').forEach(one=>{one.open=false}));
  // The address follows the opened question, so it can be sent to someone.
  for(const one of document.querySelectorAll('.questions details'))one.querySelector('summary').addEventListener('click',()=>{
    if(!one.open)try{history.replaceState(null,'','#'+one.id)}catch{}
  });
  const linked=()=>{
    const one=location.hash.length>1&&document.getElementById(location.hash.slice(1));
    if(one&&one.matches('details')){one.open=true;one.scrollIntoView()}
  };
  addEventListener('hashchange',linked);
  linked();
}
})();
