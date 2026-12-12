import { createHmac, timingSafeEqual } from 'node:crypto';
import nodemailer from 'nodemailer';
import { addLeadToSheet } from '../lead/sheet';

// Meta lead form (Instant Form) webhook. When someone submits a Facebook lead form, Meta calls this route with
// the lead's ID; we fetch the answers and handle it like a website lead: email to LEAD_TO and a row on the
// Buyers tab of the lead sheet, with source "fbform".
// Needs in Netlify: META_APP_SECRET (checks Meta's signature), META_LEADS_TOKEN (system user token with
// leads_retrieval) and META_WEBHOOK_VERIFY_TOKEN (any random string, also given to Meta when subscribing).
const SECRET = process.env.META_APP_SECRET;
const TOKEN = process.env.META_LEADS_TOKEN;
const VERIFY = process.env.META_WEBHOOK_VERIFY_TOKEN;
const VERSION = process.env.META_GRAPH_VERSION || 'v24.0';

// Meta checks the URL once when the webhook is set up: echo its challenge if the verify token matches.
export async function GET(request) {
  const q = request.nextUrl.searchParams;
  if (VERIFY && q.get('hub.mode') === 'subscribe' && q.get('hub.verify_token') === VERIFY) {
    return new Response(q.get('hub.challenge') || '', { status: 200 });
  }
  return new Response('forbidden', { status: 403 });
}

function signedByMeta(raw, header) {
  if (!SECRET || !header?.startsWith('sha256=')) return false;
  const expected = Buffer.from('sha256=' + createHmac('sha256', SECRET).update(raw).digest('hex'));
  const got = Buffer.from(header);
  return got.length === expected.length && timingSafeEqual(got, expected);
}

const one = (s) => String(s || '').replace(/[\r\n]+/g, ' ').trim().slice(0, 200);

async function handleLead(leadgenId) {
  const res = await fetch(
    `https://graph.facebook.com/${VERSION}/${leadgenId}?fields=created_time,field_data,ad_name,form_id&access_token=${TOKEN}`,
    { signal: AbortSignal.timeout(8000) },
  );
  const data = await res.json();
  if (!res.ok) throw new Error(`Meta lead ${leadgenId}: ${JSON.stringify(data.error || data)}`);

  const f = Object.fromEntries((data.field_data || []).map((x) => [x.name, (x.values || []).join(', ')]));
  const use = one(f.land_use);
  const pay = one(f.payment);
  const lead = {
    name: one(f.full_name) || '(not given)',
    phone: one(f.phone_number),
    email: one(f.email),
    intent: [use, pay && `Pays: ${pay}`].filter(Boolean).join(' | ') || 'Facebook lead form',
    property: one(data.ad_name ? `Hudson St lot (ad: ${data.ad_name})` : 'Hudson St lot'),
    message: '',
    src: 'fbform',
    src_page: 'Facebook lead form',
  };

  const text =
    `Facebook lead form\n\n` +
    `Name:    ${lead.name}\n` +
    `Phone:   ${lead.phone || '-'}\n` +
    `Email:   ${lead.email || '-'}\n` +
    `Use:     ${use || '-'}\n` +
    `Payment: ${pay || '-'}\n` +
    `Ad:      ${data.ad_name || '-'}\n\n` +
    `Source:  fbform\n` +
    `Submitted ${new Date(data.created_time || Date.now()).toLocaleString('en-US', { timeZone: 'America/New_York' })} ET`;

  const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: { user: process.env.EMAIL_USER, pass: (process.env.EMAIL_PASSWORD || '').replace(/\s/g, '') },
  });
  const [mail, saved] = await Promise.allSettled([
    transporter.sendMail({
      from: `BeTheNextOwner Website <${process.env.EMAIL_USER}>`,
      to: process.env.LEAD_TO || process.env.EMAIL_USER,
      replyTo: /@/.test(lead.email) ? lead.email : undefined,
      subject: `Buyer inquiry (Facebook form): ${lead.name} – ${use || 'Hudson St lot'}`,
      text,
    }),
    addLeadToSheet({ kind: 'buyer', lead }),
  ]);
  if (mail.status === 'rejected') console.error('Meta lead email failed', mail.reason);
  if (mail.status === 'rejected' && saved.value !== true) throw new Error(`Lead ${leadgenId} not saved anywhere`);
}

export async function POST(request) {
  const raw = await request.text();
  if (!signedByMeta(raw, request.headers.get('x-hub-signature-256'))) {
    return new Response('bad signature', { status: 401 });
  }
  if (!TOKEN) return new Response('not configured', { status: 500 });

  const body = JSON.parse(raw);
  const ids = (body.entry || []).flatMap((e) =>
    (e.changes || []).filter((c) => c.field === 'leadgen').map((c) => c.value?.leadgen_id),
  ).filter(Boolean);

  // A non-200 makes Meta retry later, so fail only when a lead was neither emailed nor saved to the sheet.
  const results = await Promise.allSettled(ids.map(handleLead));
  const failed = results.filter((r) => r.status === 'rejected');
  failed.forEach((r) => console.error(r.reason));
  return new Response(failed.length ? 'retry' : 'ok', { status: failed.length ? 500 : 200 });
}
