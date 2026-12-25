(function(){
var KEY='yd-me', REF='yd-ref', params=new URLSearchParams(location.search);
function get(k){try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}}
function set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}
var ref=get(REF), me=get(KEY);
if(params.get('rp')){ref={name:(params.get('rn')||'').slice(0,60),phone:params.get('rp').slice(0,20)};if(me&&me.phone===ref.phone)ref=null;else set(REF,ref)}

var realFetch=window.fetch;
window.fetch=function(url,o){
  if(ref&&String(url).indexOf('api.web3forms.com')>-1){var d=JSON.parse(o.body);d.shared_by_name=ref.name;d.shared_by_phone=ref.phone;o.body=JSON.stringify(d)}
  return realFetch.call(window,url,o);
};

var st=document.createElement('style');
st.textContent='#navLinks a[href="#register"],#partners a[href="#register"]{display:none!important}.yd-win{width:min(420px,94vw);box-sizing:border-box;border:0;border-radius:18px;padding:24px;background:#fff;color:#14161c;font:15px/1.5 sans-serif}.yd-win input{width:100%;box-sizing:border-box;padding:11px;margin:5px 0;border:1px solid #ccd;border-radius:8px;font:inherit}';
document.head.appendChild(st);

function win(title,note,label,person,done){
  var d=document.createElement('dialog');d.className='yd-win';
  d.innerHTML='<button type="button" data-x>Close</button><h3></h3><p></p><form><input name="name" placeholder="Your name" required minlength="2"><input name="phone" type="tel" placeholder="Your phone" required pattern="[0-9+ ]{9,16}"><button class="btn btn-primary" type="submit"></button></form><p role="status"></p>';
  var f=d.querySelector('form'),status=d.querySelector('[role=status]');
  d.querySelector('h3').textContent=title;d.querySelector('p').textContent=note;
  f.querySelector('button').textContent=label;
  if(person){f.elements.name.value=person.name;f.elements.phone.value=person.phone}
  d.querySelector('[data-x]').onclick=function(){d.close()};
  d.addEventListener('close',function(){d.remove()});
  f.addEventListener('submit',function(e){e.preventDefault();done({name:f.elements.name.value.trim(),phone:f.elements.phone.value.trim()},d,status,f)});
  document.body.appendChild(d);d.showModal();
}

function share(){
  win('Share and earn 20%','Your name and phone will be part of your link, so anyone who gets it can see them.','Share my link',get(KEY),function(p,d,status){
    set(KEY,p);
    var link=location.origin+location.pathname+'?'+new URLSearchParams({rn:p.name,rp:p.phone});
    var text='Need a professional website? See Yaada Digital:';
    function copy(){navigator.clipboard.writeText(link).then(function(){status.textContent='Link copied. Paste it to your contacts.'},function(){status.textContent=link})}
    if(navigator.share)navigator.share({title:'Yaada Digital',text:text,url:link}).catch(function(e){if(e.name!=='AbortError')copy()});
    else copy();
  });
}
function button(where,cls){
  if(!where)return;
  var b=document.createElement('a');b.href='#share';b.textContent='Share & earn';b.className=cls;
  b.onclick=function(e){e.preventDefault();share()};where.appendChild(b);
}
button(document.querySelector('#navLinks'),'');
button(document.querySelector('#partners .container'),'btn btn-primary');

if(params.get('rp')&&ref){
  win('Want a website?',ref.name+' ('+ref.phone+') shared this with you. Leave your details and we will call you. They are sent to Yaada Digital with the sharer\u2019s name.','Request a call',null,function(p,d,status,f){
    var btn=f.querySelector('button');btn.disabled=true;status.textContent='Sending...';
    fetch('https://api.web3forms.com/submit',{method:'POST',headers:{'Content-Type':'application/json','Accept':'application/json'},body:JSON.stringify({access_key:'d5f41aea-eb1a-4483-8974-8007d2204348',subject:'Shared lead from '+ref.name,name:p.name,phone:p.phone})})
    .then(function(r){return r.json()}).then(function(x){if(!x.success)throw 0;f.hidden=true;status.textContent='Thank you. We will call you soon.'})
    .catch(function(){btn.disabled=false;status.textContent='Could not send. Please try again.'});
  });
}
})();