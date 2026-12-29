import SiteHeader, { PHONE, TEL } from "../site-header";

export const metadata = {
  title: "Text Messaging Terms | BeTheNextOwner",
  description: "Terms for text messages with BeTheNextOwner (MJFolio, LLC).",
};

const EMAIL = "info@bethenextowner.com";
const h2 = "mt-7 mb-1.5 text-lg font-semibold text-stone-900";

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-stone-50 text-stone-900">
      <SiteHeader />
      <main className="mx-auto max-w-3xl px-4 py-10 text-[15px] leading-relaxed text-stone-700">
        <h1 className="text-[clamp(28px,5vw,40px)] font-bold tracking-tight text-stone-900">Text Messaging Terms</h1>
        <p className="mt-1 text-sm text-stone-500">Effective December 29, 2026</p>

        <h2 className={h2}>Who we are</h2>
        <p>BeTheNextOwner is a brand of MJFolio, LLC. We buy and sell vacant land.</p>

        <h2 className={h2}>What you&apos;ll receive</h2>
        <p>
          When you text us at {PHONE}, you agree to receive text messages from us about buying or selling land. That
          includes answers to your questions, scheduling calls, and updates on paperwork and closing. Agreeing to texts is
          not a condition of any purchase or sale.
        </p>

        <h2 className={h2}>Frequency and cost</h2>
        <p>Message frequency varies with your conversation. Message and data rates may apply.</p>

        <h2 className={h2}>How to stop or get help</h2>
        <p>
          Reply STOP at any time to opt out. Reply HELP for help, or contact us using the details below. Reply START to opt
          back in.
        </p>

        <h2 className={h2}>Delivery</h2>
        <p>Mobile carriers are not liable for delayed or undelivered messages.</p>

        <h2 className={h2}>Privacy</h2>
        <p>
          Phone numbers and text-message opt-in information are never shared with third parties or affiliates for
          marketing. Read our <a href="/privacy" className="text-green-800 underline">Privacy Policy</a>.
        </p>

        <h2 className={h2}>Contact</h2>
        <p>
          MJFolio, LLC (BeTheNextOwner) · <a href={`mailto:${EMAIL}`} className="text-green-800 underline">{EMAIL}</a> ·{" "}
          <a href={TEL} className="text-green-800 underline">{PHONE}</a>
        </p>
      </main>
    </div>
  );
}
