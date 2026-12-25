(function(){
var css=`
#partners a[href*="t.me"]{display:inline-block!important}
.yd-flow{display:flex;flex-wrap:wrap;justify-content:center;gap:16px;margin:36px 0}
.yd-node{flex:1 1 140px;max-width:200px;text-align:center;padding:18px 10px;border-radius:18px;border:2px solid #ffffff30;background:#ffffff10;color:#fff;animation:ydStep 8s infinite}
.yd-node b{display:block;font-size:2.2rem;line-height:1.4}
@keyframes ydStep{0%,24%{transform:translateY(-10px) scale(1.06);border-color:#ffd166;background:#ffffff2b;box-shadow:0 12px 30px #ffd16655}28%,100%{transform:none}}
@media(prefers-reduced-motion:reduce){.yd-node{animation:none}}`;
var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
var tg=document.querySelector('#partners a[href*="t.me"]');
if(tg)tg.textContent='Ask on Telegram';
var grid=document.querySelector('#services .price-grid');
if(!grid)return;
var flow=document.createElement('div');flow.className='yd-flow';
[['\uD83D\uDED2','1. Choose'],['\uD83E\uDD1D','2. Make a deal'],['\uD83D\uDCB3','3. Pay'],['\uD83D\uDE80','4. Launch']].forEach(function(s,i){
  var n=document.createElement('div'),icon=document.createElement('b');
  n.className='yd-node';n.style.animationDelay=(i*2)+'s';
  icon.textContent=s[0];icon.setAttribute('aria-hidden','true');
  n.appendChild(icon);n.appendChild(document.createTextNode(s[1]));
  flow.appendChild(n);
});
grid.parentNode.insertBefore(flow,grid.nextSibling);
})();