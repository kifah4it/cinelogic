const fs=require('fs'),path=require('path'),vm=require('vm');let files=[];function walk(p){for(const x of fs.readdirSync(p,{withFileTypes:true})){if(x.name.startsWith('.')||x.name==='assets'||x.name==='scripts'||x.name==='templates'||x.name==='reports')continue;const f=path.join(p,x.name);if(x.isDirectory())walk(f);else if(x.name.endsWith('.html'))files.push(f);}}walk('.');let links=0,schemas=0;
for(const f of files){const s=fs.readFileSync(f,'utf8');for(const m of s.matchAll(/<script([^>]*)>([\s\S]*?)<\/script>/g)){if(m[1].includes('ld+json')){JSON.parse(m[2]);schemas++;}else if(!m[1].includes('src='))new vm.Script(m[2]);}
const ids=[...s.matchAll(/\bid="([^"]+)"/g)].map(m=>m[1]);if(new Set(ids).size!==ids.length)throw Error('Duplicate IDs '+f);
for(const m of s.matchAll(/(?:href|src|poster)="([^"]+)"/g)){let u=m[1].replaceAll('&amp;','&');if(u.startsWith('https://cinelogic.net/'))u='/'+u.slice('https://cinelogic.net/'.length);else if(/^(https?:|mailto:|tel:)/.test(u))continue;const [p,anchor]=u.split('#');const clean=p.split('?')[0];let target=clean.startsWith('/')?path.join('.',clean):clean?path.resolve(path.dirname(f),clean):f;if(fs.existsSync(target)&&fs.statSync(target).isDirectory())target=path.join(target,'index.html');if(!fs.existsSync(target))throw Error('Missing '+u+' in '+f);if(anchor&&target.endsWith('.html')&&!fs.readFileSync(target,'utf8').includes('id="'+anchor+'"'))throw Error('Missing fragment '+u+' in '+f);links++;}
if(!f.includes('boarding-passes')){const alt=[...s.matchAll(/<link rel="alternate" hreflang="(ar|en)" href="([^"]+)"/g)];if(alt.length!==2)throw Error('Missing language alternatives '+f);const canonical=s.match(/<link rel="canonical" href="([^"]+)"/)[1];if(!alt.some(m=>m[2]===canonical))throw Error('Self alternate mismatch '+f);for(const a of alt){const p=path.join('.',a[2].slice('https://cinelogic.net/'.length),'index.html');const other=fs.readFileSync(p,'utf8');if(!other.includes('href="'+canonical+'"'))throw Error('Non-reciprocal '+f);}}
}
const en=fs.readFileSync('en/index.html','utf8');if(!en.includes('<html lang="en" dir="ltr">')||!en.includes('<body class="english">'))throw Error('English SSR failed');if(/class="ar"/.test(en)||/class="en"/.test(fs.readFileSync('index.html','utf8')))throw Error('Inactive language remains in home HTML');
console.log(`PASS ${files.length} HTML files; ${links} local links/assets/fragments; ${schemas} valid JSON-LD blocks; all scripts parse.`);
console.log('PASS paired canonical/hreflang routes and distinct Arabic/English homepages.');

// The studio identity must be present in rendered HTML as well as metadata.
for (const [file, city] of [['index.html', 'دمشق'], ['en/index.html', 'Damascus']]) {
  const html = fs.readFileSync(file, 'utf8');
  const visible = html.replace(/<(script|style)\b[^>]*>[\s\S]*?<\/\1>/g, '').replace(/<[^>]+>/g, ' ');
  const graph = JSON.parse(html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1])['@graph'];
  const org = graph.find(x => x['@type'] === 'Organization');
  if (!visible.includes(city) || !visible.includes('Cinelogic') || !visible.includes('Joudx Deeb')) throw Error('Visible studio identity missing: ' + file);
  if (file === 'index.html' && !visible.includes('سينيلوجيك')) throw Error('Arabic studio name missing');
  if (org.alternateName !== 'سينيلوجيك' || org.address?.addressLocality !== 'Damascus' || org.address?.addressCountry !== 'SY' || org.founder?.name !== 'Joudx Deeb') throw Error('Organization identity mismatch: ' + file);
  if (!html.match(/<title>([^<]+)<\/title>/)[1].includes(city)) throw Error('Studio title location missing: ' + file);
  for (const q of graph.find(x => x['@type'] === 'FAQPage').mainEntity) {
    if (!visible.includes(q.acceptedAnswer.text)) throw Error('FAQ schema does not match visible answer: ' + file);
  }
}
console.log('PASS bilingual visible studio identity, location, founder and matching FAQ answers.');

// Regression coverage for the independent SEO audit findings.
for(const f of files.filter(f=>!f.includes('boarding-passes'))){
  const s=fs.readFileSync(f,'utf8');
  const ar=s.match(/<link rel="alternate" hreflang="ar" href="([^"]+)"/)[1];
  if(s.match(/hreflang="x-default" href="([^"]+)"/)?.[1]!==ar)throw Error('Default language mismatch '+f);
  for(const img of s.match(/<img\b[^>]*>/g)||[])if(!/\bwidth="\d+"/.test(img)||!/\bheight="\d+"/.test(img))throw Error('Missing image dimensions '+f);
  const graph=JSON.parse(s.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1])['@graph'];
  const crumbs=graph.find(x=>x['@type']==='BreadcrumbList');
  if(crumbs&&crumbs.itemListElement[0].item!=='https://cinelogic.net/'+(f.replaceAll('\\','/').startsWith('en/')?'en/':''))throw Error('Breadcrumb language mismatch '+f);
}
for(const slug of ['royal-clean','smart-touch'])for(const prefix of ['','en/'])if(!fs.readFileSync(prefix+'projects/'+slug+'/index.html','utf8').includes('/services/cinematic-advertising/'))throw Error('Missing related service '+slug);
console.log('PASS x-default, image dimensions, localized breadcrumbs and related-service regression checks.');

// Public quote paths and deferred hero must survive regeneration.
const assert = require('node:assert/strict');
const services = require('../assets/services.json');
for (const prefix of ['', 'en/']) {
  const home = fs.readFileSync(prefix+'index.html','utf8');
  const hero = home.match(/<video id="showreel"[\s\S]*?<\/video>/)[0];
  assert.match(hero, /autoplay muted loop playsinline/);
  assert.doesNotMatch(hero, /data-src|preload="none"|showreel-web/);
  for (const variant of ['lite','8s']) {
    assert(hero.includes('src="/assets/videos/cinelogic-hero-'+variant+'.mp4"'));
  }
  assert(home.includes('showreel.play()') && home.indexOf('showreel.play()') < home.indexOf('id="services"'));
  assert(home.includes('prefersReducedMotion.matches') && home.includes('showreel.play()'));
  assert(home.includes('id="motionRange"') && !home.includes('id="showreelAudio"'));
  assert.match(home, /class="quote-links"[\s\S]*?href="#briefForm"/);
  assert.match(home, /<form[^>]+id="briefForm"/);
  assert.match(home, /src="\/assets\/brief.js"/);
  assert.doesNotMatch(home, /document\.title\s*=/);
  for (const service of services) {
    const html = fs.readFileSync(prefix+'services/'+service.slug+'/index.html','utf8');
    assert(html.includes('href="/'+prefix+'#briefForm"'));
    assert(html.includes('class="service-work"'));
  }
}
for (const file of files.filter(f => /^(en\/)?watch\//.test(f.replaceAll('\\','/')))) {
  const html = fs.readFileSync(file,'utf8');
  const prefix = file.startsWith('en') ? '/en/' : '/';
  assert(html.includes('href="'+prefix+'#briefForm"'), file);
  assert(services.some(s => html.includes('href="'+prefix+'services/'+s.slug+'/"')), file);
}
console.log('PASS bilingual service and film quote links and muted home preview with playback controls.');
