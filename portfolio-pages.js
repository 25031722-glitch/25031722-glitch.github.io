(function(){
const choices=[...document.querySelectorAll('#languages button')];
let lang='vi';try{if(localStorage.getItem('portfolio-lang')==='en')lang='en'}catch{}
function setLanguage(value){
 lang=value==='en'?'en':'vi'; document.documentElement.lang=lang;
 document.querySelectorAll('[data-lang-content]').forEach(el=>{el.hidden=el.dataset.langContent!==lang});
 document.querySelectorAll('[data-vi][data-en]').forEach(el=>{el.textContent=el.dataset[lang]});
 choices.forEach(el=>el.setAttribute('aria-pressed',String(el.lang===lang)));
 try{localStorage.setItem('portfolio-lang',lang)}catch{}
}
choices.forEach(el=>el.addEventListener('click',()=>setLanguage(el.lang)));
setLanguage(lang);
const dialog=document.querySelector('#evidence-view'); if(!dialog)return;
const pic=dialog.querySelector('img'),cap=dialog.querySelector('.caption'),viewOriginal=dialog.querySelector('a');
let index=0,items=[];
function display(i){
 items=[...document.querySelectorAll('[data-lightbox]')].filter(el=>!el.closest('[hidden]'));
 if(!items.length)return;
 index=(i+items.length)%items.length;const b=items[index];
 pic.src=b.dataset.lightbox; pic.alt=b.dataset.caption;cap.textContent=b.dataset.caption;viewOriginal.href=b.dataset.lightbox;
 if(!dialog.open)dialog.showModal();
}
document.querySelectorAll('[data-lightbox]').forEach(el=>el.addEventListener('click',()=>{items=[...document.querySelectorAll('[data-lightbox]')].filter(b=>!b.closest('[hidden]'));display(items.indexOf(el));}));
dialog.querySelector('[data-prev]').onclick=()=>display(index-1);dialog.querySelector('[data-next]').onclick=()=>display(index+1);
dialog.querySelector('[data-close]').onclick=()=>dialog.close();
dialog.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'){e.preventDefault();display(index-1)}else if(e.key==='ArrowRight'){e.preventDefault();display(index+1)}});
dialog.onclick=e=>{if(e.target===dialog)dialog.close()};
})();
