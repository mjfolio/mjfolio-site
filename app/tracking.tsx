"use client";

import Script from "next/script";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

// Ad tracking for retargeting. Each tag stays off until its ID is set in Netlify's environment variables
// (Site configuration > Environment variables), then redeploy:
//   NEXT_PUBLIC_META_PIXEL_ID   Meta Events Manager > Data sources > your pixel (a 15-16 digit number)
//   NEXT_PUBLIC_GOOGLE_TAG_ID   Google Ads "AW-..." or Google Analytics "G-..." tag ID
const META = process.env.NEXT_PUBLIC_META_PIXEL_ID;
const GTAG = process.env.NEXT_PUBLIC_GOOGLE_TAG_ID;

type W = Window & { fbq?: (...a: unknown[]) => void; gtag?: (...a: unknown[]) => void };

// One ID per form submission, sent with the form so the server's Conversions API event matches the pixel's.
export const newEventId = () => crypto.randomUUID();

// Ad/mailer source tag: links carry ?src=channel-buyertype (e.g. cl-home, fbgroup-future, wave11). The most
// recent tag is kept for 90 days, so a visitor who clicks an ad and comes back later is still credited to it.
const SRC_KEY = "btno_src";
const SRC_DAYS = 90;

function captureSource() {
  try {
    const q = new URLSearchParams(window.location.search);
    const raw = q.get("src") || q.get("utm_source");
    const src = raw?.toLowerCase().replace(/[^a-z0-9_-]/g, "").slice(0, 40);
    if (src) localStorage.setItem(SRC_KEY, JSON.stringify({ src, page: window.location.pathname, at: Date.now() }));
  } catch {} // storage blocked (private mode): skip
}

// Sent with every form: { src, src_page } or {} when the visitor didn't come from a tagged link.
export function getSource(): { src?: string; src_page?: string } {
  try {
    const s = JSON.parse(localStorage.getItem(SRC_KEY) || "null");
    if (s?.src && Date.now() - s.at < SRC_DAYS * 864e5) return { src: s.src, src_page: s.page };
  } catch {}
  return {};
}

// Call after a form is sent. `form` is "buyer" (listing inquiry), "alerts" (new-land signup) or "seller".
export function trackLead(form: string, property: string | undefined, eventId: string) {
  const w = window as W;
  const src = getSource().src || "direct";
  w.fbq?.("track", "Lead", { content_name: property || form, content_category: form, src }, { eventID: eventId });
  w.gtag?.("event", "generate_lead", { form, property, src });
}

export default function Tracking() {
  const path = usePathname();
  const first = useRef(true);
  useEffect(captureSource, [path]);
  // The pixel snippet counts the first page view; client-side navigation needs one per later route.
  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    (window as W).fbq?.("track", "PageView");
  }, [path]);

  return (
    <>
      {META && (
        <Script id="meta-pixel" strategy="afterInteractive">
          {`!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?
n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;
n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;
t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,
document,'script','https://connect.facebook.net/en_US/fbevents.js');
fbq('init','${META}');fbq('track','PageView');`}
        </Script>
      )}
      {GTAG && (
        <>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${GTAG}`} strategy="afterInteractive" />
          <Script id="google-tag" strategy="afterInteractive">
            {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}
gtag('js',new Date());gtag('config','${GTAG}');`}
          </Script>
        </>
      )}
    </>
  );
}
