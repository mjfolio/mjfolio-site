// Adds each lead to the BeTheNextOwner Google Sheet (Buyers / Sellers tabs) through its Apps Script web app.
// Off unless both are set in Netlify: LEADS_SHEET_URL (the web app URL) and LEADS_SHEET_SECRET.
// The script lives in LandInvestor/leads_sheet/Code.gs. A sheet failure is logged and never blocks the email.
// Returns true when the row was saved.
const URL = process.env.LEADS_SHEET_URL;
const SECRET = process.env.LEADS_SHEET_SECRET;

export async function addLeadToSheet({ kind, lead }) {
  if (!URL || !SECRET) return false;
  try {
    const res = await fetch(URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ secret: SECRET, kind, lead }),
      redirect: 'follow',
      signal: AbortSignal.timeout(8000),
    });
    const body = await res.json().catch(() => ({}));
    if (res.ok && body.ok) return true;
    console.error('Lead sheet', res.status, body);
  } catch (err) {
    console.error('Lead sheet', err);
  }
  return false;
}
