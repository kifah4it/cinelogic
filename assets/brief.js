(() => {
  const form = document.querySelector('#briefForm');
  const en = document.documentElement.lang === 'en';
  // Only coarse categories travel between pages in the same tab. No identifiers.
  const optedOut = () => navigator.globalPrivacyControl || navigator.doNotTrack === '1';
  const sources = {
    search: ['google.com','google.ae','google.com.sa','google.de','google.co.uk','bing.com','duckduckgo.com','search.yahoo.com'],
    ai: ['chatgpt.com','chat.openai.com','gemini.google.com','perplexity.ai','claude.ai','copilot.microsoft.com'],
    social: ['instagram.com','facebook.com','linkedin.com','tiktok.com','threads.net','x.com'],
    video: ['youtube.com','youtu.be','vimeo.com','player.vimeo.com'],
    directory: ['syria-jobs.com','stork.ai','studiolist.co','studiorank.ai','aicreatormap.com','studioindex.ai','digitalmarketingsupermarket.com','justadesignlist.com','syriancompaniesdirectory.com','ksalinks.net','designmunk.com','aifilmmakersdirectory.com','agencygallery.com','syriadir.com','mawthuq.sy','uidiscovery.com','a1.gallery']
  };
  function classify(value) {
    const host = value.toLowerCase().replace(/^(www|m|l|lm)\./,'');
    for (const [category, hosts] of Object.entries(sources)) {
      if (hosts.includes(host) || hosts.some(h => h.split('.')[0] === host)) return category;
    }
    return null;
  }
  const key = 'cinelogic-source-v1';
  function trafficSource() {
    if (optedOut()) {
      try { sessionStorage.removeItem(key); } catch {}
      return 'direct';
    }
    let ref;
    try { if (document.referrer) ref = new URL(document.referrer); } catch {}
    const query = new URLSearchParams(location.search);
    const tag = query.get('utm_source');
    // A1 uses rel=noreferrer and appends ?ref=a1.gallery. Keep only the category.
    const directory = sources.directory.includes((query.get('ref') || '').toLowerCase());
    const current = tag ? classify(tag) || 'other' :
      ref && ref.origin !== location.origin ? classify(ref.hostname) || 'other' :
      directory ? 'directory' : null;
    try {
      const saved = sessionStorage.getItem(key);
      if (current) sessionStorage.setItem(key, current);
      else if (Object.keys(sources).includes(saved) || saved === 'other') return saved;
    } catch {} // Storage disabled. The form still works.
    return current || 'direct';
  }
  const source = trafficSource();
  const track = (event, channel, placement = 'other') => {
    if (optedOut()) return;
    const parts = location.pathname.replace(/^\/(en\/)?/,'').split('/');
    const section = parts[0] || 'home';
    const sector = document.getElementById('planner')?.elements.sector.value ||
      (section === 'industries' && ['products','restaurants','real-estate','ecommerce'].includes(parts[1]) ? parts[1] : 'other');
    const data = {event, language:en?'en':'ar', section, sector, channel, source, placement};
    // One event per action. A quote handoff opens WhatsApp, it does not prove delivery.
    const quote_request = event === 'whatsapp_click' && ['brief','planner'].includes(channel);
    if (Array.isArray(window.dataLayer ||= [])) {
      window.dataLayer.push({...data, page_lang:data.language, page_path:location.pathname, quote_request});
    }
    if (!window.fetch) return;
    fetch('/_events/lead',{method:'POST',credentials:'omit',referrerPolicy:'no-referrer',
      keepalive:true,mode:'same-origin',headers:{'Content-Type':'application/json'},
      body:JSON.stringify(data)
    }).catch(()=>{});
  };
  function onAction(event) {
    if (event.defaultPrevented || (event.type === 'auxclick' && event.button !== 1)) return;
    const a = event.target.closest?.('a[href]');
    if (!a || a.hidden) return;
    if (a.origin === location.origin && a.closest('.hero-intro') && ['case','film'].includes(a.dataset.sample))
      track('sample_click','hero',a.dataset.sample);
    else if (a.hostname === 'wa.me') {
      const channel = a.hasAttribute('data-plan') ? 'planner' : a.hasAttribute('data-wa') ? 'brief' : 'direct';
      const placement = channel !== 'direct' ? channel : a.matches('.whatsapp-float') ? 'floating' :
        a.matches('.contact-whatsapp') ? 'contact' : 'other';
      track('whatsapp_click',channel,placement);
    } else if (a.protocol === 'mailto:') track('email_click','direct');
    else if (a.origin === location.origin && (a.hash === '#briefForm' || a.hash === '#contact'))
      track('quote_click',a.dataset.cta || 'contact',a.hash === '#briefForm' ? 'brief' : 'contact');
    else if (a.origin === location.origin && /\/estimate\/$/.test(a.pathname) && a.pathname !== location.pathname)
      track('planner_click','planner','planner');
  }
  document.addEventListener('click',onAction);
  document.addEventListener('auxclick',onAction);
  const planner = document.querySelector('#planner');
  if (planner) {
    const fields = planner.elements;
    // Only carry public, validated choices between languages. No brief text or budget.
    const params = new URLSearchParams(location.search);
    const alt = document.querySelector('a.case-language');
    for (const name of ['sector','seconds']) {
      const value = params.get(name);
      if (value && Array.from(fields[name].options).some(o => o.value === value)) {
        fields[name].value = value;
      }
    }
    function syncAlternate() {
      if (!alt) return;
      alt.search = new URLSearchParams({sector:fields.sector.value, seconds:fields.seconds.value});
      if (location.hash === '#planner') alt.hash = '#planner';
    }
    syncAlternate();
    planner.addEventListener('change',syncAlternate);
    const t = (ar, english) => en ? english : ar;
    const result = planner.querySelector('output');
    const send = planner.querySelector('[data-plan]');
    const usd = x => 'USD ' + x.toFixed(2);
    function recalculate() {
      const count = Number(fields.ads.value);
      const sec = Number(fields.seconds.value);
      const versions = count * ({pair:2,all:3}[fields.format.value] || 1) * (fields.language.value === 'both' ? 2 : 1);
      const budget = fields.budget.valueAsNumber;
      const hasBudget = Number.isFinite(budget);
      const valid = fields.budget.validity.valid;
      const output = [t('عدد النسخ للتسليم','Final files') + ' · ' + versions,
        t('مدة المحتوى قبل نسخ اللغات والمقاسات','Original footage before adaptations') + ' · ' + (sec*count) + t(' ثانية',' sec')];
      if (!valid) output.push(t('تحقق من الميزانية المدخلة.','Check the budget amount.'));
      else if (hasBudget && budget < 35) output.push(t('ميزانيتك أقل من سعر البداية البالغ 35 دولارا.','Your budget is below the US$35 starting price.'));
      else if (hasBudget) output.push(t('حصة كل إعلان من ميزانيتك بالتساوي','Your budget per ad if split evenly') + ' · ' + usd(budget/count));
      else output.push(t('السعر المبدئي للمشروع · 35 دولارا','Project starting price · US$35'));
      result.textContent = output.join('\n');
      send.hidden = !valid;
      if (!valid) {send.removeAttribute('href');return;}
      const lines = [t('مرحبا سينيلوجيك، أريد عرض سعر لهذه الخطة.','Hello Cinelogic, please quote this plan.')];
      for (const field of planner.querySelectorAll('select')) {
        lines.push(field.parentElement.firstChild.textContent.trim()+' · '+field.selectedOptions[0].textContent);
      }
      lines.push(output[0]);
      if (hasBudget) lines.push(t('ميزانيتي الإجمالية المقترحة','Proposed total budget')+' · '+usd(budget));
      const link = new URL('https://wa.me/963994412211');
      link.searchParams.set('text',lines.join('\n'));
      send.href=link.href;
    }
    planner.addEventListener('submit',e => e.preventDefault());
    planner.addEventListener('input',recalculate);
    planner.addEventListener('change',recalculate);
    planner.addEventListener('input',()=>track('planner_start','planner'),{once:true});
    recalculate();
    planner.hidden=false;
  }
  const cues=document.querySelector('.cues');
  const lesson=document.querySelector('#lesson-clip');
  if(cues && lesson){
    const note=document.querySelector('#cue-note');
    let selected;
    const clear=()=>cues.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed','false'));
    const seek=()=>{
      if(!selected || !Number.isFinite(lesson.duration))return;
      lesson.pause();
      lesson.currentTime=Math.max(0,lesson.duration-.05)*Number(selected.dataset.cue);
      clear();
      selected.setAttribute('aria-pressed','true');
      note.textContent=selected.textContent+' · '+lesson.currentTime.toFixed(1)+(en?' s':' ثانية');
      selected=null;
    };
    lesson.addEventListener('loadedmetadata',seek);
    lesson.addEventListener('play',()=>{clear();selected=null;note.textContent=''});
    lesson.addEventListener('seeked',()=>{
      const btn=cues.querySelector('[aria-pressed=true]');
      if(btn && Math.abs(lesson.currentTime-(lesson.duration-.05)*Number(btn.dataset.cue))>.08){
        clear();note.textContent='';
      }
    });
    lesson.addEventListener('error',()=>{note.textContent=en?'Clip unavailable. Try the player again.':'تعذر تحميل المشهد. جرب تشغيل الفيديو من جديد.'});
    cues.addEventListener('click',event=>{
      const btn=event.target.closest('[data-cue]');
      if(!btn)return;
      selected=btn;
      if(lesson.readyState<1){
        note.textContent=en?'Loading the shot…':'جار تحميل اللقطة…';
        lesson.preload='auto';lesson.load();
      } else seek();
    });
    cues.hidden=false;
  }
  if (!form) return;
  const clip = document.getElementById('motionClip');
  if (clip) {
    const range = document.getElementById('motionRange');
    const toggle = document.getElementById('motionToggle');
    const warning = document.getElementById('motionError');
    const label = () => {
      toggle.textContent = clip.paused ? (en ? 'Play scene' : 'تشغيل المشهد') : (en ? 'Pause scene' : 'إيقاف المشهد');
    };
    range.addEventListener('input', () => clip.parentElement.style.setProperty('--split', range.value + '%'));
    toggle.addEventListener('click', () => {
      if (!clip.paused) return clip.pause();
      warning.hidden = true;
      if (!clip.hasAttribute('src')) clip.src = clip.dataset.src;
      else if (clip.error) clip.load();
      clip.play().catch(e => { if (e.name !== 'AbortError') warning.hidden = false; label(); });
    });
    ['play','pause','ended'].forEach(e => clip.addEventListener(e,label));
    new IntersectionObserver(([entry]) => { if (!entry.isIntersecting) clip.pause(); }).observe(clip);
    document.addEventListener('visibilitychange', () => { if (document.hidden) clip.pause(); });
    toggle.hidden = false;
  }

  // Carry only a first-party public film or service path, never the query string.
  const from = document.referrer ? new URL(document.referrer) : null;
  const reference = from?.origin === location.origin && /^\/(?:en\/)?(?:watch\/[a-z0-9-]+|services|industries|case-studies)\/[a-z0-9-]+\/$/.test(from.pathname)
    ? from.pathname : '';
  const link = form.querySelector('[data-wa]');
  const submit = form.querySelector('button[type=submit]');
  function reset() {
    link.hidden = true;
    link.href = 'https://wa.me/963994412211';
    submit.hidden = false;
  }
  form.addEventListener('input', () => track('brief_start', 'form'), {once:true});
  form.addEventListener('input', reset);
  form.addEventListener('change', reset);
  form.addEventListener('submit', event => {
    event.preventDefault();
    const f = new FormData(form);
    const choice = key => f.get(key).split('|')[Number(en)];
    const message = [
      en ? 'Hello Cinelogic, please quote my project.' : 'مرحبا سينيلوجيك، أريد عرض سعر لمشروعي.',
      (en ? 'Project' : 'المشروع') + ' · ' + choice('project'),
      (en ? 'Deadline' : 'التسليم') + ' · ' + choice('timing'),
      (en ? 'Placement' : 'المنصة') + ' · ' + choice('platform'),
      f.get('detail').trim(),
      f.get('goal') && (en ? 'Goal' : 'الهدف') + ' · ' + choice('goal'),
      f.get('lengthSec') && (en ? 'Seconds' : 'المدة بالثواني') + ' · ' + f.get('lengthSec'),
      f.get('concept') && (en ? 'Concept' : 'الفكرة') + ' · ' + choice('concept'),
      f.get('budget') && (en ? 'Budget' : 'الميزانية') + ' · USD ' + f.get('budget'),
      f.get('productLink')?.trim(),
      reference && (en ? 'Reference' : 'المرجع') + ' · https://cinelogic.net' + reference
    ].filter(Boolean).join('\n');
    const wa = new URL('https://wa.me/963994412211');
    wa.searchParams.set('text', message);
    link.href = wa.href;
    submit.hidden = true;
    link.hidden = false;
    link.focus();
    track('brief_ready', 'form');
  });
  submit.disabled = false;
})();
