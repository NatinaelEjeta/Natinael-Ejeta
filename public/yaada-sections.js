(function(){
var css=`
#about,#work,#process{background-image:linear-gradient(135deg,#0f9d8a1f,#6a4cf014 55%,#e0a10014)}
#about h2,#work h2,#process h2{background:linear-gradient(90deg,#0f9d8a,#6a4cf0);-webkit-background-clip:text;background-clip:text;color:transparent!important}
#about h2::after,#work h2::after,#process h2::after{content:"";display:block;width:70px;height:4px;margin-top:12px;border-radius:4px;background:linear-gradient(90deg,#e0a100,#0f9d8a)}
#about p,#process p{line-height:1.8}
.yd-rest{visibility:hidden}`;
var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
if(!('IntersectionObserver' in window)||matchMedia('(prefers-reduced-motion:reduce)').matches)return;
document.querySelectorAll('#about h2,#work h2,#process h2').forEach(function(h){
  var text=h.textContent.trim(),a=document.createElement('span'),b=document.createElement('span'),i=0;
  b.className='yd-rest';b.textContent=text;
  h.setAttribute('aria-label',text);h.textContent='';h.appendChild(a);h.appendChild(b);
  var io=new IntersectionObserver(function(en){
    if(!en[0].isIntersecting)return;
    io.disconnect();
    var t=setInterval(function(){
      i++;a.textContent=text.slice(0,i);b.textContent=text.slice(i);
      if(i>=text.length)clearInterval(t);
    },55);
  },{threshold:.6});
  io.observe(h);
});
})();