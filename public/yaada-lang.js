(function(){
var lines=`
Home|መነሻ|Jalqaba
Services|አገልግሎቶች|Tajaajiloota
Our work|ሥራዎቻችን|Hojii keenya
How we work|አሠራራችን|Akkaataa hojii keenyaa
About|ስለ እኛ|Waa'ee keenya
Vacancy|ክፍት የሥራ ዕድል|Carraa hojii
Contact|ያግኙን|Nu qunnamaa
Share & earn|ያጋሩና ያግኙ|Qoodaa argadhaa
Get a quote|ዋጋ ይጠይቁ|Gatii gaafadhaa
From idea to live website and app.|ከሐሳብ እስከ ድረ-ገጽና መተግበሪያ።|Yaada irraa gara marsariitii fi appiitti.
Professional websites for people and organizations.|ለግለሰቦችና ለድርጅቶች ሙያዊ ድረ-ገጾች።|Marsariitii ogummaa namootaa fi dhaabbileef.
Personal website|የግል ድረ-ገጽ|Marsariitii dhuunfaa
Organization website|የድርጅት ድረ-ገጽ|Marsariitii dhaabbataa
Portfolio, CV or personal brand site.|የሥራ ማሳያ፣ ሲቪ ወይም የግል ብራንድ ድረ-ገጽ።|Marsariitii hojii, CV ykn maqaa dhuunfaa.
Business, school, church, NGO or team site.|ለንግድ፣ ለትምህርት ቤት፣ ለቤተ ክርስቲያን፣ ለግብረ ሰናይ ድርጅት ወይም ለቡድን።|Daldala, mana barumsaa, waldaa, dhaabbata miti-mootummaa ykn garee.
Add to cart|ወደ ቅርጫት ጨምር|Gara gaariitti dabali
Works on phone and computer|በስልክና በኮምፒውተር ይሠራል|Bilbilaa fi kompiitara irratti hojjeta
Admin page to post news and photos|ዜናና ፎቶ ለመለጠፍ የአስተዳዳሪ ገጽ|Fuula bulchiinsaa oduu fi suuraa maxxansuuf
Update your contact details anytime|አድራሻዎን በማንኛውም ጊዜ ያዘምኑ|Teessoo keessan yeroo barbaaddanitti haaromsaa
Read visitors' messages in one place|የጎብኚዎችን መልእክት በአንድ ቦታ ያንብቡ|Ergaa daawwattootaa bakka tokkotti dubbisaa
1. Choose|1. ይምረጡ|1. Filadhaa
2. Make a deal|2. ይስማሙ|2. Waliigalaa
3. Pay|3. ይክፈሉ|3. Kaffalaa
4. Launch|4. ሥራ ያስጀምሩ|4. Eegalsiisaa
Idea|ሐሳብ|Yaada
Build|ግንባታ|Ijaarsa
Launch|ሥራ ማስጀመር|Eegalsiisuu
Three projects, built and live.|ሦስት የተሠሩና በሥራ ላይ ያሉ ፕሮጀክቶች።|Pirojektoota sadii hojjetamanii hojiirra jiran.
Live demo|ይመልከቱ|Ilaalaa
One developer, from idea to launch.|ከሐሳብ እስከ ሥራ ማስጀመር አንድ ባለሙያ።|Yaada irraa hanga eegalsiisuutti ogeessa tokko.
Tell us about your website.|ስለ ድረ-ገጽዎ ይንገሩን።|Waa'ee marsariitii keessanii nutti himaa.
Name|ስም|Maqaa
Email|ኢሜይል|Imeelii
What do you need?|ምን ይፈልጋሉ?|Maal barbaaddu?
Send message|መልእክት ላክ|Ergaa ergi
Package|ጥቅል|Paakeejii
Payment method|የክፍያ ዘዴ|Mala kaffaltii
Your cart|የእርስዎ ቅርጫት|Gaarii keessan
Close|ዝጋ|Cufi
Remove|አስወግድ|Haqi
Confirm deal|ስምምነቱን አረጋግጥ|Waliigaltee mirkaneessi
Your name|ስምዎ|Maqaa keessan
Phone|ስልክ|Bilbila
Your phone|ስልክዎ|Bilbila keessan
Share my link|ሊንኬን አጋራ|Liinkii koo qoodi`;
var lang='en';
try{lang=localStorage.getItem('yd-lang')||'en'}catch(e){}
var nav=document.querySelector('#navLinks');
if(nav){
  var s=document.createElement('select');
  s.setAttribute('aria-label','Language');
  s.innerHTML='<option value="en">English</option><option value="am">አማርኛ</option><option value="om">Afaan Oromoo</option>';
  s.value=lang;
  s.onchange=function(){try{localStorage.setItem('yd-lang',s.value)}catch(e){}location.reload()};
  nav.appendChild(s);
}
if(lang==='en')return;
document.documentElement.lang=lang;
var dict={},col=lang==='am'?1:2;
lines.trim().split('\n').forEach(function(l){var p=l.trim().split('|');dict[p[0]]=p[col]});
function find(t){return dict[(t||'').replace(/\u2019/g,"'").replace(/\s+/g,' ').trim()]}
document.querySelectorAll('option').forEach(function(o){if(!o.hasAttribute('value'))o.value=o.textContent});
function translate(root){
  var w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT),n;
  while((n=w.nextNode())){var v=find(n.nodeValue);if(v&&n.parentNode.tagName!=='OPTION')n.nodeValue=v}
  root.querySelectorAll('[placeholder]').forEach(function(e){var v=find(e.placeholder);if(v)e.placeholder=v});
}
document.querySelectorAll('h1,h2,h3').forEach(function(h){var v=find(h.getAttribute('aria-label')||h.textContent);if(v){h.textContent=v;h.setAttribute('aria-label',v)}});
translate(document.body);
new MutationObserver(function(list){list.forEach(function(m){m.addedNodes.forEach(function(n){if(n.nodeType===1)translate(n)})})}).observe(document.body,{childList:true,subtree:true});
})();