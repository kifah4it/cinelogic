const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const clients = JSON.parse(fs.readFileSync('assets/projects.json'));
const metadata = JSON.parse(fs.readFileSync('assets/video-metadata.json'));
const root = 'https://cinelogic.net';
const expected = clients.flatMap(g => g.projects.flatMap(p => p.films.filter(f => f.youtube || f.localFile).map(f => ({...f, client: g.slug}))));
expected.push({client: 'cinelogic', slug: 'showreel', localFile: 'assets/videos/cinelogicc-showreel-web.mp4'});
const mainMap = fs.readFileSync('sitemap.xml', 'utf8');
const videoMap = fs.readFileSync('video-sitemap.xml', 'utf8');
const entries = [...videoMap.matchAll(/<url>([\s\S]*?)<\/url>/g)].map(m => m[1]);
assert.equal(entries.length, expected.length * 2);
const titles = new Set();
for (const film of expected) for (const en of [false, true]) {
  const route = `/${en ? 'en/' : ''}watch/${film.client}/${film.slug}/`, url = root + route;
  const html = fs.readFileSync(path.join('.', route, 'index.html'), 'utf8');
  const pageTitle = html.match(/<title>(.*?)<\/title>/)[1];
  assert(!titles.has(pageTitle), 'Distinct title: ' + route); titles.add(pageTitle);
  assert.equal((html.match(/<h1\b/g) || []).length, 1);
  assert.equal((html.match(/<(?:iframe|video)\b/g) || []).length, 1, 'One primary player: ' + route);
  assert(!/<iframe[^>]*loading="lazy"/.test(html), 'Primary player must load without scrolling');
  assert(html.indexOf('<figure class="watch-player') < html.indexOf('<div class="watch-description'), 'Player before supporting content');
  assert(!/<(?:iframe|video)[^>]*(?:\shidden|display:none|data-src=)/.test(html), 'Player visible without user action');
  assert(html.includes(`<link rel="canonical" href="${url}">`));
  const graph = JSON.parse(html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1])['@graph'];
  const videos = graph.filter(n => n['@type'] === 'VideoObject');
  assert.equal(videos.length, 1);
  const video = videos[0], data = metadata[film.youtube || film.localFile];
  assert.equal(video.uploadDate, data.uploadDate, 'Sourced upload date');
  assert(Number.isFinite(Date.parse(video.uploadDate)));
  assert.equal(video.duration, `PT${Math.floor(data.durationSeconds / 60)}M${data.durationSeconds % 60}S`);
  assert.equal(video.mainEntityOfPage['@id'], url + '#webpage');
  assert.equal(graph.find(n => n['@type'] === 'WebPage').mainEntity['@id'], video['@id']);
  assert(html.includes(video.name.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;')));
  const entry = entries.find(e => e.includes('<loc>' + url + '</loc>'));
  assert(entry && entry.includes(video.thumbnailUrl[0]));
  assert(entry.includes(`<video:duration>${data.durationSeconds}</video:duration>`));
  assert(entry.includes(`<video:publication_date>${data.uploadDate}</video:publication_date>`));
  assert(mainMap.includes('<loc>' + url + '</loc>'));
  if (film.client !== 'cinelogic') {
    const portfolio = fs.readFileSync(`${en ? 'en/' : ''}projects/${film.client}/index.html`, 'utf8');
    assert(portfolio.includes(`href="${route}"`), 'Discoverable from client portfolio');
  } else assert(fs.readFileSync(en ? 'en/index.html' : 'index.html', 'utf8').includes(`href="${route}"`));
}
// Collection pages remain indexable but no longer advertise supplementary
// videos in the sitemap as if they were primary watch pages.
assert(!mainMap.includes('<video:video>'));
assert(fs.readFileSync('robots.txt', 'utf8').includes('Sitemap: ' + root + '/video-sitemap.xml'));
console.log(`PASS ${titles.size} watch pages: visible primary players, distinct titles, sourced metadata, schema/sitemap agreement and discovery links.`);
