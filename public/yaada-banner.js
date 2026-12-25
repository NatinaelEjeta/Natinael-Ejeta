(function(){
function share(e){
  e.preventDefault();
  var s=document.querySelector('a[href="#share"]');
  if(s)s.click();
}
var main=document.querySelector('main'),nav=document.querySelector('#nav');
if(!main)return;
var bar=document.createElement('div');
bar.style.cssText='background:#ffd166;color:#14161c;padding:14px 18px;display:flex;flex-wrap:wrap;gap:12px;align-items:center;justify-content:center;text-align:center';
if(nav&&getComputedStyle(nav).position==='fixed')bar.style.marginTop=nav.offsetHeight+'px';
var text=document.createElement('span');
text.innerHTML='<strong>Share us and earn 20%!</strong> Refer any person or company that needs a website or system, and get 20% of the website price after they pay. Domain not included.';
var b=document.createElement('a');
b.href='#share';b.textContent='Share & earn';
b.style.cssText='background:#14161c;color:#fff;padding:10px 20px;border-radius:30px;font-weight:700;text-decoration:none';
b.onclick=share;
var hire=document.querySelector('#hireBtn');
if(hire){hire.textContent='Share & earn 20%';hire.onclick=share}
bar.appendChild(text);bar.appendChild(b);
main.insertBefore(bar,main.firstChild);
})();