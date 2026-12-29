(() => {
  const form = document.querySelector('#briefForm');
  const en = document.documentElement.lang === 'en';
  const track = (event, channel) => {
    // Only categorical events. Never send form answers or WhatsApp URLs to analytics.
    (window.dataLayer ||= []).push({event, channel, page_lang: en ? 'en' : 'ar', page_path: location.pathname});
  };
  document.addEventListener('click', event => {
    const a = event.target.closest('a[href]');
    if (!a) return;
    if (a.hash === '#briefForm' || a.hash === '#contact') track('quote_click', a.dataset.cta || 'contact');
    else if (a.hostname === 'wa.me') track('whatsapp_click', a.hasAttribute('data-wa') ? 'brief' : 'direct');
    else if (a.protocol === 'mailto:') track('email_click', 'direct');
  });
  if (!form) return;

  // Carry only a first-party public film or service path, never the query string.
  const from = document.referrer ? new URL(document.referrer) : null;
  const reference = from?.origin === location.origin && /^\/(?:en\/)?(?:watch\/[a-z0-9-]+|services)\/[a-z0-9-]+\/$/.test(from.pathname)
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
