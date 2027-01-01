// Generated after localization and watch pages. All film counts and timings come from the public portfolio.
const fs = require('node:fs');
const clients = require('../assets/projects.json');
const meta = require('../assets/video-metadata.json');
const services = require('../assets/services.json');
const root = 'https://cinelogic.net';
const esc = s => String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;');
const client = id => clients.find(g=>g.slug===id);
const films = id => client(id).projects.flatMap(p=>p.films);
const duration = f=>meta[f.youtube].durationSeconds;
const sectors = [
  {
    slug:'real-estate',brand:'smart-touch',service:'cinematic-advertising',
    label:['العقارات والديكور','Property & interiors'],
    title:['إنتاج إعلانات عقارية بالذكاء الاصطناعي','AI real estate video production'],
    line:['من مخطط الفيلا إلى حجز المعاينة','From a villa plan to a viewing request'],
    intro:['كيف تظهر مساحة غرفة الجلوس وعلاقتها بالشرفة في ثوان؟ نبني مسار الكاميرا على مخطط العقار، وننتقل من المدخل إلى نقطة البيع الأهم قبل دعوة المشاهد لحجز معاينة.','A wide shot can hide how a living room connects to the terrace. We plan a camera move around the actual floor plan, reveal the strongest feature and end with a viewing invitation.'],
    example:['في فيلم اللمسة الذكية نرى أثر الإضاءة في تفاصيل الفيلا. يمكن استخدام الفكرة لإبراز الخامات أو مقارنة أجواء النهار والمساء.','The Smart Touch film shows how lighting shapes a villa interior. Use the approach to highlight finishes or compare day and evening settings.'],
    need:['أرسل مخططا معتمدا وصور الموقع وميزة واحدة تهم المشتري. حدد إن كان العقار قائما أو قيد الإنشاء.','Send an approved plan, location photos and one feature a buyer should remember. Tell us whether the property is built or proposed.'],
    q:['هل يمكن تسويق مشروع قبل اكتماله؟','Can I advertise a development before completion?'],
    a:['نعم، باستخدام المخططات والتصاميم المعتمدة مع وسم المشاهد التصورية بوضوح. نراجع الأبعاد والإطلالات معك قبل اعتماد الفيلم.','Yes. We can use approved plans and clearly label concept imagery. We review proportions and views with you before approval.'],
    action:['خطط لإعلان عقاري','Plan a property ad']
  },
  {
    slug:'restaurants',brand:'al-farah-gourmet',service:'brand-storytelling',
    label:['المطاعم والأغذية','Restaurants & food'],
    title:['إنتاج إعلانات مطاعم وأغذية بالذكاء الاصطناعي','AI food and restaurant commercials'],
    line:['إطلاق طبق جديد أو سرد قصة المطعم','Launch a dish or tell your restaurant story'],
    intro:['لإطلاق طبق جديد نبدأ بلقطة تبرز قوامه، ثم نظهر طريقة التقديم الفعلية وطريقة الطلب. وللتعريف بالمطعم نختار قصة من مطبخه أو بداياته ونبني الفيلم حولها.','For a menu launch we open on texture, reveal the real serving and show how to order. For a brand film we start with a story from the kitchen or the people behind it.'],
    example:['شاهد قصة الفرح غورميه من التأسيس إلى التوسع. إذا كان هدفك طلبات التوصيل، شاهد أيضا كيف ربطنا العلامة برحلة الطلب في إعلان BeeORDER.','See how Al Farah Gourmet grew from its beginnings. For a delivery campaign, compare the way the BeeORDER commercial follows an order through the city.'],
    need:['صور الطبق كما يصل للعميل، المكونات الأساسية، تغليف التوصيل، الفرع، ورابط الطلب أو الحجز.','Share a photo of the actual serving, ingredients, delivery packaging, branch and ordering or booking link.'],
    q:['كيف نحافظ على شكل الوجبة في الإعلان؟','How do you match the dish served in the restaurant?'],
    a:['نعتمد صورة مرجعية للحصة والتزيين ونراجعها مع المطعم. يمكن دمج لقطة حقيقية للطبق مع خلفية مولدة عندما تكون التفاصيل الدقيقة أساسية.','We agree on a portion and garnish reference with the restaurant. For precise details, we can combine real food footage with a generated setting.'],
    action:['خطط لإعلان المطعم','Plan a restaurant ad']
  },
  {
    slug:'ecommerce',brand:'joudx-store',service:'short-films-social',
    label:['المتاجر الإلكترونية','Ecommerce'],
    title:['إعلانات فيديو للمتاجر الإلكترونية بالذكاء الاصطناعي','AI ecommerce video ads for online stores'],
    line:['من مشاهدة الريلز إلى صفحة الشراء','Connect the Reel to the product page'],
    intro:['عندما يضم متجرك عشرات الخيارات، نختار عرضا واحدا وفئة مشترين واحدة. نعرض المشكلة في البداية، ثم نوضح طريقة الاستفادة من العرض ونختم بالخطوة التي ينتظرها العميل في صفحة الشراء.','When a store has dozens of offers, focus each ad on one audience and one offer. We open on the problem, demonstrate the benefit and end with the same next step shoppers see on the landing page.'],
    example:['يجمع إعلان JOUDX STORE عدة خدمات رقمية تحت فكرة واحدة. لمنتج مادي، شاهد كيف يظهر استخدام العبوة في إعلان المعطر.','The JOUDX STORE film ties several digital services to one idea. For a physical product, see how the fragrance ad features the spray bottle.'],
    need:['رابط صفحة المنتج والعرض الحالي وشروطه وصور المنتج ومكان النشر. نحدد معا هل الهدف هو الشراء المباشر أم بدء محادثة.','Share the product URL, current offer and terms, product photos and channel. Choose a direct purchase or a conversation as the next step.'],
    q:['هل يمكن تجربة بدايتين للإعلان نفسه؟','Can I test two openings for the same ad?'],
    a:['نعم. يمكن تثبيت العرض والمدة والنهاية وتغيير أول لقطة فقط. اطلب نسختين عند التسعير وقارن الطلبات المؤهلة لكل نسخة بعد النشر.','Yes. Keep the offer, duration and ending fixed and vary the opening shot. Include both edits in the brief and compare qualified enquiries after launch.'],
    action:['خطط لإعلان المتجر','Plan a store campaign']
  },
  {
    slug:'products',brand:'company-i',service:'product-films',
    label:['المنتجات والعناية','Products & beauty'],
    title:['إعلانات العطور ومستحضرات العناية بالذكاء الاصطناعي','AI commercials for fragrance and beauty brands'],
    line:['إظهار العبوة والملمس وهوية المنتج','Show packaging, texture and brand details'],
    intro:['في إعلان المعطر نستخدم انعكاس الضوء وحركة الرذاذ لنقل إحساس يصعب تصويره. أما في مستحضرات العناية فنرتب اللقطات حول القوام وطريقة الاستخدام واسم المنتج على العبوة.','Light and mist can suggest a fragrance the viewer cannot smell. For skin care, we build the shot list around texture, application and a clear view of the label.'],
    example:['قارن حركة السائل الذهبي في إعلان المعطر بالتكوين المباشر لعبوة الميسلار. يخدم كل اختيار هدفا مختلفا عند إطلاق منتج واحد أو تقديم مجموعة.','Compare the golden liquid in the fragrance commercial with the direct composition of the micellar bottle. The visual priorities change between a single launch and a range film.'],
    need:['صور أمامية وجانبية للعبوة، ملف الشعار، لون السائل، والنص المعتمد للملصق. حدد إن كان المنتج منفردا أو ضمن مجموعة.','Send front and side views, logo artwork, liquid colour and approved label copy. Specify whether this is one product or a range.'],
    q:['هل تبقى الكتابة على العبوة مقروءة؟','How do you keep label text legible?'],
    a:['نقارن لقطات المنتج بالمرجع الأصلي. عند الحاجة نركب الملصق من ملف التصميم أو نستخدم صورة حقيقية للعبوة في اللقطة الختامية.','We compare product shots with the reference. Where necessary, we composite the original artwork or use a real packshot for the closing frame.'],
    action:['خطط لإطلاق منتج','Plan a product launch']
  }
];
const stories=[
 {slug:'royal-clean',label:['رويال كلين','Royal Clean'],
 kind:['إعلان خدمة','Service campaign'],
 question:['كيف نبني الثقة قبل أول زيارة؟','How do we build trust before the first visit?'],
 title:['كيف قدمنا خدمات رويال كلين في كولن بثلاثة إعلانات؟','How three ads introduced Royal Clean in Cologne'],
 intro:['قبل أن يسلم مدير مكتب مفتاحه لفريق تنظيف، يريد أن يعرف من سيدخل المكان وكيف سيتعامل معه. في حملة رويال كلين في كولن بألمانيا، بدأ أحد الأفلام بلقاء صاحب الشركة مع عميل جديد.','Before handing over the keys, an office manager wants to know who will enter the building and how the team will care for it. One Royal Clean film in Cologne, Germany, opens with the owner meeting a new client.'],
 ask:['من يطلب الخدمة؟ ما الذي يجعله يتردد؟ وما أول خطوة تريد منه أن يتخذها؟ يختلف إعلان يخاطب مدير مكتب عن إعلان لعائلة تستعد للانتقال إلى بيتها بعد الترميم.','Who needs the service? What might stop them from calling? What should they do next? An office manager and a family moving into a renovated home have different concerns.'],
 detail:['في إعلان المكتب، يستمع صاحب الشركة لاحتياجات العميل قبل شرح خطة التنظيف. في إعلان المنزل، نرى ما يفصل انتهاء الترميم عن جاهزية البيت للسكن. وفي الفيلم الثالث تبدأ القصة بمكالمة، مع حوار بالألمانية وشخصيات تحافظ على مظهرها بين اللقطات.','In the office ad, the owner listens before explaining the cleaning plan. The second film shows the work between finishing a renovation and moving in. The third starts with a phone call and uses German dialogue and consistent characters across shots.'],
 apply:['أرسل لنا اسم الخدمة والمدينة وأكثر سؤال يطرحه عملاؤك قبل الحجز. نستخدم السؤال لاختيار المشهد الأول، ثم نحدد ما يستحق أن يراه المشاهد قبل أن يتصل.','Send your service, city and the question customers most often ask before booking. We use it to choose the opening scene and decide what viewers need to see before they call.'],
 service:'cinematic-advertising',sector:'other'},
 {slug:'company-i',label:['شركة I','Company I'],kind:['إعلان منتج','Product campaign'],
 question:['كيف نميز كل منتج ضمن مجموعة واحدة؟','How can each product stand out in a range?'],
 title:['كيف قدمنا منتجات شركة I في أربعة أفلام؟','How we introduced Company I products in four films'],
 ask:['هل تريد إطلاق منتج واحد أم تقديم المجموعة؟ ما التفصيل الذي يجب أن يتذكره المشتري؟ وأين سيشاهد الإعلان؟ تحدد الإجابات أي عبوة تظهر أولا ومتى ننتقل إلى لقطة المجموعة.','Are you launching one product or introducing a range? Which detail should buyers remember? Where will they see the ad? These answers shape the first shot and when to reveal the whole range.'],
 apply:['أرسل صور العبوات والشعار وحدد المنتج الأهم ومنصة النشر. نختار معك اللقطة التي تظهر ميزته، ونراجع وضوح الاسم والملصق على مقاس الشاشة المستهدف.','Send packshots, your logo, the lead product and the channel. We choose a shot that shows its distinctive feature and check that the name and label stay readable at the target size.'],
 intro:['التحدي البصري هو تمييز المعطر والتونر والميسلار مع إبقاء هوية شركة I واضحة. أعطينا كل عبوة لقطة تعرف بها، ثم جمعنا المنتجات بإيقاع موسيقي واحد.','Each bottle needed a distinct introduction while keeping Company I recognisable. We gave the fragrance, toner and micellar water their own shots, then brought the range together through music.'],
 detail:['في إعلان المعطر تتبع الكاميرا السائل والرشاش على خلفية داكنة. في التونر والميسلار يترك التكوين مساحة لقراءة العبوة. وفي فيلم المجموعة تربط الموسيقى بين المنتجات خلال 95 ثانية.','The fragrance spot follows the liquid and spray against a dark background. Toner and micellar compositions leave space for the label. Music connects the full collection across a 95-second cut.'],
 service:'product-films',sector:'products'}
];
const dimensions=require('../assets/image-dimensions.json');
const paths=[];
let extraMap='',directory='\n## Project planning · تخطيط المشروع\n\nProjects start at US$35. Quotes depend on the brief. تبدأ أسعار المشاريع من 35 دولارا ويحدد السعر النهائي حسب المشروع.\n';
for (const i of [0,1]) {
  const en=!!i, lang=en?'en':'ar', base=en?'/en/':'/', t=(ar,en)=>i?en:ar;
  const link=(path,text,cls='')=>`<a class="${cls}" href="${base}${path}">${esc(text)}</a>`;
  const estimate=(key='')=>link('estimate/'+(key?'?sector='+key:''),t('خطط لميزانيتك','Plan your budget'),'quote-action');
  const quote=link('#briefForm',t('اطلب عرض سعر','Request a quote'),'case-contact');
  const service=slug=>link('services/'+slug+'/',services.find(s=>s.slug===slug).heading[lang]);
  const storyLink=x=>link('case-studies/'+x.slug+'/',t('مثال على ','Example · ')+x.kind[i]+' · '+x.label[i]);
  const watch=(id,film=films(id)[0])=>link('watch/'+id+'/'+film.slug+'/',film.title[lang]+' · '+duration(film)+t(' ثانية',' sec'),'growth-film');
  const poster=id=>{
    const src=client(id).poster.replace(/^assets\//,'/assets/');
    const {width,height}=dimensions[src];
    return `<a class="growth-poster" href="${base}projects/${id}/"><img width="${width}" height="${height}" src="${src}" alt="${esc(client(id).name[i])}" fetchpriority="high"><span>${t('شاهد أعمال','View work for')} ${esc(client(id).name[i])} ↗</span></a>`;
  };
  const guide=link('ai-vs-traditional-ads/',t('تكلفة إعلان AI مقابل التصوير التقليدي','AI vs. traditional filming costs'));
  const local='services/ai-video-damascus/',learn='services/learn-ai-video/';
  const hireLink=link(local,t('إنتاج فيديو AI في دمشق وسوريا','AI video production in Damascus'));
  const learnLink=link(learn,t('كيف أعمل فيديو AI من صورة؟','Make an AI video from a photo'));
  function page(path,title,desc,body,type='WebPage',faqs=[],extraHead=''){
    const self=root+base+path, ar=root+'/'+path, english=root+'/en/'+path;
    const name=title+t(' | سينيلوجيك',' | Cinelogic');
    const node={'@type':type,'@id':self+'#main',url:self,name:title,description:desc,inLanguage:lang};
    if(type==='Service')node.provider={'@type':'Organization','@id':root+'/#organization',name:'Cinelogic',url:root+'/'};
    else node.isPartOf={'@id':root+'/#website'};
    if(type==='Article')Object.assign(node,{headline:title,author:{'@type':'Organization',name:'Cinelogic',url:root+'/'}});
    if(path==='training/'){
      node.serviceType=t('تدريب فردي على صناعة الفيديو بالذكاء الاصطناعي','One-to-one AI video coaching');
      node.provider.founder={'@type':'Person','@id':root+'/#founder',name:'Joudx Deeb',url:root+base+'joudx-deeb/'};
    }
    if(path.startsWith('learn/') && type==='Article'){
      node.author['@id']=root+'/#organization';
      node.educationalLevel=t('مبتدئ','Beginner');
      if(path.endsWith('/product-animation/'))node.image=root+'/assets/videos/fragrance-frame.webp';
    }
    if(path===local){
      faqs=faqs.concat([
        [t('وين بلاقي حدا يعمل ريلز لمتجري بسوريا؟','Who makes product Reels for shops in Syria?'),
         t('ينتج استوديو سينيلوجيك في دمشق ريلز للمتاجر. شاهد إعلان الميسلار لشركة I كمثال، ثم أرسل صورة منتجك واسم المنصة وطريقة الطلب التي تناسب زبائنك.','Cinelogic in Damascus produces Reels for shops. Watch the Company I micellar spot, then share a packshot, the platform and how customers should order.')],
        [t('مين بيشرف على إخراج الفيديو في سينيلوجيك؟','Who directs AI video at Cinelogic?'),
         t('جودكس ديب هو مؤسس سينيلوجيك ومديرها الإبداعي في دمشق. تعرض صفحته أمثلة من أفلام المنتجات والخدمات وطريقة اختيار اللقطات ومراجعتها.','Joudx Deeb is the founder and creative director of Cinelogic in Damascus. His portfolio shows product and service films and explains how he selects and reviews shots.')]
      ]);
      node.serviceType=t('إنتاج إعلانات الفيديو بالذكاء الاصطناعي','AI commercial video production');
      node.areaServed=[{'@type':'City',name:'Damascus'},{'@type':'Country',name:'Syria'}];
      node.provider.alternateName='سينيلوجيك';
      node.provider.address={'@type':'PostalAddress',addressLocality:'Damascus',addressCountry:'SY'};
      node.provider.founder={'@type':'Person','@id':root+'/#founder',name:'Joudx Deeb',url:root+base+'joudx-deeb/'};
      node.subjectOf=['company-i','royal-clean'].map(id=>({'@type':'Article',url:root+base+'case-studies/'+id+'/'}));
    }
    if(path===learn||path.startsWith('case-studies/'))body+='<div class="growth-links">'+link('joudx-deeb/',t('تعرف على المخرج جودكس ديب','Meet creative director Joudx Deeb'))+'</div>';
    if(path===learn||path===local||path==='services/production-guides/')
      body+='<div class="growth-links">'+academy.hub+academy.coaching+'</div>';
    if(path===learn){
      node.author['@id']=root+'/#organization';
      node.image=root+'/assets/videos/fragrance-frame.webp';
      node.educationalLevel=t('مبتدئ','Beginner');
    }
    if(path==='services/production-guides/')body+='<div class="growth-links">'+hireLink+learnLink+'</div>';
    const graph=[node,{'@type':'BreadcrumbList',itemListElement:[{'@type':'ListItem',position:1,name:'Cinelogic',item:root+base},{'@type':'ListItem',position:2,name:title,item:self}]}];
    if(faqs.length)graph.push({'@type':'FAQPage',inLanguage:lang,mainEntity:faqs.map(([q,a])=>({'@type':'Question',name:q,acceptedAnswer:{'@type':'Answer',text:a}}))});
    const html=`<!doctype html>
<html lang="${lang}" dir="${en?'ltr':'rtl'}"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(name)}</title><meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${self}"><link rel="alternate" hreflang="ar" href="${ar}"><link rel="alternate" hreflang="en" href="${english}"><link rel="alternate" hreflang="x-default" href="${ar}">
<meta property="og:url" content="${self}"><meta property="og:type" content="${type==='Article'?'article':'website'}"><meta property="og:title" content="${esc(name)}"><meta property="og:description" content="${esc(desc)}"><meta property="og:image" content="${root}/assets/og-cinelogic.png"><meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/assets/cinelogic-icon.svg"><link rel="stylesheet" href="/assets/fonts/fonts.css"><link rel="stylesheet" href="/assets/project-page.css">
<script>try{if(localStorage.getItem('cinelogic-theme')==='cream')document.documentElement.dataset.theme='cream'}catch{}</script>
<script type="application/ld+json">${JSON.stringify({'@context':'https://schema.org','@graph':graph})}</script>
${extraHead}</head><body><header class="case-header"><nav class="case-wrap case-nav"><a href="${base}"><img class="case-logo" width="710" height="100" src="/assets/cinelogic-wordmark.svg" alt="Cinelogic"><img class="case-logo case-logo-light" width="710" height="100" src="/assets/cinelogic-wordmark-light-bg.svg" alt="Cinelogic"></a><div class="case-nav-links">${link('#industries',t('القطاعات','Industries'))}${link('#work',t('أعمالنا','Our work'))}<a class="case-language" lang="${t('en','ar')}" href="${en?ar:english}">${t('EN','العربية')}</a></div></nav></header>
<main class="case-wrap growth">${body}${faqs.map(([q,a])=>`<section><h2>${esc(q)}</h2><p>${esc(a)}</p></section>`).join('')}
<nav class="growth-links">${path==='training/'?'':quote}${link('#services',t('كل الخدمات','All services'))}${link('#contact',t('وسائل التواصل','Contact us'))}</nav></main>
<footer class="case-wrap client-footer">CINELOGIC · AI FILMMAKING & CREATIVE STUDIO</footer><script defer src="/assets/brief.js"></script></body></html>\n`;
    const folder='.'+base+path;
    fs.mkdirSync(folder,{recursive:true});fs.writeFileSync(folder+'index.html',html);
    paths.push(self);
    extraMap+=`  <url><loc>${self}</loc><xhtml:link rel="alternate" hreflang="ar" href="${ar}"/><xhtml:link rel="alternate" hreflang="en" href="${english}"/><xhtml:link rel="alternate" hreflang="x-default" href="${ar}"/></url>\n`;
    if(path==='learn/')directory+=`\n## ${t('دروس مجانية وتدريب فردي برسوم منفصلة','Free lessons and separately priced coaching')}\n\n`;
    if(path==='industries/'+sectors[0].slug+'/')directory+=`\n## ${t('خدمات إنتاج الإعلانات','Advertising production services')}\n\n`;
    directory+=`- [${title}](${self})\n`;
  }
  const academy=require('./academy.cjs')({page,t,link,watch,films,duration,esc,base,hireLink,learnLink});
  for(const s of sectors){
    const supporting={'restaurants':()=>watch('beeorder'),'ecommerce':()=>watch('company-i'),'products':()=>watch('company-i',films('company-i')[2]),'real-estate':()=>link('watch/cinelogic/showreel/',t('عرض أعمال الاستوديو','Studio reel'))};
    page('industries/'+s.slug+'/',s.title[i],s.line[i]+t('. شاهد مثالا من أعمال سينيلوجيك واعرف ما تحتاجه لطلب عرض سعر.','. Watch a Cinelogic example and prepare your production brief.'),
    `<div class="growth-top"><div><p class="case-kicker">${s.label[i]}</p><h1>${s.title[i]}</h1><p>${s.intro[i]}</p><div class="growth-links">${link('estimate/?sector='+s.slug,s.action[i],'quote-action')}${quote}</div></div>${poster(s.brand)}</div>
    <section><h2>${s.line[i]}</h2><p>${s.example[i]}</p><div class="growth-links">${watch(s.brand)}${supporting[s.slug]()}</div></section>
    <section><h2>${t('ماذا ترسل لنا؟','What should I send?')}</h2><p>${s.need[i]}</p><div class="growth-links">${service(s.service)}${s.slug==='products'?storyLink(stories[1]):''}</div></section>`,'Service',[[s.q[i],s.a[i]]]);
  }
  for(const s of stories){
    const g=client(s.slug), ff=films(s.slug), total=ff.reduce((v,f)=>v+duration(f),0);
    const facts=[ff.length+' '+t('أفلام','films'),total+' '+t('ثانية إجمالا','seconds in total')].join(' · ');
    page('case-studies/'+s.slug+'/',s.title[i],s.question[i]+' '+s.label[i]+' · '+facts+'. '+t('شاهد كيف ندرس طلبك ونختار فكرة الإعلان.','See how we turn a brief into a film concept.'),
    `<div class="growth-top"><div><p class="case-kicker">${s.kind[i]} · ${s.label[i]}</p><h1>${s.title[i]}</h1><p>${s.intro[i]}</p><p class="growth-facts">${facts}</p></div>${poster(s.slug)}</div>
    <section><h2>${t('ما الذي نسألك عنه قبل كتابة الفكرة؟','What do we ask before writing the concept?')}</h2><p>${s.ask[i]}</p></section>
    <section><h2>${t('كيف ترجمنا الفكرة إلى مشاهد؟','How did the idea translate into scenes?')}</h2><p>${s.detail[i]}</p></section>${academy.compare(s.slug,ff)}
    <section><h2>${t('الأفلام المنشورة','Published films')}</h2><div class="film-list">${ff.map(f=>watch(s.slug,f)).join('')}</div><p>${t('المدة الإجمالية هي مجموع مدد الأفلام المعروضة في هذه الدراسة.','Total runtime is the sum of the films shown in this case study.')}</p></section>
    <section><h2>${t('كيف نبدأ مع مشروعك؟','How do we start on your project?')}</h2><p>${s.apply[i]}</p><div class="growth-links">${link('#briefForm',t('أرسل تفاصيل مشروعك','Share your brief'),'quote-action')}</div></section>
    <div class="growth-links">${service(s.service)}${storyLink(stories.find(x=>x!==s))}${estimate(s.sector)}</div>`,'Article');
  }
  const field=(name,label,choices)=>`<label>${label}<select name="${name}">${choices.map(([value,label])=>`<option value="${value}">${label}</option>`).join('')}</select></label>`;
  const title=t('حاسبة ميزانية الإعلان بالذكاء الاصطناعي','AI commercial budget calculator');
  const price=t('تبدأ أسعار المشاريع من 35 دولارا أمريكيا. يتحدد عرض السعر النهائي حسب المشاهد والحركة والصوت وعدد النسخ.','Projects start at US$35. Your quote depends on the shots, motion, sound and versions required.');
  page('estimate/',title,price,`<p class="case-kicker">CINELOGIC · ${t('تخطيط الإنتاج','Production planning')}</p><h1>${title}</h1><p>${price}</p>
  <form id="planner" class="planner" hidden>
  <div class="inputs">
    ${field('sector',t('القطاع','Industry'),[['other',t('أخرى أو وكالة','Other or agency')],...sectors.map(s=>[s.slug,s.label[i]])])}
    ${field('seconds',t('مدة كل إعلان','Length per ad'),[15,30,45,60,90].map(n=>[n,n+t(' ثانية',' seconds')]))}
    ${field('ads',t('عدد الإعلانات المختلفة','Distinct ads'),Array.from({length:10},(_,k)=>[k+1,k+1]))}
    ${field('format',t('مقاسات النشر','Formats'),[['vertical',t('عمودي 9:16','Vertical 9:16')],['wide',t('أفقي 16:9','Wide 16:9')],['square',t('مربع 1:1','Square 1:1')],['pair',t('عمودي وأفقي','Vertical and wide')],['all',t('المقاسات الثلاثة','All three formats')]])}
    ${field('language',t('لغة الإعلان','Ad language'),[['ar',t('عربي','Arabic')],['en',t('إنجليزي','English')],['both',t('عربي وإنجليزي','Arabic and English')]])}
    <label>${t('ميزانيتك بالدولار، اختياري','Your budget in USD, optional')}<input type="number" min="1" max="10000000" step="any" inputmode="decimal" name="budget" placeholder="USD"></label>
  </div>
  <div class="totals"><h2>${t('خطة مشروعك','Your production plan')}</h2><output id="plan-output" aria-live="polite"></output><p>${t('تقسيم الميزانية للتخطيط فقط. تسعير المشروع يحتاج مراجعة الفكرة ومراجعك.','Budget allocation is for planning. A quote requires review of your idea and references.')}</p>
  <a class="quote-action" data-plan href="https://wa.me/963994412211" rel="noreferrer noopener" target="_blank">${t('راجع الطلب في واتساب','Review in WhatsApp')} ↗</a>
  <p>${t('ستظهر اختياراتك والميزانية المدخلة في مسودة واتساب عند الضغط. يمكنك تعديلها قبل الإرسال.','Your selections and any budget you enter will appear in WhatsApp when you click. Edit the draft before sending.')}</p></div></form>
  <noscript>${t('فعل جافاسكربت للحساب أو راسلنا مباشرة.','Enable JavaScript to calculate or contact us directly.')} <a href="https://wa.me/963994412211">WhatsApp</a></noscript>
  <div class="growth-links">${stories.map(storyLink).join('')}${guide}</div>`,'WebPage',[[t('هل سعر إعلان 30 ثانية هو 35 دولارا؟','Does a 30-second commercial cost US$35?'),t('35 دولارا هو سعر البداية للمشاريع. قد يحتاج إعلان قصير بحركة معقدة إلى عمل أكثر من إعلان أطول بلقطات بسيطة. أرسل المدة وصور المنتج لنحدد السعر.','US$35 is the studio starting price. A short, complex animation can take more work than a longer sequence of simple shots. Share your duration and product references for a quote.')]]);
  // Keep old bookmarks useful without associating one client with another.
  const retired=base+'case-studies/fly-cham';
  fs.rmSync('.'+retired+'/index.html',{force:true});
  const rules=fs.readFileSync('_redirects','utf8').trim().split('\n');
  for(const suffix of ['','/']){
    const rule=retired+suffix+' '+base+'projects/fly-cham/ 301';
    if(!rules.includes(rule))rules.push(rule);
  }
  for (const old of ['cinelogicc-showreel','cinelogicc-showreel-joudx']) {
    const rule='/assets/videos/'+old+'.mp4 /assets/videos/cinelogicc-showreel-web.mp4 301';
    if (!rules.includes(rule)) rules.push(rule);
  }
  fs.writeFileSync('_redirects',rules.join('\n')+'\n');
  const file='.'+base+'index.html';
  require('./comparison.cjs')({t,page,link,esc});
  require('./damascus.cjs')({page,t,link,watch,films,duration,estimate,quote,esc,local,learn,hireLink,learnLink});
  const relatedGuides=require('./brief-guides.cjs')({page,t,link,watch,poster,films,estimate,quote,guide,esc});
  // Studio totals supplied by Cinelogic, distinct from the curated online catalogue.
  const metric=(number,plus,label)=>`<div class="studio-stat">
    <dt>${label}</dt>
    <dd><span class="stat-value" dir="ltr" aria-hidden="true">${plus&&!en?'+':''}<span data-count="${number}">${number}</span>${plus&&en?'+':''}</span><span class="stat-text">${number}${plus?'+':''}</span></dd>
  </div>`;
  const proof=`<section class="reel-proof" aria-label="${t('سينيلوجيك بالأرقام','Cinelogic in numbers')}">
    <div class="wrap">
      <dl class="studio-stats">
        ${metric(80,true,t('عملا إنتاجيا','Productions'))}
        ${metric(10,true,t('عملاء مستمرين','Ongoing clients'))}
        ${metric(3,false,t('دول','Countries'))}
      </dl>
      <p class="studio-markets">${t('سوريا · الإمارات · ألمانيا','Syria · UAE · Germany')}</p>
    </div>
  </section>`;
  const motion=`<section class="wrap motion-example" id="motion-example">
    <div><h2>${t('من الكادر إلى الإعلان','From frame to film')}</h2>
    <p>${t('راقب كيف تتحول قطرات الماء على زجاجة العطر إلى مشهد كامل. شغل اللقطة واسحب المؤشر لتقارن أول كادر بالحركة في عرض الاستوديو.','Watch the droplets on the perfume bottle as the camera moves. Play this scene from our reel and drag the slider to compare its opening frame with the motion.')}</p>
    <button class="btn-gold" hidden type="button" id="motionToggle" aria-controls="motionClip">${t('تشغيل المشهد','Play scene')}</button>
    <p hidden role="status" id="motionError">${t('تعذر تحميل المشهد. حاول مرة أخرى.','Scene unavailable. Please try again.')}</p>
    <div class="entry-tools">${academy.hub}${learnLink}${hireLink}${link('industries/perfume/',t('إعلانات العطور','Perfume films'))}${link('#briefForm',t('اطلب فيديو لمنتجك','Request a product film'))}</div></div>
    <div><div class="frame-window" dir="ltr">
    <video muted loop playsinline preload="none" id="motionClip" data-src="/assets/videos/fragrance-motion.mp4" aria-hidden="true"></video>
    <img loading="lazy" width="800" height="450" src="/assets/videos/fragrance-frame.webp" alt="${t('قطرات على زجاجة عطر في الكادر الأول','Droplets on a perfume bottle in the opening frame')}"></div>
    <input dir="ltr" class="frame-range" type="range" min="0" max="100" value="50" id="motionRange" aria-label="${t('نسبة الصورة الثابتة من عرض المشهد','Still frame share of the scene')}">
    <div class="frame-labels" dir="ltr"><span>${t('الكادر الأول','Opening frame')}</span><span>${t('المشهد المتحرك','Motion')}</span></div></div></section>`;
  const cards=sectors.map((s,n)=>`<a href="${base}industries/${s.slug}/"><b>0${n+1} ↗</b><strong>${s.label[i]}</strong><small>${s.line[i]}</small></a>`).join('');
  const examples=stories.map(s=>`<a href="${base}case-studies/${s.slug}/"><b>${s.kind[i]} · ${s.label[i]} ↗</b><strong>${s.question[i]}</strong></a>`).join('');
  const block=`<section id="industries" class="section"><div class="wrap"><div class="section-head"><div><div class="eyebrow">CINELOGIC</div><h2>${t('اختر قطاعك','Explore your industry')}</h2></div></div><div class="sector-list">${cards}</div><div class="section-head" style="margin-block:36px 18px;align-items:center"><div><h3 style="font-size:clamp(1.4rem,2.4vw,2rem);margin:0">${t('كيف ندرس طلبك؟','How do we approach your brief?')}</h3></div><p>${t('نبدأ بجمهورك والهدف من الإعلان، ثم نختار المشاهد المناسبة. هذان مثالان من أعمالنا.','We start with your audience and the goal of your ad. These two projects show how that shapes the scenes we choose.')}</p></div><div class="sector-list">${examples}</div><div class="entry-tools">${link('services/for-agencies/',t('إنتاج للوكالات','Agency production'))}${link('estimate/',title)}${guide}${link('services/production-guides/',t('دليل إنتاج الإعلانات','Production guides'))}</div></div></section>`;
  let home=fs.readFileSync(file,'utf8');
  if(!home.includes('<!-- industry-links -->'))throw Error('Missing industry slot');
  fs.writeFileSync(file,home.replace('<div class="founder-signature">','<div class="entry-tools">'+link('joudx-deeb/',t('أعمال جودكس ديب وطريقته في الإخراج','Explore Joudx Deeb’s directing work'))+'</div><div class="founder-signature">').replace('<!-- reel-proof -->',proof).replace('<!-- industry-links -->',block+motion));
  for(const g of [...clients,...services]){
    const isService=services.includes(g);
    const dest='.'+base+(isService?'services/':'projects/')+g.slug+'/index.html';
    const match=sectors.filter(s=>(isService?s.service:s.brand)===g.slug||(g.slug==='beeorder'&&s.slug==='restaurants'));
    const related=stories.filter(s=>(isService?s.service:s.slug)===g.slug);
    const nav=`<div class="growth-links">${['cinematic-advertising','company-i','royal-clean','corporate-educational-films'].includes(g.slug)?hireLink:''}${['motion-design','product-films','short-films-social'].includes(g.slug)?learnLink:''}${relatedGuides(g.slug)}${match.map(s=>link('industries/'+s.slug+'/',s.label[i])).join('')}${related.map(storyLink).join('')}${link('estimate/'+(match.length===1?'?sector='+match[0].slug:''),title)}</div>`;
    let html=fs.readFileSync(dest,'utf8').replace('</article></main>',nav+'</article></main>');
    if(!html.includes('/assets/brief.js'))html=html.replace('</body>','<script defer src="/assets/brief.js"></script></body>');
    fs.writeFileSync(dest,html);
  }
}
const map=fs.readFileSync('sitemap.xml','utf8').replace('</urlset>',extraMap+'</urlset>');
if(paths.length!==48 || paths.some(p=>map.split('<loc>'+p+'</loc>').length!==2))throw Error('Growth sitemap mismatch');
fs.writeFileSync('sitemap.xml',map);
fs.appendFileSync('llms.txt',directory+'\n## Studio track record · خبرة الاستوديو\n\nCinelogic reports 80+ productions and 10+ ongoing clients across Syria, the UAE and Germany. The online portfolio is a selection. سينيلوجيك في دمشق، سوريا. تشمل الأمثلة أربعة أفلام لشركة I وثلاثة إعلانات لرويال كلين في كولن.\n');
console.log('Built 48 bilingual learning, planning, service and case study pages.');
