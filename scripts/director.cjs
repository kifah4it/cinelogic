// Render the founder and his work from the same catalogue as the watch pages.
const fs = require('node:fs');
const assert = require('node:assert/strict');
const clients = require('../assets/projects.json');
const meta = require('../assets/video-metadata.json');
const root = 'https://cinelogic.net';
const route = 'joudx-deeb/';
const personId = root + '/#founder';
const orgId = root + '/#organization';
const portrait = '/assets/joudx-deeb.webp';
const read = path=>fs.readFileSync(path,'utf8');
const write = (path,value)=>fs.writeFileSync(path,value);
const escape = str=>str.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;');
const json = data=>JSON.stringify(data).replaceAll('<','\\u003c');
const ld = /<script type="application\/ld\+json">([\s\S]*?)<\/script>/;
const style=`
.director{--ink:var(--text);--soft:var(--muted);--tone:var(--link);--air:clamp(40px,6vw,84px);padding-block:clamp(28px,4vw,62px) 0}
.director :is(h1,h2,h3,p,dl,dd,figure){margin:0}
.director :is(h1,h2,h3){text-wrap:balance}
.director :is(a,button){text-underline-offset:5px}
.director p{line-height:1.9;color:var(--soft);max-width:60ch}
.director .k{font-size:.87rem;font-weight:700;color:var(--tone)}
.bio{display:grid;grid-template-columns:minmax(0,1.48fr) minmax(0,1fr);gap:clamp(28px,6vw,96px);align-items:center}
.bio .face{position:relative;isolation:isolate;margin:0 10px 10px 0}
.face:after{content:"";position:absolute;inset:11px -10px -10px 10px;border:1px solid var(--tone);z-index:-1}
.face img{width:100%;height:auto;aspect-ratio:4/4.8;object-fit:cover;object-position:center 19%;display:block}
.bio h1{font-size:clamp(3.2rem,6.5vw,5.55rem);line-height:1.25;letter-spacing:-.045em;margin-block:10px 4px}
[dir=rtl] .bio h1{letter-spacing:normal;line-height:1.45}
.bio .role{font-weight:600;color:var(--ink);font-size:clamp(1.1rem,1.55vw,1.38rem);line-height:1.6;margin-bottom:18px}
.bio .tag{font-size:.95rem;font-weight:700;letter-spacing:.12em;display:block;margin-block:4px 14px;color:var(--tone);text-align:right}
.bio .intro{font-size:1.08rem}
.act{display:flex;align-items:center;gap:10px 22px;flex-wrap:wrap;margin-top:24px}
.act a,.more{font-weight:700;display:inline-flex;align-items:center;min-height:46px;color:var(--tone)}
.act .gold{color:#16110c;background:#f0b572;border-radius:7px;text-decoration:none;padding:9px 20px;gap:12px}
.act .gold:hover{background:#ffcd91}
.studio-facts{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));margin-block:var(--air) 0!important;border-block:1px solid var(--line);padding:24px 0}
.studio-facts>div{text-align:center;padding:6px}
.studio-facts>div+div{border-inline-start:1px solid var(--line)}
.studio-facts dt{font-size:clamp(1.75rem,3vw,2.6rem);font-weight:700;line-height:1.25;color:var(--tone)}
.studio-facts dd{font-size:clamp(.82rem,1.6vw,1rem);margin-top:9px}
.director section{padding-block:var(--air);border-bottom:1px solid var(--line)}
.director h2{font-size:clamp(1.74rem,3.1vw,2.6rem);line-height:1.42;margin:4px 0 18px}
.director section:last-child{border:none}
.edits li{scroll-margin-top:100px}.edits{list-style:none;padding:0;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:clamp(18px,2vw,32px);margin:28px 0 0}
.edits h3{font-size:1.34rem;margin:6px 0 8px}
.edits .clip{position:relative;display:block;color:inherit;text-decoration:none}
.edits .still{display:block;overflow:hidden;position:relative;aspect-ratio:1.5;background:var(--panel);border-radius:9px;margin-bottom:14px}
.still img{display:block;width:100%;height:100%;object-fit:cover}
.still span{position:absolute;inset-inline-start:10px;bottom:10px;padding:4px 10px;background:#101010e8;color:white;font:600 .84rem/1.6 Cairo,sans-serif;border-radius:5px}
.clip:hover h3{text-decoration:underline;text-underline-offset:5px}
@media(prefers-reduced-motion:no-preference){.clip img{transition:transform .35s ease}.clip:hover img{transform:scale(1.04)}}
.frame{display:grid;grid-template-columns:1fr 1.1fr;gap:clamp(22px,5vw,64px);align-items:center}
.frame video{display:block;max-width:100%;height:auto;border-radius:10px;background:#181818}
.frame figcaption{font-size:.9rem;margin-top:10px}
.choices{display:grid;grid-template-columns:1fr 1fr;gap:clamp(14px,2vw,26px);margin-top:24px}
.choices article{padding:clamp(18px,3vw,30px);border:1px solid var(--line);border-radius:10px;background:var(--panel)}
.choices article{scroll-margin-top:90px}.choices h3{font-size:1.4rem;line-height:1.5;margin:6px 0 12px}
.choices .act{gap:8px 18px}
.choices a{line-height:1.55}
@media(max-width:760px){.choices{grid-template-columns:minmax(0,1fr)}}
.director .brief p{max-width:68ch}
@media(max-width:760px){
.bio,.edits,.frame{grid-template-columns:minmax(0,1fr)}
.bio .face{width:min(100% - 12px,350px);justify-self:center}
.bio h1{font-size:clamp(2.5rem,11vw,4rem)}
.bio .intro{font-size:1rem}
.bio .face img{aspect-ratio:1.1;object-position:center 7%}
.edits{gap:32px}.edits .still{aspect-ratio:1.7}
.director .act{gap:10px 16px;margin-top:18px}
.studio-facts{padding:16px 0}
}
@media(max-width:500px){.case-nav-links{gap:8px}.case-nav-links a:not(.case-language){display:none}.case-logo{width:138px}}
`;
const alternates=[['ar',root+'/'+route],['en',root+'/en/'+route],['x-default',root+'/'+route]];
let rows='';
for(const en of [false,true]){
  const t=(ar,english)=>en?english:ar;
  const base=t('/','/en/'),lang=t('ar','en'),dir=t('rtl','ltr');
  const href=base+route,url=root+href;
  const home='.'+base+'index.html';
  const source=read(home);
  const org=JSON.parse(source.match(ld)[1])['@graph'].find(n=>n['@type']==='Organization');
  assert.equal(org.founder['@id'],personId);
  const name=t('جودكس ديب','Joudx Deeb');
  const role=t('مدير إبداعي وصانع أفلام بالذكاء الاصطناعي','Creative Director & AI Filmmaker');
  const title=t('جودكس ديب | مخرج إعلانات بالذكاء الاصطناعي في دمشق | سينيلوجيك','Joudx Deeb | AI Filmmaker & Creative Director in Damascus | Cinelogic');
  const desc=t('جودكس ديب مؤسس سينيلوجيك في دمشق. شاهد كيف يخرج إعلانات المنتجات وأفلام العلامات التجارية من خلال أعمال لشركة I ورويال كلين والفرح غورميه.',
    'Joudx Deeb founded Cinelogic in Damascus. Explore his creative direction for product ads, service campaigns and brand films in Syria, Germany and the UAE.');
  const bio=t('أسس جودكس ديب استوديو سينيلوجيك في دمشق، سوريا. يقود كتابة الفكرة وإخراج المشاهد ومراجعة الصورة والصوت. من قطرة عطر إلى مكالمة بالألمانية، يبدأ كل إعلان بسؤال واحد. شو لازم يضل ببال المشاهد بعد آخر لقطة؟',
    'Joudx Deeb founded Cinelogic in Damascus, Syria. He develops scripts, directs scenes and reviews the final picture and sound. Whether the starting point is a drop of fragrance or a phone call in German, he asks one question. What should the viewer remember when the film ends?');
  const work=[
    ['company-i','fragrance-commercial',t('شركة I','Company I'),t('دمشق · إعلان منتج','Damascus · Product film'),
      t('كيف نخلي المشاهد يتخيل الرائحة؟ تتبع الكاميرا خيطا من السائل الذهبي حول العبوة حتى يتحول إلى رذاذ. تجمع الحركة بين ملمس السائل وخفة العطر.',
        'What does a fragrance look like? The camera follows a ribbon of golden liquid around the bottle until it turns to mist. A single movement connects the weight of liquid to the lightness of scent.'),
      'case-studies/company-i/',t('قارن أربعة أفلام للمنتجات','Compare four product films')],
    ['royal-clean','one-call',t('رويال كلين','Royal Clean'),t('كولن · إعلان خدمة','Cologne · Service campaign'),
      t('يبدأ الإعلان بمكالمة بالألمانية. راقب كيف تربط نبرة الصوت وردة فعل المتحدث بين اللقطات. يتعرف المشاهد على المشكلة قبل أن يرى الخدمة.',
        'A phone call in German opens the film. Listen for the changes in tone and watch how the speaker reacts across cuts. The viewer understands the problem before seeing the service.'),
      'case-studies/royal-clean/',t('شاهد زوايا الحملة الثلاث','Explore three campaign ideas')],
    ['al-farah-gourmet','brand-story',t('الفرح غورميه','Al Farah Gourmet'),t('أبوظبي · قصة علامة تجارية','Abu Dhabi · Brand story'),
      t('من أين تبدأ قصة علامة غذائية؟ يبدأ الفيلم من أبوظبي ويتتبع توسع العلامة. تعيدنا لقطات الطعام القريبة إلى التجربة التي يعرفها الزبون.',
        'Where does a food brand’s story begin? The film traces its growth from Abu Dhabi. Close-ups of the food bring that history back to the experience customers know.'),
      'projects/al-farah-gourmet/',t('استكشف المشروع','Explore the project')]
  ].map(([id,slug,brand,market,note,detail,label])=>{
    const film=clients.find(c=>c.slug===id).projects.flatMap(p=>p.films).find(f=>f.slug===slug);
    const seconds=meta[film.youtube].durationSeconds;
    const time=Math.floor(seconds/60)+':'+String(seconds%60).padStart(2,'0');
    return {slug,brand,market,note,detail,label,time,watch:base+'watch/'+id+'/'+slug+'/',title:film.title[lang],image:'https://i.ytimg.com/vi/'+film.youtube+'/hqdefault.jpg'};
  });
  // Offer planning examples with the same running time as each published film.
  const examples=[
    ['company-i','micellar-ad','products',t('شركة I · منتجات العناية','Company I · Skin care'),
      t('شو بيميز المنتج؟','What makes the product stand out?'),
      t('جرب توقف إعلان الميسلار والتونر عند أول ظهور للعبوتين. هل تقدر تميز كل منتج من لونه واسمه على شاشة الموبايل؟',
        'Pause the micellar water and toner ad when the two bottles appear. Can you tell them apart by colour and name on a phone?')],
    ['royal-clean','after-renovation','other',t('رويال كلين · خدمات التنظيف','Royal Clean · Cleaning services'),
      t('إمتى بيحتاجك الزبون؟','When does a customer need you?'),
      t('في الفترة بين انتهاء الترميم والانتقال للبيت، شو لازم يتنظف؟ راقب كيف يربط الإعلان خدمة رويال كلين بموعد السكن.',
        'Renovation is over and move-in day is close. What still needs cleaning? Watch how Royal Clean connects the service to that deadline.')]
  ].map(([id,slug,sector,brand,question,note])=>{
    const film=clients.find(c=>c.slug===id).projects.flatMap(p=>p.films).find(f=>f.slug===slug);
    const seconds=meta[film.youtube].durationSeconds;
    const watch=base+'watch/'+id+'/'+slug+'/';
    assert(fs.existsSync('.'+watch+'index.html'));
    const options=read('.'+base+'estimate/index.html').match(/<select name="seconds">([\s\S]*?)<\/select>/)[1];
    assert(options.includes('value="'+seconds+'"'), 'Missing budget planner duration');
    return {slug,brand,question,note,watch,title:film.title[lang],length:seconds+t(' ثانية',' sec'),
      plan:base+'estimate/?sector='+sector+'&amp;seconds='+seconds+'#planner'};
  });
  const person={...org.founder,url,jobTitle:role,image:root+portrait,description:bio,worksFor:{'@id':orgId},knowsAbout:['AI filmmaking','Creative direction','Product advertising','Brand storytelling']};
  const schema={'@context':'https://schema.org','@graph':[
    {'@type':'ProfilePage','@id':url+'#profile',url,inLanguage:lang,name:title,description:desc,mainEntity:{'@id':personId},about:{'@id':personId},isPartOf:{'@id':root+'/#website'},breadcrumb:{'@id':url+'#crumbs'},hasPart:[...work,...examples].map(f=>({'@type':'WebPage',url:root+f.watch,name:f.title}))},
    person,{'@type':'Organization','@id':orgId,name:'Cinelogic',alternateName:'سينيلوجيك',url:root+'/',logo:org.logo,sameAs:org.sameAs,address:org.address,founder:{'@id':personId}},
    {'@type':'BreadcrumbList','@id':url+'#crumbs',itemListElement:[{'@type':'ListItem',position:1,name:'Cinelogic',item:root+base},{'@type':'ListItem',position:2,name,item:url}]}
  ]};
  const cta=`<a class="gold" href="${base}#briefForm">${t('ناقش مشروعك مع جودكس','Discuss your project')} <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M3 13L13 3M4 3h9v9"/></svg></a>`;
  const profile=`<!doctype html>
<html lang="${lang}" dir="${dir}"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${escape(title)}</title><meta name="description" content="${escape(desc)}">
<link rel="canonical" href="${url}">${alternates.map(([language,ref])=>`<link rel="alternate" hreflang="${language}" href="${ref}">`).join('')}
<meta property="og:type" content="profile"><meta property="og:site_name" content="Cinelogic">
<meta property="og:url" content="${url}"><meta property="og:title" content="${escape(title)}"><meta property="og:description" content="${escape(desc)}">
<meta property="og:image" content="${root+portrait}"><meta property="og:image:alt" content="${name}"><meta name="twitter:card" content="summary">
<link rel="icon" href="/assets/cinelogic-icon.svg"><link rel="stylesheet" href="/assets/fonts/fonts.css"><link rel="stylesheet" href="/assets/project-page.css">
<script>try{if(localStorage.getItem('cinelogic-theme')==='cream')document.documentElement.dataset.theme='cream'}catch{}</script>
<style>${style}</style><script type="application/ld+json">${json(schema)}</script></head><body>
<header class="case-header"><nav class="case-wrap case-nav" aria-label="${t('القائمة الرئيسية','Main navigation')}">
<a href="${base}"><img class="case-logo" width="710" height="100" src="/assets/cinelogic-wordmark.svg" alt="Cinelogic"><img class="case-logo case-logo-light" width="710" height="100" src="/assets/cinelogic-wordmark-light-bg.svg" alt="Cinelogic"></a>
<div class="case-nav-links"><a href="#films">${t('أعمال مختارة','Selected work')}</a><a href="${base}#services">${t('الخدمات','Services')}</a><a class="case-language" lang="${t('en','ar')}" href="${t('/en/','/')+route}">${t('English','العربية')}</a></div>
</nav></header>
<main class="case-wrap director">
<div class="bio"><div>
<p class="k">${t('مؤسس سينيلوجيك · دمشق، سوريا','Founder of Cinelogic · Damascus, Syria')}</p>
<h1>${name}</h1>${en?'':'<span class="tag" dir="ltr">JOUDX DEEB</span>'}
<p class="role">${escape(role)}</p><p class="intro">${escape(bio)}</p>
<div class="act">${cta}<a href="${base}watch/cinelogic/showreel/">${t('شاهد عرض الأعمال','Watch the showreel')}</a></div></div>
<figure class="face"><img src="${portrait}" alt="${name}" width="1152" height="1536" fetchpriority="high"></figure></div>
<dl class="studio-facts" aria-label="${t('سينيلوجيك بالأرقام','Cinelogic studio totals')}">
<div><dt dir="ltr">80+</dt><dd>${t('عملا إنتاجيا','Studio productions')}</dd></div>
<div><dt dir="ltr">10+</dt><dd>${t('عملاء مستمرين','Ongoing clients')}</dd></div>
<div><dt>3</dt><dd>${t('دول · سوريا والإمارات وألمانيا','Countries · Syria, UAE and Germany')}</dd></div></dl>
<section id="films"><p class="k">${t('من أعمال سينيلوجيك','Selected work from Cinelogic')}</p>
<h2>${t('ثلاثة أفلام، وثلاثة قرارات إخراجية','Three films, three directing choices')}</h2>
<ul class="edits">${work.map(f=>`<li id="${f.slug}"><a class="clip" href="${f.watch}" aria-label="${escape(t('شاهد ','Watch ')+f.title)}"><span class="still"><img src="${f.image}" loading="lazy" referrerpolicy="no-referrer" width="480" height="360" alt=""><span dir="ltr">▶ ${f.time}</span></span><span class="k">${f.market}</span><h3>${f.brand}</h3></a><p>${f.note}</p><a class="more" href="${base+f.detail}">${f.label}</a></li>`).join('')}</ul>
</section>
<section id="duration" aria-labelledby="pick-length">
<p class="k">${t('من الفكرة إلى الميزانية','From concept to budget')}</p>
<h2 id="pick-length">${t('إعلان 15 أو 30 ثانية؟','Should your ad run for 15 or 30 seconds?')}</h2>
<p>${t('إذا عندك ميزة واحدة بتبين من أول لقطة، جرب 15 ثانية. إذا بدك توضح مشكلة الزبون وكيف بتنحل، ابدأ بنصف دقيقة. شاهد المثال الأقرب لمشروعك وافتح الحاسبة بنفس المدة.',
'Try 15 seconds for one feature you can show in a single shot. Allow 30 seconds to introduce a customer’s problem and show the solution. Watch an example, then open the planner with its running time selected.')}</p>
<div class="choices">${examples.map(e=>`<article id="${e.slug}"><p class="k">${e.brand}</p><h3>${e.question}</h3><p>${e.note}</p>
<div class="act"><a href="${e.watch}">${t('شاهد الإعلان','Watch ad')} · ${e.length}</a><a class="gold" href="${e.plan}">${t('خطط لإعلان','Plan a spot')} · ${e.length}</a></div></article>`).join('')}</div>
</section>
<section class="frame"><div><p class="k">${t('داخل الاستوديو','Inside the studio')}</p><h2>${t('ماذا يتحرك في الكادر؟','What moves in the frame?')}</h2>
<p>${t('راقب قطرات الماء أولا، ثم شغل اللقطة من جديد وركز على حواف الزجاجة. بهذه الطريقة يراجع جودكس حركة التفاصيل وثبات المنتج قبل اعتماد المشهد.',
'Follow the water droplets first. Replay the shot and watch the edges of the bottle. This is how Joudx checks small movements and product consistency before approving a shot.')}</p>
<div class="act"><a href="${base}learn/product-animation/">${t('جرب تحريك المنتج خطوة بخطوة','Try the product animation lesson')}</a>
<a href="${base}learn/character-consistency/">${t('تعلم تثبيت الشخصية بين اللقطات','Keep characters consistent across shots')}</a></div>
<div class="act"><a href="${base}learn/">${t('دروس صناعة فيديو AI','AI video lessons')}</a><a href="${base}training/">${t('تدريب خاص مع جودكس ديب','Private coaching with Joudx Deeb')}</a></div></div>
<figure><video controls muted playsinline preload="none" width="800" height="450" poster="/assets/videos/fragrance-frame.webp" src="/assets/videos/fragrance-motion.mp4" aria-label="${t('تمرين صامت لحركة الماء على الزجاج','Silent study of water on glass')}"></video>
<figcaption>${t('تجربة حركة من سينيلوجيك · لقطة صامتة','Cinelogic motion study · Silent shot')}</figcaption></figure></section>
<section class="brief"><p class="k">${t('العمل مع جودكس','Working with Joudx')}</p>
<h2>${t('شو بدك يتذكر زبونك؟','What should your customer remember?')}</h2>
<p>${t('أرسل صورة المنتج أو رابط الخدمة، واذكر مين بدك توصل له ووين رح تعرض الإعلان. يراجع جودكس الفكرة معك قبل تحديد المشاهد والمقاسات. تبدأ مشاريع سينيلوجيك من 35 دولارا حسب نطاق الإنتاج.',
'Send a product photo or a link to your service, who you want to reach and where the film will run. Joudx reviews the idea with you before planning shots and formats. Cinelogic projects start at US$35 depending on scope.')}</p>
<div class="act">${cta}<a href="${base}estimate/">${t('خطط لميزانيتك','Plan your budget')}</a><a href="${base}services/ai-video-damascus/">${t('إنتاج الفيديو في دمشق','Video production in Damascus')}</a></div></section></main>
<footer class="case-wrap client-footer"><a href="${base}">CINELOGIC</a> · JOUDx</footer>
<script defer src="/assets/brief.js"></script></body></html>
`;
  fs.mkdirSync('.'+href,{recursive:true});
  write('.'+href+'index.html',profile);
  rows+='<url><loc>'+url+'</loc>'+alternates.map(([language,ref])=>`<xhtml:link rel="alternate" hreflang="${language}" href="${ref}"/>`).join('')+'</url>\n';
}
const map=read('sitemap.xml');
assert(!map.includes('<loc>'+root+'/'+route+'</loc>'));
write('sitemap.xml',map.replace('</urlset>',rows+'</urlset>'));

