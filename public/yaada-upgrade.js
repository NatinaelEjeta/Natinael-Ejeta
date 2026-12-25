(function(){
var OFF=10, KEY='yd-cart';
var css=`
.hero-name{background:linear-gradient(90deg,#0f9d8a,#7c5cff,#e0a100,#0f9d8a);background-size:300% 100%;-webkit-background-clip:text;background-clip:text;color:transparent!important;animation:ydFlow 8s linear infinite,ydRise .9s ease both}
@keyframes ydFlow{to{background-position:300% 0}}
@keyframes ydRise{from{opacity:0;transform:translateY(30px)}}
.btn-primary{background:linear-gradient(135deg,#0f9d8a,#6a4cf0)!important;color:#fff!important;border:0!important;transition:transform .2s,box-shadow .2s}
.btn-primary:hover{transform:translateY(-2px);box-shadow:0 10px 24px #6a4cf066}
#services{background:radial-gradient(circle at top right,#2b2266,#0d1324 65%);color:#eef1fb}
#services h2,#services h3,#services p,#services li,#services .price{color:#eef1fb!important}
#services .plan{background:#ffffff12!important;border:1px solid #ffffff30!important;border-radius:20px;padding:28px;transition:transform .25s,border-color .25s}
#services .plan:hover{transform:translateY(-6px);border-color:#e0a100!important}
.price-etb{margin:6px 0;font-size:1.15rem;color:#ffd166}
#ydOpen{position:fixed;right:18px;bottom:calc(18px + env(safe-area-inset-bottom,0px));z-index:999;padding:14px 20px;border-radius:40px;cursor:pointer;font:600 15px sans-serif}
#ydCart{margin:0 0 0 auto;height:100%;max-height:100%;width:min(420px,100%);box-sizing:border-box;border:0;padding:24px;background:#fff;color:#14182b;overflow:auto;font:15px/1.5 sans-serif}
#ydCart::backdrop{background:#0009}
#ydCart input,#ydCart select{width:100%;box-sizing:border-box;padding:11px;margin:5px 0;border:1px solid #ccd;border-radius:8px;font:inherit}
#ydCart button{cursor:pointer;padding:10px 16px;border-radius:8px;border:1px solid #ccd}
.yd-row{display:flex;justify-content:space-between;gap:10px;align-items:center;border-bottom:1px solid #eee;padding:8px 0}
.yd-code{background:#fff6d6;border:2px dashed #e0a100;border-radius:10px;padding:10px;margin:12px 0;text-align:center}
@media(prefers-reduced-motion:reduce){.hero-name{animation:none}}`;
function el(tag,text,cls){var e=document.createElement(tag);if(text)e.textContent=text;if(cls)e.className=cls;return e}
document.head.appendChild(el('style',css));

var plans={};
document.querySelectorAll('#services .plan').forEach(function(p){
  var name=p.querySelector('h3').textContent.trim(), etb=p.querySelector('.price-etb');
  plans[name]={usd:p.querySelector('.price').textContent.trim(),etb:etb?etb.textContent.replace('ETB','').trim():''};
});
var cart=[],code='';
try{var s=JSON.parse(localStorage.getItem(KEY))||{};cart=(s.cart||[]).filter(function(n){return plans[n]});code=s.code||''}catch(e){}
if(!code)code='YD'+OFF+'-'+Math.random().toString(36).slice(2,7).toUpperCase();
function save(){try{localStorage.setItem(KEY,JSON.stringify({cart:cart,code:code}))}catch(e){}}

function total(k){
  var lo=0,hi=0;
  cart.forEach(function(n){var m=(plans[n][k].match(/[\d,]+/g)||[]).map(function(x){return +x.replace(/,/g,'')});if(m.length){lo+=m[0];hi+=m[m.length-1]}});
  var f=function(v){return Math.round(v*(100-OFF)/100).toLocaleString('en-US')};
  return f(lo)+' \u2013 '+f(hi);
}

var open=el('button','','btn btn-primary');open.id='ydOpen';open.type='button';
var box=document.createElement('dialog');box.id='ydCart';
box.innerHTML='<button type="button" id="ydX">Close</button><h3>Your cart</h3><div id="ydList"></div><div id="ydSum"></div><form id="ydForm"><input name="name" placeholder="Your name" required minlength="2"><input name="email" type="email" placeholder="Email" required><input name="phone" type="tel" placeholder="Phone" required><select name="payment"><option>Telebirr</option><option>Mobile banking</option><option>International card (payment link)</option></select><button class="btn btn-primary" type="submit">Confirm deal</button></form><p id="ydMsg" role="status"></p>';
document.body.appendChild(open);document.body.appendChild(box);
var $=function(q){return box.querySelector(q)};

function draw(){
  open.textContent='Cart ('+cart.length+')';
  var list=$('#ydList'),sum=$('#ydSum');list.textContent='';sum.textContent='';
  $('#ydForm').hidden=!cart.length;
  if(!cart.length){list.appendChild(el('p','Your cart is empty.'));return}
  cart.forEach(function(n){
    var row=el('div','','yd-row'),rm=el('button','Remove');rm.type='button';
    rm.onclick=function(){cart.splice(cart.indexOf(n),1);save();draw()};
    row.appendChild(el('span',n));row.appendChild(rm);list.appendChild(row);
  });
  sum.appendChild(el('div','Promo code '+code+' applied: '+OFF+'% off','yd-code'));
  sum.appendChild(el('p','Estimated total: $'+total('usd')));
  sum.appendChild(el('p','ETB '+total('etb')));
}

document.querySelectorAll('.order-btn').forEach(function(b){
  b.textContent='Add to cart';
  b.addEventListener('click',function(e){
    e.preventDefault();
    var n=b.getAttribute('data-plan');
    if(cart.indexOf(n)<0)cart.push(n);
    save();$('#ydMsg').textContent='';draw();box.showModal();
  });
});
open.onclick=function(){draw();box.showModal()};
$('#ydX').onclick=function(){box.close()};

$('#ydForm').addEventListener('submit',function(e){
  e.preventDefault();
  var f=e.target,btn=f.querySelector('[type=submit]'),msg=$('#ydMsg');
  btn.disabled=true;msg.textContent='Sending...';
  fetch('https://api.web3forms.com/submit',{method:'POST',headers:{'Content-Type':'application/json','Accept':'application/json'},body:JSON.stringify({
    access_key:'d5f41aea-eb1a-4483-8974-8007d2204348',subject:'New deal '+code,
    name:f.elements.name.value,email:f.elements.email.value,phone:f.elements.phone.value,payment:f.elements.payment.value,
    packages:cart.join(', '),promo:code,total_usd:total('usd'),total_etb:total('etb')})})
  .then(function(r){return r.json()}).then(function(d){
    if(!d.success)throw 0;
    msg.textContent='Deal request sent with code '+code+'. We will contact you with the final price and payment details.';
    cart=[];code='YD'+OFF+'-'+Math.random().toString(36).slice(2,7).toUpperCase();save();f.reset();draw();
  }).catch(function(){msg.textContent='Could not send. Please email nejeta9@gmail.com.'})
  .then(function(){btn.disabled=false});
});
draw();
})();