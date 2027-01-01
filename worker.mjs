// Static pages keep native asset routing. Record only allowlisted funnel categories.
const fields = {
  event: ['sample_click','quote_click','whatsapp_click','email_click','brief_start','brief_ready','planner_click','planner_start','diagnostic'],
  language: ['ar','en'],
  source: ['direct','search','ai','social','video','directory','other','unknown'],
  placement: ['case','film','floating','contact','brief','planner','other'],
  section: ['learn','training','home','joudx-deeb','estimate','projects','services','watch','case-studies','industries','ai-vs-traditional-ads'],
  channel: ['contact','hero','brief','direct','form','planner','service','watch','film','diagnostic'],
  sector: ['products','real-estate','restaurants','ecommerce','other']
};
async function lead(request, url) {
  const end = status => new Response(null,{status,headers:{'Cache-Control':'no-store','X-Robots-Tag':'noindex'}});
  if (request.method !== 'POST') return end(405);
  if (request.headers.get('Origin') !== url.origin || url.search) return end(403);
  if (request.headers.get('Content-Type') !== 'application/json') return end(415);
  if (!request.body || Number(request.headers.get('Content-Length')) > 300) return end(413);
  const stream=request.body.getReader();
  let raw='';
  for (;;) {
    const {done,value}=await stream.read();
    if (done) break;
    if (raw.length+value.length>300) {stream.cancel();return end(413)}
    raw+=new TextDecoder().decode(value);
  }
  let data;
  try {data=JSON.parse(raw)} catch {return end(400)}
  // Accept the old five-field payload until cached scripts expire.
  if (!data || typeof data !== 'object' || Array.isArray(data)) return end(400);
  data = {source:'unknown',placement:'other',...data};
  if (Object.keys(data).length!==Object.keys(fields).length ||
      !Object.entries(fields).every(([k,allowed])=>allowed.includes(data[k]))) return end(400);
  if ((data.event==='diagnostic')!==(data.channel==='diagnostic')) return end(400);
  const sample = data.event === 'sample_click';
  if (sample !== ['case','film'].includes(data.placement) ||
      (sample && (data.section !== 'home' || data.channel !== 'hero'))) return end(400);
  const whatsapp = data.event === 'whatsapp_click';
  if (whatsapp && !['direct','brief','planner'].includes(data.channel)) return end(400);
  if (whatsapp && data.channel === 'planner' && data.section !== 'estimate') return end(400);
  if (whatsapp && data.channel === 'brief' && data.section !== 'home') return end(400);
  // Count a prepared quote opening WhatsApp as a subset of all WhatsApp clicks.
  const quote_request = whatsapp && data.channel !== 'direct';
  const stage = quote_request ? 'quote_handoff' :
    whatsapp && data.section==='training' ? 'training_interest' : data.event;
  console.log({message:data.event==='diagnostic'?'cinelogic_test':'cinelogic_funnel',...data,stage,quote_request});
  return end(204);
}
export default {
  async fetch(request, env) {
    const url=new URL(request.url);
    if (url.pathname==='/_events/lead') return lead(request,url);
    const fullRequest = new Request(request);
    fullRequest.headers.delete('Range');
    fullRequest.headers.delete('If-Range');
    const response = await env.ASSETS.fetch(fullRequest);
    if (response.status !== 200 || !new URL(request.url).pathname.startsWith('/assets/videos/')) return response;
    const headers = new Headers(response.headers);
    headers.set('Accept-Ranges', 'bytes');
    const full = () => new Response(response.body, {status: 200, headers});
    if (request.method !== 'GET') return full();
    const range = request.headers.get('Range');
    if (!range) return full();
    const validator = request.headers.get('If-Range');
    if (validator) {
      const etag = headers.get('ETag');
      const modified = Date.parse(headers.get('Last-Modified'));
      const matches = validator.startsWith('"') ? validator === etag : !validator.startsWith('W/') && Number.isFinite(modified) && modified <= Date.parse(validator);
      if (!matches) return full();
    }
    // Multiple or malformed ranges are ignored, as permitted by HTTP semantics.
    const match = /^bytes=(\d*)-(\d*)$/i.exec(range.trim());
    if (!match || (!match[1] && !match[2])) return full();
    const bytes = await response.arrayBuffer();
    const size = bytes.byteLength;
    const start = match[1] ? Number(match[1]) : Math.max(0, size - Number(match[2]));
    const end = match[1] && match[2] ? Math.min(Number(match[2]), size - 1) : size - 1;
    if (!Number.isSafeInteger(start) || !Number.isSafeInteger(end) || start >= size || end < start || (!match[1] && Number(match[2]) === 0)) {
      headers.set('Content-Range', `bytes */${size}`);
      headers.set('Content-Length', '0');
      return new Response(null, {status: 416, headers});
    }
    headers.set('Content-Range', `bytes ${start}-${end}/${size}`);
    headers.set('Content-Length', String(end - start + 1));
    return new Response(bytes.slice(start, end + 1), {status: 206, headers});
  }
};
