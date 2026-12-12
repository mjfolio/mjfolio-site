"use client";

import { useSyncExternalStore } from "react";

const noSubscribe = () => () => {};

// Time-limited offer banner on a listing. The page is prerendered, so the end date is checked in the
// visitor's browser: the banner disappears on its own at `until` without a redeploy.
export default function PromoBanner({ until, title, text }: { until: string; title: string; text: string }) {
  // Server render: hidden. In the browser: shown until the offer ends.
  const show = useSyncExternalStore(noSubscribe, () => Date.now() < Date.parse(until), () => false);
  if (!show) return null;
  return (
    <div className="mb-5 rounded-2xl border border-amber-300 bg-amber-50 px-5 py-4">
      <p className="text-lg font-bold text-amber-900">{title}</p>
      <p className="text-stone-700">
        {text}{" "}
        <a href="#name" className="font-semibold text-green-800 underline">Claim it</a>
      </p>
    </div>
  );
}
