import nodemailer from 'nodemailer';
import { sendMetaLead } from './meta-capi';
import { addLeadToSheet } from './sheet';

// Emails a landing-page form submission to LEAD_TO (defaults to EMAIL_USER).
// Seller responses come from the home page; buyer inquiries (kind: 'buyer') from /land listings.
// src / src_page: the ad or mailer tag (?src=...) the visitor arrived with, and the page it landed on.
const FIELDS = ['name', 'phone', 'email', 'apn', 'county', 'state', 'intent', 'message', 'property', 'src', 'src_page'];

// Single-line fields get newlines collapsed (keeps the email subject/header clean)
function clean(v, max, multiline = false) {
  const s = String(v || '');
  return (multiline ? s : s.replace(/[\r\n]+/g, ' ')).trim().slice(0, max);
}

export async function POST(request) {
  const body = await request.json().catch(() => ({}));

  // Honeypot: bots fill the hidden "website" field. Pretend success.
  if (body.website) return Response.json({ ok: true });

  const lead = {};
  for (const f of FIELDS) lead[f] = f === 'message' ? clean(body[f], 3000, true) : clean(body[f], 200);

  const alerts = body.kind === 'alerts'; // new-land email signup: email only, other fields optional
  const validEmail = /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(lead.email);
  if (alerts ? !validEmail : !lead.name || (!lead.phone && !lead.email) || !lead.intent) {
    return Response.json({ ok: false, error: 'missing fields' }, { status: 400 });
  }
  if (alerts) {
    lead.name ||= '(not given)';
    lead.intent ||= 'Buyer list signup (no preference given)';
  }

  const buyer = body.kind === 'buyer' || alerts;
  const optOut = !buyer && lead.intent.startsWith('Not interested');
  const when = new Date().toLocaleString('en-US', { timeZone: 'America/New_York' });
  const where = [lead.county, lead.state].filter(Boolean).join(', ');
  const subject = alerts
    ? `Buyer list signup: ${lead.email} – ${lead.intent}`
    : buyer
    ? `Buyer inquiry: ${lead.name} – ${lead.property || lead.apn || 'land listing'}`
    : optOut
      ? `Opt-out: ${lead.name}${lead.apn ? ` (APN ${lead.apn})` : ''}`
      : `New seller lead: ${lead.name}${where ? ` – ${where}` : ''}`;

  const text =
    `${lead.intent}\n\n` +
    (buyer ? `Property: ${lead.property || '-'}\n` : '') +
    `Name:    ${lead.name}\n` +
    `Phone:   ${lead.phone || '-'}\n` +
    `Email:   ${lead.email || '-'}\n` +
    `APN:     ${lead.apn || '-'}\n` +
    `County:  ${lead.county || '-'}\n` +
    `State:   ${lead.state || '-'}\n\n` +
    `Source:  ${lead.src ? `${lead.src} (landed on ${lead.src_page || '-'})` : 'direct / untagged'}\n\n` +
    `Message:\n${lead.message || '-'}\n\n` +
    `Submitted ${when} ET via ${request.headers.get('host') || 'website'}`;

  const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: { user: process.env.EMAIL_USER, pass: (process.env.EMAIL_PASSWORD || '').replace(/\s/g, '') },
  });

  // Buyer leads also go to Meta's Conversions API (no-op until configured); seller leads don't.
  const metaLead = buyer
    ? sendMetaLead({ request, lead, form: alerts ? 'alerts' : 'buyer', eventId: clean(body.event_id, 64) })
    : null;

  // Every lead (buyer, alerts signup, seller) is also added to the Google Sheet lead list.
  const sheetRow = addLeadToSheet({ kind: alerts ? 'alerts' : buyer ? 'buyer' : 'seller', lead });

  try {
    await transporter.sendMail({
      from: `BeTheNextOwner Website <${process.env.EMAIL_USER}>`,
      to: process.env.LEAD_TO || process.env.EMAIL_USER,
      replyTo: validEmail ? lead.email : undefined,
      subject,
      text,
    });
    await Promise.all([metaLead, sheetRow]);
    return Response.json({ ok: true });
  } catch (err) {
    console.error('Lead email failed', err);
    // The lead is safe if the sheet saved it, so the visitor sees the normal thank-you instead of an error.
    const [, saved] = await Promise.all([metaLead, sheetRow]);
    if (saved) return Response.json({ ok: true });
    return Response.json({ ok: false, error: 'email failed' }, { status: 500 });
  }
}
