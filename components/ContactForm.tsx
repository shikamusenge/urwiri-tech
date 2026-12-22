"use client";
import { useState } from "react";
import { config } from "@/lib/content";
export default function ContactForm() {
  const [note, setNote] = useState("");
  const [busy, setBusy] = useState(false);
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    if (!config.endpoint) return setNote("The form is not connected yet, so your message was not sent.");
    setBusy(true);
    try {
      const res = await fetch(config.endpoint, { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify(Object.fromEntries(new FormData(form))) });
      if (!res.ok) throw new Error();
      form.reset(); setNote("Message sent. Thank you.");
    } catch { setNote("Your message was not sent. Please try again."); }
    setBusy(false);
  }
  return <form onSubmit={submit} className="glass space-y-4 p-6">
    {[["name","Full Name","text"],["email","Email Address","email"],["subject","Subject","text"]].map(([n, l, t]) =>
      <label key={n} className="block text-sm">{l}<input required name={n} type={t} className="field mt-1"/></label>)}
    <label className="block text-sm">Message<textarea required name="message" rows={4} className="field mt-1"/></label>
    <button disabled={busy} className="primary">{busy ? "Sending…" : "Send Message"}</button>
    <p role="status" className="text-sm text-cyan">{note}</p>
  </form>;
}
