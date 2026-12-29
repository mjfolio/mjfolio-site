import SiteHeader, { PHONE, TEL } from "../site-header";

export const metadata = {
  title: "Privacy Policy | BeTheNextOwner",
  description: "How BeTheNextOwner (MJFolio, LLC) collects and uses your information.",
};

const EMAIL = "info@bethenextowner.com";
const h2 = "mt-7 mb-1.5 text-lg font-semibold text-stone-900";

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-stone-50 text-stone-900">
      <SiteHeader />
      <main className="mx-auto max-w-3xl px-4 py-10 text-[15px] leading-relaxed text-stone-700">
        <h1 className="text-[clamp(28px,5vw,40px)] font-bold tracking-tight text-stone-900">Privacy Policy</h1>
        <p className="mt-1 text-sm text-stone-500">Effective December 29, 2026</p>

        <h2 className={h2}>What we collect</h2>
        <p>
          BeTheNextOwner, a brand of MJFolio, LLC, collects the information you give us through our forms, calls and
          texts, such as your name, phone number, email and property details. We use it to respond to you, to buy or
          sell land with you, and to send land alerts if you sign up. If you received a letter from us, your address
          came from public property records.
        </p>

        <h2 className={h2}>Cookies and ads</h2>
        <p>
          This site uses the Meta (Facebook) Pixel and Google tags, which use cookies to measure visits and show our ads
          to people who have visited. When you send a buyer inquiry, we also tell Meta a lead occurred, with your
          contact details hashed (converted to an unreadable code) first. You can adjust ad settings in your{" "}
          <a href="https://www.facebook.com/adpreferences" className="text-green-800 underline">Facebook</a> or{" "}
          <a href="https://adssettings.google.com" className="text-green-800 underline">Google</a> account.
        </p>

        <h2 className={h2}>Sharing</h2>
        <p>
          We do not sell or rent your personal information. We share it only with the providers that run our website,
          email, phone and mail. Phone numbers and text-message opt-in information are never shared with third
          parties or affiliates for marketing. Message frequency varies. Message and data rates may apply to texts; reply STOP to opt out or
          HELP for help. See our <a href="/terms" className="text-green-800 underline">Text Messaging Terms</a>.
        </p>

        <h2 id="delete" className={`${h2} scroll-mt-6`}>Deleting your information</h2>
        <p>
          Email <a href={`mailto:${EMAIL}`} className="text-green-800 underline">{EMAIL}</a> with the name, email or
          phone number you used, and we&apos;ll delete your information within 30 days, except records the law requires
          us to keep.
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
