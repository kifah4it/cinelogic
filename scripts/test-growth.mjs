import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import worker from '../worker.mjs';
const read=p=>readFileSync(p,'utf8');
const routes=[...read('sitemap.xml').matchAll(/<loc>https:\/\/cinelogic\.net(\/[^<]*)<\/loc>/g)].map(m=>m[1]);
assert.equal(new Set(routes).size,routes.length);
const newPages=routes.filter(p=>/\/(learn|training|industries|case-studies|estimate|ai-vs-traditional-ads|services\/(?:ai-video-damascus|learn-ai-video|for-agencies|production-guides|ad-duration-cost|product-continuity|uae|saudi-arabia|germany))\//.test(p));
assert.equal(newPages.length,48);
for(const route of newPages){
  const html=read('.'+route+'index.html');
  const en=route.startsWith('/en/');
  assert(html.includes('lang="'+(en?'en':'ar')+'" dir="'+(en?'ltr':'rtl')+'"'));
  assert(html.includes('<link rel="canonical" href="https://cinelogic.net'+route+'">'));
  assert.equal(html.match(/<h1>/g)?.length,1);
  assert(html.includes('src="/assets/brief.js"'));
  assert(read('llms.txt').includes('https://cinelogic.net'+route));
  if(route.endsWith('/estimate/'))assert(html.includes('id="planner"')&&html.includes('35'));
  if(route.includes('case-studies/')){
    const id=route.split('/').at(-2);
    assert(['royal-clean','company-i'].includes(id));
    assert.equal(html.match(/class="growth-film"/g)?.length,id==='royal-clean'?3:4);
    assert(html.includes(en?'How do we start on your project?':'كيف نبدأ مع مشروعك؟'));
  }
  const prefix=en?'/en/':'/';
  if(/(ai-video-damascus|learn-ai-video)\/$/.test(route)){
    const graph=JSON.parse(html.match(/<script type="application\/ld\+json">(.+?)<\/script>/)[1])['@graph'];
    const local=route.endsWith('/ai-video-damascus/');
    assert.equal(graph[0]['@type'],local?'Service':'Article');
    if(local)assert.equal(graph[0].provider.address.addressLocality,'Damascus');
    for(const path of [prefix,prefix+'services/production-guides/'])assert(read('.'+path+'index.html').includes('href="'+route+'"'));
    const questions=graph.find(n=>n['@type']==='FAQPage').mainEntity;
    assert.equal(questions.length,local?5:3);
    for(const q of questions)assert(html.includes('<h2>'+q.name+'</h2><p>'+q.acceptedAnswer.text+'</p>'));
    assert(html.includes('href="'+prefix+'watch/company-i/micellar-ad/"'));
    assert(html.includes('href="'+prefix+'#briefForm"'));
  }
  if(/\/(learn|training)\//.test(route)){
    const graph=JSON.parse(html.match(/<script type="application\/ld\+json">(.+?)<\/script>/)[1])['@graph'];
    const questions=graph.find(n=>n['@type']==='FAQPage').mainEntity;
    assert.equal(questions.length,2);
    for(const q of questions)assert(html.split('<main')[1].includes('<h2>'+q.name+'</h2><p>'+q.acceptedAnswer.text+'</p>'));
    assert(read('.'+prefix+'learn/index.html').includes('href="'+route+'"') || route===prefix+'learn/');
    if(route.endsWith('/training/')){
      assert.equal(graph[0].provider.founder.name,'Joudx Deeb');
      assert.equal(html.match(/https:\/\/wa\.me\/963994412211\?text=/g).length,3);
      assert(!html.includes('#briefForm')&&!html.includes('$35'));
    } else {
      assert(html.includes('href="'+prefix+'training/"'));
      if(route.endsWith('/product-animation/'))assert.equal(html.match(/data-cue="/g).length,3);
    }
  }
  if(route.endsWith('/ai-vs-traditional-ads/')){
    assert.equal(html.match(/class="compare-summary">([^<]+)/)[1].trim().split(/\s+/).length,50);
    assert(html.includes('href="'+prefix+'estimate/"'));
    assert.equal(html.match(/<th scope="row">/g).length,4);
    const graph=JSON.parse(html.match(/<script type="application\/ld\+json">(.+?)<\/script>/)[1])['@graph'];
    const faq=graph.find(n=>n['@type']==='FAQPage');
    assert.equal(faq.mainEntity.length,4);
    const visible=html.split('<main')[1];
    for(const q of faq.mainEntity)assert(visible.includes('<h2>'+q.name+'</h2><p>'+q.acceptedAnswer.text+'</p>'));
    for(const path of ['','estimate/'])assert(read('.'+prefix+path+'index.html').includes('href="'+prefix+'ai-vs-traditional-ads/"'));
  }
  assert(!html.includes('undefined'));
}
for(const base of ['/','/en/']){
  const royal=base+'case-studies/royal-clean/';
  const retired=base+'case-studies/fly-cham/';
  assert(routes.includes(royal)&&!routes.includes(retired));
  assert(!read('llms.txt').includes(retired));
  assert(read('_redirects').includes(retired+' '+base+'projects/fly-cham/ 301'));
  for(const path of [base,base+'projects/royal-clean/',base+'watch/royal-clean/one-call/']){
    assert(read('.'+path+'index.html').includes('href="'+royal+'"'));
  }
}
const endpoint='https://cinelogic.net/_events/lead';
const event={event:'whatsapp_click',channel:'planner',language:'ar',section:'estimate',sector:'products'};
const post=(payload,origin='https://cinelogic.net')=>worker.fetch(new Request(endpoint,{method:'POST',headers:{Origin:origin,'Content-Type':'application/json'},body:JSON.stringify(payload)}),{});
const old=console.log, logs=[];
try{
  console.log=data=>logs.push(data);
  assert.equal((await post(event)).status,204);
  assert.equal((await post({...event,budget:100})).status,400);
  assert.equal((await post({...event,channel:'free text'})).status,400);
  assert.equal((await post(event,'https://example.org')).status,403);
  assert.equal((await post({...event,sector:'x'.repeat(400)})).status,413);
  assert.deepEqual(logs,[{message:'cinelogic_funnel',...event,source:'unknown',placement:'other',stage:'quote_handoff',quote_request:true}]);
  for(const route of routes){
    const html=read('.'+route+'index.html');
    assert(!html.includes('case-studies/fly-cham'),route);
    assert.equal((html.match(/src="[^"]*assets\/brief\.js"/g)||[]).length,1,route);
  }
  for (const bad of [{source:'person@example.com'},{placement:'private text'},{quote_request:true},{channel:'brief'},{channel:'contact'},{section:'home'},{url:'https://wa.me/'}])
    assert.equal((await post({...event,...bad})).status,400);
  assert.equal(logs.length,1);
  for (const [name,channel,section,quote] of [
    ['whatsapp_click','direct','home',false],['brief_ready','form','home',false],
    ['whatsapp_click','brief','home',true],['whatsapp_click','planner','estimate',true],
    ['whatsapp_click','direct','training',false],['quote_click','contact','learn',false],
    ['quote_click','contact','joudx-deeb',false],['quote_click','hero','home',false],['diagnostic','diagnostic','home',false]
  ]) {
    const payload={...event,event:name,channel,section,source:'ai',placement:'other'};
    assert.equal((await post(payload)).status,204);
    const row=logs.at(-1);
    assert.equal(row.message,name==='diagnostic'?'cinelogic_test':'cinelogic_funnel');
    assert.equal(row.quote_request,quote);
    assert.equal(row.stage,quote?'quote_handoff':section==='training'?'training_interest':name);
  }
  assert.equal(logs.length,10);
  for(const placement of ['case','film']){
    const sample={...event,channel:'hero',event:'sample_click',placement,section:'home',language:'en'};
    assert.equal((await post(sample)).status,204);
    assert.equal(logs.at(-1).quote_request,false);
    for(const patch of [{event:'whatsapp_click'}, {section:'watch'}, {channel:'planner'}, {placement:'brief'}])
      assert.equal((await post({...sample,...patch})).status,400);
  }
}finally{console.log=old}
console.log('PASS growth page pairs, content, discovery, conversion event validation and privacy filters.');
for(const prefix of ['/','/en/']){
  const path=prefix+'joudx-deeb/';
  assert(routes.includes(path));
  assert(read('llms.txt').includes('https://cinelogic.net'+path));
  for(const src of ['','case-studies/royal-clean/','case-studies/company-i/','services/ai-video-damascus/','services/learn-ai-video/'])
    assert(read('.'+prefix+src+'index.html').includes('href="'+path+'"'),prefix+src);
  const html=read('.'+path+'index.html');
  const graph=JSON.parse(html.match(/<script type="application\/ld\+json">(.+?)<\/script>/)[1])['@graph'];
  const [profile,person,org]=graph;
  assert.equal(profile['@type'],'ProfilePage');
  assert.equal(profile.mainEntity['@id'],person['@id']);
  assert.equal(person['@id'],org.founder['@id']);
  assert.equal(person.worksFor['@id'],org['@id']);
  assert.equal(profile.hasPart.length,5);
  assert.equal(new Set(profile.hasPart.map(f=>f.url)).size,5);
  for(const lesson of ['product-animation','character-consistency'])
    assert(html.includes('href="'+prefix+'learn/'+lesson+'/"'));
  for (const [slug,sector,seconds] of [['micellar-ad','products',15],['after-renovation','other',30]]) {
    const current=profile.hasPart.find(f=>f.url.endsWith('/'+slug+'/'));
    const filmPage=read('.'+new URL(current.url).pathname+'index.html');
    const media=JSON.parse(filmPage.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1])['@graph'].find(n=>n['@type']==='VideoObject');
    assert.equal(media.duration,'PT0M'+seconds+'S');
    const card=html.split('<article id="'+slug+'">')[1].split('</article>')[0];
    assert(card.includes('href="'+prefix+'estimate/?sector='+sector+'&amp;seconds='+seconds+'#planner"'));
  }
  for (const host of ['aicreatormap.com','syria-jobs.com','www.a1.gallery']) {
    const listing=org.sameAs.find(url=>new URL(url).host===host);
    assert(listing && read('llms.txt').includes(listing));
  }
  for (const work of profile.hasPart) {
    const watch=read('.'+new URL(work.url).pathname+'index.html');
    const slug=new URL(work.url).pathname.split('/').at(-2);
    assert(watch.includes('href="'+path+'#'+slug+'"') && html.includes('id="'+slug+'"'));
  }
  for(const work of profile.hasPart) assert(html.includes('href="'+new URL(work.url).pathname+'"'));
  assert(html.includes('href="'+prefix+'#briefForm"'));
  assert(html.includes('href="'+prefix+'estimate/"'));
}
console.log('PASS bilingual director discovery, conversion routes, film references and profile graph.');
