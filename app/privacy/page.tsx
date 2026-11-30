import SiteHeader, { PHONE, TEL } from "../site-header";

export const metadata = {
  title: "Privacy Policy | BeTheNextOwner",
  description: "How BeTheNextOwner (MJFolio, LLC) collects, uses and protects your information.",
};

const EFFECTIVE = "November 30, 2026";
const EMAIL = "info@bethenextowner.com";

const h2 = "mt-9 mb-2 text-xl font-semibold text-stone-900";
const list = "list-disc space-y-1.5 pl-5";

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-stone-50 text-stone-900">
      <SiteHeader />
      <main className="mx-auto max-w-3xl px-4 py-10 text-[15px] leading-relaxed text-stone-700">
        <h1 className="text-[clamp(28px,5vw,40px)] font-bold tracking-tight text-stone-900">Privacy Policy</h1>
        <p className="mt-1 text-sm text-stone-500">Effective {EFFECTIVE}</p>

        <p className="mt-6">
          BeTheNextOwner is a brand of MJFolio, LLC (&quot;we&quot;, &quot;us&quot;). We buy and sell vacant land directly.
          This policy explains what information we collect through bethenextowner.com, our ads, our phone line and our
          mail, how we use it, and the choices you have.
        </p>

        <h2 className={h2}>Information you give us</h2>
        <ul className={list}>
          <li>
            <strong>Inquiry and offer forms:</strong> your name, phone number, email, the property you&apos;re asking
            about or responding for (such as its parcel number, county and state), what you&apos;d like to do, and any
            message you write.
          </li>
          <li>
            <strong>New-land alerts:</strong> your email address and, if you choose, the kind of land you&apos;re looking for.
          </li>
          <li>
            <strong>Calls, texts and voicemail:</strong> when you call or text {PHONE}, we receive your phone number and
            what you tell us. Voicemails are recorded so we can return your call.
          </li>
        </ul>

        <h2 className={h2}>Information collected automatically</h2>
        <ul className={list}>
          <li>
            <strong>Ad and visit measurement:</strong> this site uses the Meta (Facebook) Pixel and may use Google tags.
            These tools use cookies and similar technology to record visits, the pages you view, your IP address and
            browser, so we can see which ads work and show our ads to people who have visited.
          </li>
          <li>
            <strong>Ad source tag:</strong> if you arrive from one of our ads or letters, the link&apos;s tag (for example
            <code className="mx-1 rounded bg-stone-200 px-1 text-[13px]">?src=fbad-home</code>) is stored in your browser
            for up to 90 days and sent with any form you submit, so we know which ad or mailer reached you.
          </li>
        </ul>

        <h2 className={h2}>Public records</h2>
        <p>
          If you received a letter from us, we found your property and mailing address in public county property
          records. You can ask us to stop contacting you at any time (see below).
        </p>

        <h2 className={h2}>How we use your information</h2>
        <ul className={list}>
          <li>To answer your inquiry and talk with you about buying or selling land.</li>
          <li>To prepare and complete a purchase, sale or payment plan you agree to.</li>
          <li>To email you new land listings, if you signed up. Every alert email lets you unsubscribe.</li>
          <li>To measure and improve our ads, and to show our ads to people who have visited our site.</li>
          <li>To keep records the law requires and to protect against fraud and spam.</li>
        </ul>

        <h2 className={h2}>Who we share it with</h2>
        <p>
          <strong>We do not sell or rent your personal information.</strong> We share it only with service providers
          that help us run the business, and only for that purpose:
        </p>
        <ul className={`${list} mt-2`}>
          <li><strong>Netlify</strong> hosts this website and processes form submissions.</li>
          <li><strong>Google</strong> provides our email, which is where form submissions and voicemails are delivered.</li>
          <li><strong>Twilio</strong> runs our phone line, text messaging and voicemail.</li>
          <li>
            <strong>Meta</strong> receives visit and ad-measurement data from the Pixel. When you submit a buyer
            inquiry or alert signup, we also tell Meta that a lead occurred, with your email, phone and name
            converted to an unreadable code (hashed) first, so Meta can match the lead to the ad you saw without
            receiving them in plain text. Seller offer responses are not sent to Meta.
          </li>
          <li><strong>Mailing services</strong> print and send our letters.</li>
        </ul>
        <p className="mt-3">
          Phone numbers and text-message opt-in information are never shared with third parties or affiliates for
          their marketing. We may also disclose information if the law requires it.
        </p>

        <h2 className={h2}>Text messages</h2>
        <p>
          If you text with us, message and data rates may apply. Reply <strong>STOP</strong> to opt out at any time, or{" "}
          <strong>HELP</strong> for help.
        </p>

        <h2 className={h2}>Your choices</h2>
        <ul className={list}>
          <li>Unsubscribe from land alerts using the link in any alert email.</li>
          <li>Ask us to stop calling, texting or mailing you by contacting us below.</li>
          <li>
            Opt out of personalized ads in your{" "}
            <a href="https://www.facebook.com/adpreferences" className="text-green-800 underline">Facebook ad preferences</a>{" "}
            and{" "}
            <a href="https://adssettings.google.com" className="text-green-800 underline">Google ad settings</a>, or
            block cookies in your browser.
          </li>
        </ul>

        <h2 id="delete" className={`${h2} scroll-mt-6`}>Deleting your information</h2>
        <p>
          To ask us to delete your information, email{" "}
          <a href={`mailto:${EMAIL}?subject=Delete my information`} className="text-green-800 underline">{EMAIL}</a>{" "}
          with the subject &quot;Delete my information&quot;, or call {PHONE}. Tell us the name, email or phone number you
          used. We will delete it within 30 days and confirm when it&apos;s done. We may keep records we&apos;re legally
          required to keep, such as documents for a completed sale or payment plan.
        </p>

        <h2 className={h2}>How long we keep it</h2>
        <p>
          We keep inquiry information while we&apos;re talking with you and for a reasonable time afterward, and keep
          records of completed transactions as long as the law requires.
        </p>

        <h2 className={h2}>Security</h2>
        <p>
          We use reputable providers and limit who can see your information. No method of sending or storing data is
          completely secure, but we work to protect it.
        </p>

        <h2 className={h2}>Children</h2>
        <p>This site is not meant for anyone under 18, and we don&apos;t knowingly collect their information.</p>

        <h2 className={h2}>Changes</h2>
        <p>If we change this policy, we&apos;ll post the new version here with a new effective date.</p>

        <h2 className={h2}>Contact us</h2>
        <p>
          MJFolio, LLC (BeTheNextOwner)
          <br />
          <a href={`mailto:${EMAIL}`} className="text-green-800 underline">{EMAIL}</a>
          <br />
          <a href={TEL} className="text-green-800 underline">{PHONE}</a>
        </p>
      </main>
    </div>
  );
}
