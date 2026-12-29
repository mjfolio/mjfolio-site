import { PHONE } from "./site-header";

// SMS opt-in disclosure. The wording is quoted in our A2P 10DLC registration, so keep the two the same.
export default function TextUs() {
  return (
    <p className="mt-3 border-t border-stone-200 pt-3 text-[13px] text-stone-500">
      <a href="sms:+15612837648" className="font-semibold text-green-800 underline">Text us at {PHONE}</a>.
      {" "}By texting us, you agree to receive text messages from BeTheNextOwner (MJFolio, LLC) about buying or selling
      land. Message frequency varies. Msg &amp; data rates may apply. Reply STOP to opt out, HELP for help. See our{" "}
      <a href="/terms" className="underline">Terms</a> and <a href="/privacy" className="underline">Privacy Policy</a>.
    </p>
  );
}
