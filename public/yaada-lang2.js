(function(){
var lang=document.documentElement.lang;
if(lang!=='am'&&lang!=='om')return;
var col=lang==='am'?1:2;
var rows=`
We build professional websites for people|ለግለሰቦችና ለድርጅቶች ሙያዊ ድረ-ገጾችን እንሠራለን። ድረ-ገጽዎ በስልክና በኮምፒውተር ይሠራል፤ ራስዎ የሚያስተዳድሩት ገጽም አለው።|Namootaa fi dhaabbileef marsariitii ogummaa ni ijaarra. Bilbilaa fi kompiitara irratti hojjeta; fuula bulchiinsaa ofii keessanii qaba.
See our work|ሥራዎቻችንን ይመልከቱ|Hojii keenya ilaalaa
Domain, hosting and yearly|ዶሜይን፣ ሆስቲንግ እና ዓመታዊ ድጋፍ ለብቻ ይከፈላሉ። የመጨረሻው ዋጋ በገጾች ብዛትና በአገልግሎቶች ይወሰናል።|Domeeniin, hoostiingii fi deeggarsi waggaa adda kaffalamu. Gatiin dhumaa baay'ina fuulaa fi tajaajilaan murtaa'a.
Interested? Send us|ፍላጎት አለዎት? ከታች ባለው ቅጽ መልእክት ይላኩልን።|Fedhii qabduu? Unka armaan gadiin ergaa nuu ergaa.
You tell us what you need|የሚፈልጉትን ይነግሩናል። ሥራ ከመጀመሩ በፊት በገጾች፣ በአገልግሎቶችና በዋጋ እንስማማለን።|Waan barbaaddan nutti himtu. Hojiin dura fuula, tajaajila fi gatii irratti waliigalla.
We design and build your site|ድረ-ገጽዎንና የአስተዳደር ገጹን እንሠራለን፤ ሂደቱንም እናሳውቅዎታለን።|Marsariitii keessanii fi fuula bulchiinsaa isaa ni ijaarra; adeemsa isaas isin beeksifna.
We put it online|በዶሜይንዎ ኢንተርኔት ላይ እናውለዋለን፤ ዜና፣ ፎቶና አድራሻ መለጠፍንም እናሳይዎታለን።|Domeenii keessaniin toora irra ni keenya; oduu, suuraa fi teessoo akkamitti akka maxxansitan isin agarsiifna.
Yaada Digital was founded|ያዳ ዲጂታል የተመሠረተው በአዲስ አበባ በሚገኘው ፉል-ስታክ ገንቢ ናትናኤል እጀታ ነው።|Yaada Digital kan hundeesse Naatinaa'el Ejjetaa, ogeessa marsariitii Finfinnee jiraatudha.
You work with one person|ከዕቅድ እስከ ሥራ ማስጀመር ከአንድ ሰው ጋር ይሠራሉ።|Karoora irraa hanga eegalsiisuutti nama tokko wajjin hojjettu.
We work in Afaan|በአፋን ኦሮሞ፣ በአማርኛና በእንግሊዝኛ እንሠራለን።|Afaan Oromoo, Amaaraa fi Ingiliziin ni hojjenna.
Send a message with what|የሚፈልጉትን በመልእክት ይላኩ። በጥያቄዎችና በዋጋ ግምት እንመልሳለን።|Waan barbaaddan ergaa. Gaaffii fi tilmaama gatiin deebiina.
Vacancy: Sales|ክፍት የሥራ ዕድል፦ የሽያጭና ግብይት አጋር። 20% ያግኙ።|Carraa hojii: Michuu gurgurtaa fi gabaa. 20% argadhaa.
Bring us a client|ድረ-ገጽ የሚፈልግ ደንበኛ ያምጡና ከሚከፍለው የድረ-ገጽ ዋጋ 20% ያግኙ።|Maamila marsariitii barbaadu fidaa; gatii marsariitii inni kaffalu irraa 20% argadhaa.
Example: on a|ምሳሌ፦ ከ500 ዶላር ድረ-ገጽ 100 ዶላር ያገኛሉ።|Fakkeenya: marsariitii doolaara 500 irraa doolaara 100 argattu.
Domain price is not|የዶሜይን ዋጋ በኮሚሽኑ ውስጥ አይካተትም።|Gatiin domeenii komishinii keessatti hin dabalamu.
You are paid after|ደንበኛው ከከፈለን በኋላ ይከፈልዎታል።|Maamilli erga nuuf kaffalee booda isiniif kaffalama.
Tell us the client|ሽያጩ ለእርስዎ እንዲመዘገብ ደንበኛው ከማዘዙ በፊት ስሙን ይንገሩን።|Gurgurtaan isiniif akka galmaa'u, maqaa maamilaa ajaja dura nutti himaa.
Ask on Telegram|በቴሌግራም ይጠይቁ|Telegiraamiin gaafadhaa
Questions? Ask on|ጥያቄ አለዎት? በዋትስአፕ ይጠይቁ|Gaaffii qabduu? WhatsApp'iin gaafadhaa
Share & earn|ያጋሩና ያግኙ|Qoodaa argadhaa`.trim().split('\n').map(function(l){return l.split('|')});
document.querySelectorAll('#home p,#home a,#services p,#process p,#about p,#contact p,#partners h2,#partners p,#partners li,#partners a').forEach(function(e){
  if(e.querySelector('a'))return;
  var t=(e.getAttribute('aria-label')||e.textContent).replace(/\s+/g,' ').trim();
  rows.forEach(function(r){if(t.indexOf(r[0])===0)e.textContent=r[col]});
});
var c=document.querySelector('#ydOpen');
if(c){
  var word=lang==='am'?'ቅርጫት':'Gaarii';
  function fix(){if(c.textContent.indexOf('Cart')===0)c.textContent=c.textContent.replace('Cart',word)}
  new MutationObserver(fix).observe(c,{childList:true});fix();
}
})();