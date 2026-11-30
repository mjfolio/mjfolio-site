import { createHash } from 'node:crypto';

// Meta Conversions API: sends the same "Lead" the browser pixel sends, from the server, so leads still count
// when an ad blocker or iOS privacy setting stops the pixel. Meta drops the duplicate using event_id.
// Off unless both are set in Netlify: NEXT_PUBLIC_META_PIXEL_ID and META_CAPI_TOKEN
// (Events Manager > your pixel > Settings > Conversions API > Generate access token).
// Optional: META_TEST_EVENT_CODE (Events Manager > Test events) to see events there while testing.
const PIXEL = process.env.NEXT_PUBLIC_META_PIXEL_ID;
const TOKEN = process.env.META_CAPI_TOKEN;
const VERSION = process.env.META_GRAPH_VERSION || 'v23.0';

const sha = (s) => createHash('sha256').update(s).digest('hex');
const cookie = (header, name) => header.match(new RegExp(`(?:^|;\\s*)${name}=([^;]+)`))?.[1];

export async function sendMetaLead({ request, lead, form, eventId }) {
  if (!PIXEL || !TOKEN) return;

  const email = lead.email.trim().toLowerCase();
  let phone = lead.phone.replace(/\D/g, '');
  if (phone.length === 10) phone = '1' + phone; // US numbers need the country code
  const [fn, ...rest] = lead.name === '(not given)' ? [] : lead.name.trim().toLowerCase().split(/\s+/);
  const ln = rest.at(-1);
  const cookies = request.headers.get('cookie') || '';
  const ip = (request.headers.get('x-nf-client-connection-ip') || request.headers.get('x-forwarded-for') || '')
    .split(',')[0].trim();

  const user_data = {
    em: /@/.test(email) ? [sha(email)] : undefined,
    ph: phone.length >= 11 ? [sha(phone)] : undefined,
    fn: fn ? [sha(fn)] : undefined,
    ln: ln ? [sha(ln)] : undefined,
    country: [sha('us')],
    client_ip_address: ip || undefined,
    client_user_agent: request.headers.get('user-agent') || undefined,
    fbp: cookie(cookies, '_fbp'),
    fbc: cookie(cookies, '_fbc'),
  };

  const payload = {
    data: [{
      event_name: 'Lead',
      event_time: Math.floor(Date.now() / 1000),
      event_id: eventId || undefined,
      action_source: 'website',
      event_source_url: request.headers.get('referer') || undefined,
      user_data,
      custom_data: { content_name: lead.property || form, content_category: form, src: lead.src || 'direct' },
    }],
    test_event_code: process.env.META_TEST_EVENT_CODE || undefined,
  };

  try {
    const res = await fetch(`https://graph.facebook.com/${VERSION}/${PIXEL}/events?access_token=${TOKEN}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(4000),
    });
    if (!res.ok) console.error('Meta CAPI', res.status, await res.text());
  } catch (err) {
    console.error('Meta CAPI', err); // never fail the form over ad tracking
  }
}
