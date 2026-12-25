(function(){
var css=`
#home{background:linear-gradient(135deg,#eaf7f4 0%,#eeebff 60%,#f7f8fc 100%)!important}
#about .portrait,#about .portrait img{background:linear-gradient(160deg,#dcf3ee,#e4defc)!important}
.yd-type{color:#1f2a5c!important}
.yd-rest{visibility:hidden}`;
var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
var phrase='From idea to live website';
var found=Array.prototype.filter.call(document.querySelectorAll('#home *'),function(e){return e.textContent.replace(/\s+/g,' ').indexOf(phrase)>-1});
var h=found[found.length-1];
if(!h)return;
h.classList.add('yd-type');
if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;
var text=h.textContent.replace(/\s+/g,' ').trim(),a=document.createElement('span'),b=document.createElement('span'),i=0;
b.className='yd-rest';b.textContent=text;
h.setAttribute('aria-label',text);h.textContent='';h.appendChild(a);h.appendChild(b);
(function type(){
  a.textContent=text.slice(0,i);b.textContent=text.slice(i);
  if(i<text.length){i++;setTimeout(type,65)}else{setTimeout(function(){i=0;type()},4000)}
})();
})();