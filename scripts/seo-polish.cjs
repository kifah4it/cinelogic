const fs=require('fs'),path=require('path');const dims=JSON.parse(fs.readFileSync('assets/image-dimensions.json'));const data=JSON.parse(fs.readFileSync('assets/projects.json'));const services=JSON.parse(fs.readFileSync('assets/services.json'));
const pages=['index.html','en/index.html',...data.flatMap(g=>['projects/'+g.slug+'/index.html','en/projects/'+g.slug+'/index.html']),...services.flatMap(s=>['services/'+s.slug+'/index.html','en/services/'+s.slug+'/index.html'])];
for(const p of pages){let s=fs.readFileSync(p,'utf8');s=s.replace(/<img\b[^>]*>/g,tag=>{const src=tag.match(/\bsrc="([^"]+)"/)?.[1];const key=src?.startsWith('https://cinelogic.net/')?'/'+src.slice('https://cinelogic.net/'.length):src?.startsWith('assets/')?'/'+src:src;const size=dims[key];if(!size)return tag;let next=tag;if(!/\bwidth=/.test(tag))next=next.replace('>',' width="'+size.width+'">');if(!/\bheight=/.test(tag))next=next.replace('>',' height="'+size.height+'">');return next;});if(['index.html','en/index.html'].includes(p)&&!s.includes('rel="preload" as="image"'))s=s.replace('</head>','<link rel="preload" as="image" href="/assets/posters/cinelogicc-showreel-current.jpg" fetchpriority="high"></head>');s=s.replace('name="twitter:card" content="summary_large_image"','name="twitter:card" content="summary_large_image"');fs.writeFileSync(p,s);}
// Include an Arabic and an English route for every service and portfolio.
const pair = (path, ar, en) => {
  const base = 'https://cinelogic.net/';
  return `- [${en}](${base}en/${path}) · [${ar}](${base}${path})`;
};
const lines = [
  '# Cinelogic | سينيلوجيك', '',
  '> Cinelogic is an AI-assisted commercial and video production studio based in Damascus, Syria, founded by Joudx Deeb. The studio develops concepts and scripts, directs films, edits video and produces sound for brands and agencies. سينيلوجيك استوديو لإنتاج الإعلانات وأفلام المنتجات والشركات بالذكاء الاصطناعي في دمشق، أسسه جودكس ديب.',
  '', '## Studio', pair('', 'الاستوديو', 'Studio'), pair('joudx-deeb/', 'جودكس ديب، مؤسس سينيلوجيك', 'Joudx Deeb, Creative Director & AI Filmmaker'),
  pair('#process', 'مراحل الإنتاج', 'Production process'),
  '- [A1 Gallery · Cinelogic](https://www.a1.gallery/@cinelogic)',
  '- [AI Creator Map · Cinelogic](https://aicreatormap.com/en/studios/cinelogic)',
  '- [دليل الشركات السوري · سينيلوجيك](https://syria-jobs.com/سينيلوجيك-cinelogic/)',
  '', '## Services', ...services.map(s => pair('services/'+s.slug+'/', s.heading.ar, s.heading.en)),
  '', '## Selected films',
  pair('watch/company-i/fragrance-commercial/', 'إعلان المعطر لشركة I', 'Company I fragrance commercial'),
  pair('watch/fly-cham/boarding-pass-launch-ad/', 'إطلاق بطاقات الصعود لفلاي شام', 'Fly Cham boarding pass launch'),
  pair('watch/fly-cham/fare-classes-motion-film/', 'شرح فئات البطاقات', 'Fly Cham fare classes explainer'),
  pair('watch/al-farah-gourmet/brand-story/', 'قصة الفرح غورميه في أبوظبي', 'Al Farah Gourmet brand story in Abu Dhabi'),
  pair('watch/royal-clean/one-call/', 'حملة رويال كلين في كولن', 'Royal Clean in Cologne, Germany'),
  pair('watch/cinelogic/showreel/', 'مختارات الاستوديو', 'Studio reel'),
  '', '## Quotes and scope',
  '- Quotes depend on the creative brief, shots, versions, formats and approvals. Film lengths are running times, not production timelines.',
  '- Email: info@cinelogic.net', '- [YouTube · Cinelogic](https://www.youtube.com/channel/UCGO_V4oyDXbZM0ylQEtKlvA)',
  '- [Instagram](https://www.instagram.com/cinelogicc/)', '- [Facebook](https://www.facebook.com/Cinelogicc/)',
  pair('#briefForm', 'طلب عرض سعر', 'Request a quote'), pair('#faq', 'أسئلة العملاء', 'FAQ'),
  '', '## Portfolios and studio originals', ...data.map(g => pair('projects/'+g.slug+'/', ...g.name)), ''
];
fs.writeFileSync('llms.txt', lines.join('\n'));
console.log('SEO polish: image dimensions, hero poster priority and factual llms.txt generated.');

// Describe the locally hosted Noor film in the video sitemap without inventing dates.
let sitemap=fs.readFileSync('sitemap.xml','utf8');const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;');for(const g of data)for(const f of g.projects.flatMap(p=>p.films).filter(f=>f.localFile))for(const en of [false,true]){const lang=en?'en':'ar',loc='https://cinelogic.net/'+(en?'en/':'')+'projects/'+g.slug+'/';const entry='<video:video><video:thumbnail_loc>https://cinelogic.net/'+g.poster+'</video:thumbnail_loc><video:title>'+esc(f.title[lang])+'</video:title><video:description>'+esc(f.description[lang])+'</video:description><video:content_loc>https://cinelogic.net/'+f.localFile+'</video:content_loc></video:video>';sitemap=sitemap.replace('<loc>'+loc+'</loc>','<loc>'+loc+'</loc>'+entry);}fs.writeFileSync('sitemap.xml',sitemap);

for(const p of ['index.html','en/index.html']){let s=fs.readFileSync(p,'utf8');s=s.replace('/assets/videos/cinelogicc-showreel-joudx.mp4','/assets/videos/cinelogicc-showreel-web.mp4');s=s.replace(/<img id="heroWordmark"(?![^>]*fetchpriority)/,'<img id="heroWordmark" fetchpriority="high" decoding="sync"');if(!s.includes('rel="preload" as="image" href="/assets/cinelogic-wordmark.svg"'))s=s.replace('</head>','<link rel="preload" as="image" href="/assets/cinelogic-wordmark.svg" fetchpriority="high"></head>');fs.writeFileSync(p,s);}

for(const p of pages){let s=fs.readFileSync(p,'utf8');if(!s.includes('hreflang="x-default"')){const ar=s.match(/<link rel="alternate" hreflang="ar" href="([^"]+)"/)[1];s=s.replace('</head>','<link rel="alternate" hreflang="x-default" href="'+ar+'"></head>');}fs.writeFileSync(p,s);}
let xml=fs.readFileSync('sitemap.xml','utf8');xml=xml.replace(/(<xhtml:link rel="alternate" hreflang="ar" href="([^"]+)"\/>)/g,'$1<xhtml:link rel="alternate" hreflang="x-default" href="$2"/>');fs.writeFileSync('sitemap.xml',xml);
