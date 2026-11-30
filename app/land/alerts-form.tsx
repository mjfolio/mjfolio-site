"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { getSource, newEventId, trackLead } from "../tracking";

const input =
  "w-full rounded-lg border border-stone-300 bg-white px-3 py-2.5 text-base text-stone-900 focus:border-green-800 focus:outline-2 focus:outline-offset-1 focus:outline-green-800";

// Email-only signup for visitors not ready to ask about a specific lot. Builds the buyers list.
// The "looking for" choices are the four buyer types, so each signup can get the matching ad/email.
export default function AlertsForm({ source }: { source: string }) {
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  const [error, setError] = useState("");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    const data = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(data.email.trim())) return setError("Please enter a valid email.");

    setStatus("sending");
    const eventId = newEventId();
    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, kind: "alerts", property: source, event_id: eventId, ...getSource() }),
      });
      const out = await res.json().catch(() => ({}));
      if (!res.ok || !out.ok) throw new Error(out.error || "send failed");
      trackLead("alerts", source, eventId);
      setStatus("sent");
    } catch {
      setStatus("idle");
      setError("Something went wrong. Please try again or call (561) 283-7648.");
    }
  }

  if (status === "sent") {
    return (
      <div className="rounded-2xl bg-green-50 p-5">
        <h2 className="mb-1 text-lg font-semibold">You&apos;re on the list.</h2>
        <p>We&apos;ll email you when new land comes up, before it&apos;s listed anywhere else.</p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="rounded-2xl border border-stone-200 bg-white p-6 shadow-sm">
      <h2 className="text-xl font-bold">Get new land first</h2>
      <p className="mb-4 mt-1 text-[15px] text-stone-600">
        New lots go to our email list before we advertise them. Owner financing available on most.
      </p>
      <div className="grid gap-3 sm:grid-cols-[1.2fr_1fr_auto]">
        <div>
          <label htmlFor="alerts-email" className="sr-only">Email</label>
          <input id="alerts-email" name="email" type="email" autoComplete="email" placeholder="Your email" className={input} />
        </div>
        <div>
          <label htmlFor="alerts-intent" className="sr-only">What are you looking for?</label>
          <select id="alerts-intent" name="intent" defaultValue="" className={input}>
            <option value="">Looking for… (optional)</option>
            <option>A homesite to live on now</option>
            <option>Land to build on later</option>
            <option>A getaway for camping or recreation</option>
            <option>An investment</option>
          </select>
        </div>
        <button
          type="submit"
          disabled={status === "sending"}
          className="cursor-pointer rounded-xl bg-green-800 px-5 py-2.5 font-semibold text-white hover:bg-green-700 disabled:opacity-70"
        >
          {status === "sending" ? "Sending…" : "Notify me"}
        </button>
      </div>
      <div className="absolute -left-[9999px] h-px w-px overflow-hidden" aria-hidden="true">
        <label htmlFor="alerts-website">Website</label>
        <input id="alerts-website" name="website" tabIndex={-1} autoComplete="off" />
      </div>
      <p className="mt-3 text-[15px] text-red-700" role="status" aria-live="polite">{error}</p>
      <p className="mt-1 text-[13px] text-stone-500">
        Unsubscribe anytime. We never sell your information.{" "}
        <Link href="/#privacy" className="underline">Privacy policy</Link>.
      </p>
    </form>
  );
}
