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

// Call after a form is sent. `form` is "buyer" (listing inquiry) or "alerts" (new-land signup).
export function trackLead(form: string, property: string | undefined, eventId: string) {
  const w = window as W;
  w.fbq?.("track", "Lead", { content_name: property || form, content_category: form }, { eventID: eventId });
  w.gtag?.("event", "generate_lead", { form, property });
}

export default function Tracking() {
  const path = usePathname();
  const first = useRef(true);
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
