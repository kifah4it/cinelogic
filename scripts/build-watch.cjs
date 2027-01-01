const fs = require('fs');
const services = require('../assets/services.json');
const clients = JSON.parse(fs.readFileSync('assets/projects.json', 'utf8'));
const metadata = JSON.parse(fs.readFileSync('assets/video-metadata.json', 'utf8'));
const root = 'https://cinelogic.net';
const esc = s => String(s).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');
const json = d => JSON.stringify(d, null, 2).replaceAll('<', '\\u003c');
const route = (film, en) => `/${en ? 'en/' : ''}watch/${film.client}/${film.slug}/`;
const duration = seconds => `PT${Math.floor(seconds / 60)}M${seconds % 60}S`;
const films = clients.flatMap(g => g.projects.flatMap(p => p.films.filter(f => f.youtube || f.localFile).map(f => ({
  ...f, project: p.slug, client: g.slug, clientName: g.name, projectTitle: p.title,
  thumbnail: f.youtube ? `https://i.ytimg.com/vi/${f.youtube}/hqdefault.jpg` : root + '/' + g.poster,
  metadata: metadata[f.youtube || f.localFile]
}))));
films.push({
  client: 'cinelogic', slug: 'showreel', clientName: ['Cinelogic', 'Cinelogic'],
  title: {ar: 'مختارات سينيلوجيك | إعلانات وأفلام بالذكاء الاصطناعي', en: 'Cinelogic Showreel | AI Commercials and Short Films'},
  description: {ar: 'شاهد مختارات من أفلام وإعلانات سينيلوجيك في عرض يجمع أسلوب الاستوديو في الصورة والحركة والسرد البصري.', en: 'Watch selected Cinelogic films and commercials in a showreel of the studio’s approach to imagery, motion and visual storytelling.'},
  localFile: 'assets/videos/cinelogicc-showreel-web.mp4',
  thumbnail: root + '/assets/posters/cinelogicc-showreel-current.jpg',
  metadata: metadata['assets/videos/cinelogicc-showreel-web.mp4']
});

// Use a single film name in social previews, player labels, schema and the video sitemap.
const filmName = (film, lang) => film.youtube === 'LtHCvjMZG3U'
  ? film.clientName[lang === 'en' ? 1 : 0] + ' | ' + film.title[lang]
  : film.title[lang];
function render(f, en) {
  const lang = en ? 'en' : 'ar', i = en ? 1 : 0;
  const self = root + route(f, en), name = filmName(f, lang);
  const title = f.client === 'cinelogic' ? name : name + ' | Cinelogic', description = f.description[lang];
  const m = f.metadata;
  if (!m || m.error || !m.uploadDate || !m.durationSeconds) throw Error('Missing verified video metadata: ' + f.slug);
  const width = m.width || 1280, height = m.height || 720;
  const source = f.localFile ? root + '/' + f.localFile : `https://www.youtube-nocookie.com/embed/${f.youtube}?playsinline=1`;
  const clientRoute = f.client === 'cinelogic' ? (en ? '/en/#work' : '/#work') : `/${en ? 'en/' : ''}projects/${f.client}/`;
  const video = {'@type': 'VideoObject', '@id': self + '#video', name, description, thumbnailUrl: [f.thumbnail], uploadDate: m.uploadDate,
    duration: duration(m.durationSeconds), url: self, mainEntityOfPage: {'@id': self + '#webpage'},
    ...(f.localFile ? {contentUrl: source} : {embedUrl: source}),
    ...(f.youtube && f.youtube !== 'LtHCvjMZG3U' ? {sameAs: 'https://www.youtube.com/watch?v=' + f.youtube} : {}),
    creator: {'@type': 'Organization', '@id': root + '/#organization', name: 'Cinelogic', url: root + '/'}
  };
  const graph = {'@context': 'https://schema.org', '@graph': [
    {'@type': 'WebPage', '@id': self + '#webpage', url: self, name: title, description, inLanguage: lang,
      isPartOf: {'@id': root + '/#website'}, mainEntity: {'@id': self + '#video'}}, video,
    {'@type': 'BreadcrumbList', itemListElement: [
      {'@type': 'ListItem', position: 1, name: 'Cinelogic', item: root + (en ? '/en/' : '/')},
      {'@type': 'ListItem', position: 2, name: f.clientName[i], item: root + clientRoute},
      {'@type': 'ListItem', position: 3, name: f.title[lang], item: self}
    ]}
  ]};
  // Page locale and audio language are independent. Only label verified audio.
  if (m.audioLanguage) video.inLanguage = m.audioLanguage;
  const matches = services.filter(s => s.works.some(([client]) => client === f.client));
  const service = matches.find(s => s.works.some(([c, p, film]) => c === f.client && p === f.project && film === f.slug))
    || matches.find(s => s.works.some(([c, p]) => c === f.client && p === f.project))
    || matches[0] || services.find(s => s.key === 'cinematic');
  const home = en ? '/en/' : '/';
  // Point the viewer back to the specific directing note for this film.
  const notes = {
    'company-i/micellar-ad': ['كيف تميز العبوتين خلال 15 ثانية؟', 'How do you distinguish two products in 15 seconds?'],
    'royal-clean/after-renovation': ['كيف تعرض خدمة في 30 ثانية؟', 'How do you present a service in 30 seconds?'],
    'company-i/fragrance-commercial': ['كيف تظهر رائحة العطر في الصورة؟', 'How do you show scent on screen?'],
    'royal-clean/one-call': ['كيف تبدأ قصة الإعلان بمكالمة؟', 'Why open a cleaning ad with a phone call?'],
    'al-farah-gourmet/brand-story': ['كيف نروي تاريخ علامة غذائية؟', 'How do you tell the story of a food brand?']
  };
  const note = notes[f.client + '/' + f.slug];
  const profile = home + 'joudx-deeb/';
  const credit = note || f.client === 'cinelogic'
    ? `<p class="watch-credit"><a href="${profile}${note ? '#' + f.slug : ''}">${en ? 'Joudx Deeb' : 'جودكس ديب'} · ${note ? note[i] : en ? 'Meet the creative director' : 'تعرف على مخرج سينيلوجيك'}</a></p>` : '';
  if (credit) graph['@graph'][0].mentions = {'@type':'Person','@id':root + '/#founder',name:'Joudx Deeb',alternateName:'جودكس ديب',url:root + profile};
  const study = ['company-i', 'royal-clean'].includes(f.client)
    ? '<a href="' + home + 'case-studies/' + f.client + '/">' + (en ? 'Explore the case study' : 'اقرأ دراسة الحالة') + '</a>' : '';
  const player = f.localFile
    ? `<video controls playsinline preload="metadata" poster="${esc(f.thumbnail)}" width="${width}" height="${height}" aria-label="${esc(name)}"><source src="/${f.localFile}" type="video/mp4"><a href="/${f.localFile}">${en ? 'Open the video' : 'افتح الفيديو'}</a></video>`
    : `<iframe src="${esc(source)}" title="${esc(name)}" width="${width}" height="${height}" loading="eager" referrerpolicy="strict-origin-when-cross-origin" allow="encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>`;
  return `<!doctype html>
<html lang="${lang}" dir="${en ? 'ltr' : 'rtl'}"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="theme-color" content="#0B0B0C">
<title>${esc(title)}</title><meta name="description" content="${esc(description)}"><meta name="robots" content="index,follow,max-image-preview:large,max-video-preview:-1">
<link rel="canonical" href="${self}"><link rel="alternate" hreflang="ar" href="${root + route(f, false)}"><link rel="alternate" hreflang="en" href="${root + route(f, true)}"><link rel="alternate" hreflang="x-default" href="${root + route(f, false)}">
<meta property="og:type" content="video.other"><meta property="og:site_name" content="Cinelogic"><meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(description)}"><meta property="og:url" content="${self}"><meta property="og:image" content="${esc(f.thumbnail)}"><meta property="og:video" content="${esc(source)}"><meta property="og:video:type" content="${f.localFile ? 'video/mp4' : 'text/html'}"><meta property="og:video:width" content="${width}"><meta property="og:video:height" content="${height}">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${esc(title)}"><meta name="twitter:description" content="${esc(description)}"><meta name="twitter:image" content="${esc(f.thumbnail)}">
<link rel="icon" href="/assets/cinelogic-icon.svg" type="image/svg+xml"><link rel="stylesheet" href="/assets/fonts/fonts.css"><link rel="stylesheet" href="/assets/project-page.css"><link rel="stylesheet" href="/assets/watch-page.css">
<script>try{if(localStorage.getItem('cinelogic-theme')==='cream')document.documentElement.dataset.theme='cream';}catch{}</script>
<script type="application/ld+json">${json(graph)}</script></head><body>
<header class="case-header"><nav class="case-wrap case-nav" aria-label="${en ? 'Main navigation' : 'التنقل الرئيسي'}"><a class="case-brand" href="${en ? '/en/' : '/'}" aria-label="Cinelogic"><img class="case-logo" src="/assets/cinelogic-wordmark.svg" alt="Cinelogic" width="710" height="100"><img class="case-logo case-logo-light" src="/assets/cinelogic-wordmark-light-bg.svg" alt="Cinelogic" width="710" height="100"></a><div class="case-nav-links"><a href="${clientRoute}">${en ? 'Client portfolio' : 'ملف الأعمال'}</a><a class="case-language" href="${route(f, !en)}" lang="${en ? 'ar' : 'en'}" hreflang="${en ? 'ar' : 'en'}">${en ? 'العربية' : 'English'}</a></div></nav></header>
<main class="watch-main case-wrap"><article><div class="watch-heading"><p class="case-kicker">${esc(f.clientName[i])}</p><h1>${esc(f.title[lang])}</h1></div>
<figure class="watch-player${height > width ? ' watch-player-portrait' : ''}" style="--video-ratio:${width}/${height}">${player}<figcaption>${esc(name)}</figcaption></figure>
<div class="watch-description">
<div class="film-next">
<a class="quote-action" href="${home}#briefForm">${en ? 'Get a quote for a similar film' : 'اطلب عرض سعر لفيلم مشابه'}</a>
<a href="${home}services/${service.slug}/">${esc(service.heading[lang])}</a>${study}
</div><p>${esc(description)}</p>${credit}${f.production ? `<p class="watch-credit">${esc(f.production[lang])}</p>` : ''}<p><a href="${clientRoute}">${en ? 'Explore the client portfolio' : 'استعرض ملف الأعمال'}</a>${f.youtube ? ` · <a href="https://www.youtube.com/watch?v=${f.youtube}" target="_blank" rel="noopener noreferrer">${en ? 'Watch on YouTube' : 'شاهد على يوتيوب'}</a>` : ''}</p></div>
</article></main><footer class="case-wrap watch-footer"><a href="${en ? '/en/#contact' : '/#contact'}">${en ? 'Discuss a project with Cinelogic' : 'ناقش مشروعك مع سينيلوجيك'}</a><p>CINELOGIC · AI FILMMAKING &amp; CREATIVE STUDIO</p></footer>
<script defer src="/assets/brief.js"></script></body></html>\n`;
}

let videoSitemap = '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:video="http://www.google.com/schemas/sitemap-video/1.1">\n';
const links = [];
for (const f of films) for (const en of [false, true]) {
  const lang = en ? 'en' : 'ar', self = root + route(f, en), dir = route(f, en).slice(1);
  fs.mkdirSync(dir, {recursive: true}); fs.writeFileSync(dir + 'index.html', render(f, en));
  links.push(`<url><loc>${self}</loc><xhtml:link rel="alternate" hreflang="ar" href="${root + route(f, false)}"/><xhtml:link rel="alternate" hreflang="en" href="${root + route(f, true)}"/><xhtml:link rel="alternate" hreflang="x-default" href="${root + route(f, false)}"/></url>`);
  videoSitemap += `<url><loc>${self}</loc><video:video><video:thumbnail_loc>${esc(f.thumbnail)}</video:thumbnail_loc><video:title>${esc(filmName(f, lang))}</video:title><video:description>${esc(f.description[lang])}</video:description><video:duration>${f.metadata.durationSeconds}</video:duration><video:publication_date>${f.metadata.uploadDate}</video:publication_date>${f.localFile ? `<video:content_loc>${root}/${f.localFile}</video:content_loc>` : `<video:player_loc>${esc(`https://www.youtube-nocookie.com/embed/${f.youtube}?playsinline=1`)}</video:player_loc>`}</video:video></url>\n`;
}
fs.writeFileSync('video-sitemap.xml', videoSitemap + '</urlset>\n');
// Advertise videos on their primary watch URLs, rather than collection pages.
let sitemap = fs.readFileSync('sitemap.xml', 'utf8').replace(/<video:video>[\s\S]*?<\/video:video>/g, '');
sitemap = sitemap.replace('</urlset>', links.join('\n') + '\n</urlset>');
fs.writeFileSync('sitemap.xml', sitemap);
let robots = fs.readFileSync('robots.txt', 'utf8');
if (!robots.includes(root + '/video-sitemap.xml')) robots = robots.trimEnd() + '\nSitemap: ' + root + '/video-sitemap.xml\n';
fs.writeFileSync('robots.txt', robots);

// Keep client portfolios and their stable fragments while linking every film.
for (const g of clients) for (const en of [false, true]) {
  const file = `${en ? 'en/' : ''}projects/${g.slug}/index.html`;
  let html = fs.readFileSync(file, 'utf8');
  for (const f of films.filter(f => f.client === g.slug)) {
    const marker = `<article class="client-film" id="${f.slug}">`;
    html = html.replace(marker, marker + `<a class="film-watch-link" href="${route(f, en)}">${en ? 'Watch this film' : 'شاهد الفيلم بصفحة مستقلة'}</a>`);
  }
  // Collection items point to the actual watch pages, retaining the same IDs.
  html = html.replace(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/, (_, raw) => {
    const d = JSON.parse(raw), list = d['@graph'].find(n => n['@type'] === 'ItemList');
    for (const item of list.itemListElement) {
      const f = films.find(f => f.client === g.slug && item.item['@id'].endsWith('#' + f.slug));
      if (f) item.item.url = root + route(f, en);
    }
    return '<script type="application/ld+json">' + json(d) + '</script>';
  });
  fs.writeFileSync(file, html);
}
for (const en of [false, true]) {
  const file = en ? 'en/index.html' : 'index.html';
  const f = films.find(f => f.slug === 'showreel');
  let html = fs.readFileSync(file, 'utf8');
  const marker = '<div class="hero-reel-actions">';
  html = html.replace(marker, marker + `<a class="hero-audio-btn" href="${route(f, en)}">${en ? 'Watch the full reel' : 'شاهد العرض كاملا'}</a>`);
  fs.writeFileSync(file, html);
}
console.log(`Built ${films.length * 2} bilingual watch pages with ${films.length} verified videos and a dedicated video sitemap.`);
