(function(){
var lang=document.documentElement.lang;
if(lang!=='am'&&lang!=='om')return;
var col=lang==='am'?1:2;
var wa='<a href="https://wa.me/251941582603" target="_blank" rel="noopener">+251 941 582 603</a>';
var rows=`
From idea to live|ከሐሳብ እስከ ድረ-ገጽና መተግበሪያ።|Yaada irraa gara marsariitii fi appiitti.
Each one is deployed|ሁሉም ኢንተርኔት ላይ ይገኛሉ። ከፍተው ይሞክሯቸው።|Hundi isaaniiyyuu toora irra jiru. Banaatii yaalaa.
Personal website, admin|የግል ድረ-ገጽ፣ የአስተዳዳሪ መግቢያ|Marsariitii dhuunfaa, seensa bulchiinsaa
A website for a development|በኒጀር ለሚገኝ የልማት መሪ የተሠራ ድረ-ገጽ፤ ስለ እሱ፣ ዝግጅቶችና ዜና፣ የፎቶ ማዕከልና የመገናኛ ቅጽ ያለው። በአስተዳዳሪ መግቢያ ራሱ ያዘምናል።|Marsariitii hoogganaa misoomaa Niijar jiruuf hojjetame: waa'ee isaa, sagantaa fi oduu, suuraa fi unka quunnamtii qaba. Inni mataan isaa fuula bulchiinsaatiin haaromsa.
Organization website, 3|የድርጅት ድረ-ገጽ፣ 3 ቋንቋዎች፣ የአስተዳደር ገጽ|Marsariitii dhaabbataa, afaan 3, fuula bulchiinsaa
Website of the Ethiopian Global|የኢትዮጵያ ግሎባል ወጣቶች ቡድን ድረ-ገጽ፣ በእንግሊዝኛ፣ በአማርኛና በአፋን ኦሮሞ። ቡድኑ ዝግጅቶችን ይለጥፋል፤ ጎብኚዎችም በኦንላይን ቅጽ ለአባልነት ያመለክታሉ።|Marsariitii Garee Dargaggoota Addunyaa Itoophiyaa, Ingiliziin, Amaaraa fi Afaan Oromootiin. Gareen sagantaa maxxansa; daawwattoonni unka toora irraatiin miseensummaa gaafatu.
Web app, dashboard|የድር መተግበሪያ፣ ዳሽቦርድ|Appii weebii, daashboordii
A web app with a dashboard|ዳሽቦርድ ያለው፣ ተሠርቶ ኢንተርኔት ላይ የዋለ የድር መተግበሪያ። ከፍተው ይመልከቱት።|Appii weebii daashboordii qabu, hojjetamee toora irra oole. Banaatii ilaalaa.
Built with|በ Next.js፣ TypeScript፣ PostgreSQL፣ Prisma እና Tailwind CSS የተሠራ፤ በ Vercel ላይ የሚስተናገድ።|Next.js, TypeScript, PostgreSQL, Prisma fi Tailwind CSS'n ijaarame; Vercel irratti keessummeeffama.
Safe and clear|ደህንነቱ የተጠበቀና ግልጽ ትዕዛዝ|Ajaja amansiisaa fi ifa ta'e
Agree first|<strong>አስቀድመን እንስማማ፦</strong> ከመክፈልዎ በፊት ገጾች፣ አገልግሎቶች፣ ዋጋና የመረከቢያ ቀን በጽሑፍ ይሰፍራሉ።|<strong>Dura waliigalla:</strong> kaffaltii dura fuulli, tajaajilli, gatii fi guyyaan itti kennamu barreeffamaan taa'a.
Pay in stages|<strong>በየደረጃው ይክፈሉ፦</strong> ለመጀመር ቅድመ ክፍያ፣ ድረ-ገጹ ሲጠናቀቅ ቀሪውን።|<strong>Sadarkaan kaffalaa:</strong> jalqabuuf qabdii, marsariitiin yeroo xumuramu hafaa.
Get a receipt|<strong>ደረሰኝ ይቀበሉ፦</strong> እያንዳንዱ ክፍያ ከመለያ ቁጥርዎ ጋር በጽሑፍ ይረጋገጣል።|<strong>Nagahee fudhadhaa:</strong> kaffaltiin hundi lakkoofsa eenyummaa keessan wajjin barreeffamaan mirkanaa'a.
Protect your money|<strong>ገንዘብዎን ይጠብቁ፦</strong> ከመላክዎ በፊት የሒሳብ መረጃውን በ WA ከእኛ ጋር ያረጋግጡ።|<strong>Maallaqa keessan eeggadhaa:</strong> erguu keessan dura odeeffannoo herregaa WA irratti nu wajjin mirkaneeffadhaa.
Protect your card|<strong>ካርድዎን ይጠብቁ፦</strong> የካርድ ቁጥር፣ CVV፣ ፒን ወይም የይለፍ ቃል በጭራሽ አንጠይቅም።|<strong>Kaardii keessan eeggadhaa:</strong> lakkoofsa kaardii, CVV, PIN ykn jecha darbii gonkumaa isin hin gaafannu.`.trim().split('\n').map(function(l){return l.split('|')});
document.querySelectorAll('.yd-type,#home h2,#work p,#process .stack-line,#trust h2,#trust li').forEach(function(e){
  var t=(e.getAttribute('aria-label')||e.textContent).replace(/\s+/g,' ').trim();
  rows.forEach(function(r){
    if(t.indexOf(r[0])!==0)return;
    e.innerHTML=r[col].replace('WA',wa);
    if(e.hasAttribute('aria-label'))e.setAttribute('aria-label',e.textContent);
  });
});
})();