(function(){
var LOCAL=['Telebirr','CBE','Awash Bank'];
var groups='<optgroup label="Local">'+LOCAL.map(function(n){return '<option>'+n+'</option>'}).join('')+'</optgroup><optgroup label="International"><option>Mastercard (secure payment link)</option></optgroup>';
var cartPay=document.querySelector('#ydCart select[name=payment]'),formPay=document.querySelector('#cf-pay');
if(cartPay)cartPay.innerHTML=groups;
if(formPay)formPay.innerHTML=groups;

var box=document.createElement('dialog');
box.style.cssText='width:min(440px,94vw);box-sizing:border-box;border:0;border-radius:18px;padding:24px;background:#fff;color:#14161c;font:15px/1.5 sans-serif';
var f='width:100%;box-sizing:border-box;padding:11px;margin:5px 0;border:1px solid #ccd;border-radius:8px;font:inherit';
box.innerHTML='<button type="button" data-x>Close</button><h3>Register</h3><form><select name="role" style="'+f+'"><option>Client</option><option>Sales partner</option></select><input name="name" placeholder="Full name" required minlength="2" style="'+f+'"><input name="email" type="email" placeholder="Email" required style="'+f+'"><input name="phone" type="tel" placeholder="Phone" required style="'+f+'"><input name="city" placeholder="City and country" required style="'+f+'"><select name="area" style="'+f+'"><option>Local</option><option>International</option></select><select name="method" style="'+f+'"></select><p><small>We never ask for your card number, CVV, PIN or password.</small></p><button class="btn btn-primary" type="submit">Register</button></form><p role="status" data-msg></p>';
document.body.appendChild(box);
var form=box.querySelector('form'),msg=box.querySelector('[data-msg]'),el=form.elements;
function methods(){el.method.innerHTML=(el.area.value==='Local'?LOCAL:['Mastercard']).map(function(n){return '<option>'+n+'</option>'}).join('')}
el.area.onchange=methods;methods();
box.querySelector('[data-x]').onclick=function(){box.close()};
function open(role){form.hidden=false;msg.textContent='';if(role)el.role.value=role;box.showModal()}

function link(text,cls,role){var a=document.createElement('a');a.href='#register';a.textContent=text;a.className=cls;a.onclick=function(e){e.preventDefault();open(role)};return a}
var nav=document.querySelector('#navLinks');
if(nav)nav.appendChild(link('Register',''));
var partners=document.querySelector('#partners .container');
if(partners)partners.appendChild(link('Register as sales partner','btn btn-primary','Sales partner'));

form.addEventListener('submit',function(e){
  e.preventDefault();
  var btn=form.querySelector('[type=submit]');
  var id='YD-'+(el.role.value==='Client'?'C':'P')+'-'+Date.now().toString(36).toUpperCase()+'-'+Math.random().toString(36).slice(2,5).toUpperCase();
  var data={access_key:'d5f41aea-eb1a-4483-8974-8007d2204348',subject:'New registration '+id,id:id};
  ['role','name','email','phone','city','area','method'].forEach(function(k){data[k]=el[k].value});
  btn.disabled=true;msg.textContent='Sending...';
  fetch('https://api.web3forms.com/submit',{method:'POST',headers:{'Content-Type':'application/json','Accept':'application/json'},body:JSON.stringify(data)})
  .then(function(r){return r.json()}).then(function(d){
    if(!d.success)throw 0;
    form.reset();methods();form.hidden=true;
    msg.textContent='Registered. Your ID is '+id+'. Save it or take a screenshot.';
  }).catch(function(){msg.textContent='Could not send. Please email nejeta9@gmail.com.'})
  .then(function(){btn.disabled=false});
});
})();