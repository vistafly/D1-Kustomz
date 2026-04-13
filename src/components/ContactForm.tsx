"use client";

import { useState, type FormEvent } from "react";
import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import { db, isFirebaseConfigured } from "@/lib/firebase";
import { SERVICES } from "@/lib/services";
import { ArrowRight, CheckCircle2, AlertTriangle } from "lucide-react";

type Status = "idle" | "submitting" | "success" | "error";

const inputBase =
  "w-full border border-border bg-bg px-4 py-3 font-body text-sm text-text placeholder:text-muted focus:border-accent focus:outline-none";
const labelBase =
  "block font-display text-[11px] uppercase tracking-[0.25em] text-muted";

export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);

    const form = e.currentTarget;
    const data = new FormData(form);
    const payload = {
      name: String(data.get("name") ?? "").trim(),
      email: String(data.get("email") ?? "").trim(),
      phone: String(data.get("phone") ?? "").trim(),
      vehicle: String(data.get("vehicle") ?? "").trim(),
      service: String(data.get("service") ?? "").trim(),
      message: String(data.get("message") ?? "").trim(),
    };

    if (!payload.name || !payload.email || !payload.message) {
      setStatus("error");
      setError("Name, email, and message are required.");
      return;
    }

    if (!isFirebaseConfigured || !db) {
      setStatus("error");
      setError(
        "Contact form is not connected yet. Please call or email us directly — see info on the left.",
      );
      return;
    }

    setStatus("submitting");
    try {
      await addDoc(collection(db, "contacts"), {
        ...payload,
        createdAt: serverTimestamp(),
        source: "website",
      });
      setStatus("success");
      form.reset();
    } catch (err) {
      console.error(err);
      setStatus("error");
      setError("Something went wrong. Please try again or call the shop.");
    }
  }

  if (status === "success") {
    return (
      <div className="border border-accent bg-surface p-10">
        <CheckCircle2 className="h-10 w-10 text-accent" strokeWidth={1.5} />
        <h3 className="mt-6 font-display text-3xl uppercase tracking-wider text-text">
          Message received.
        </h3>
        <p className="mt-4 text-sm leading-relaxed text-muted">
          Thanks for reaching out. We'll get back to you shortly — usually within one
          business day. For urgent jobs, give the shop a call.
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="mt-8 inline-flex items-center gap-2 border border-border bg-bg px-5 py-3 font-display text-xs uppercase tracking-[0.25em] text-text transition-all hover:border-accent hover:text-accent"
        >
          Send Another
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="border border-border bg-surface p-8 md:p-10">
      <div className="flex items-center gap-3 font-display text-xs uppercase tracking-[0.3em] text-muted">
        <span className="h-px w-10 bg-accent" />
        Request A Quote
      </div>
      <h2 className="mt-4 font-display text-4xl uppercase tracking-wider text-text md:text-5xl">
        Tell us about
        <br />
        <span className="text-accent">the job.</span>
      </h2>

      <div className="mt-10 grid gap-6 md:grid-cols-2">
        <div>
          <label htmlFor="name" className={labelBase}>
            Name *
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            autoComplete="name"
            className={`${inputBase} mt-2`}
            placeholder="Your full name"
          />
        </div>
        <div>
          <label htmlFor="phone" className={labelBase}>
            Phone
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            className={`${inputBase} mt-2`}
            placeholder="(555) 555-5555"
          />
        </div>
        <div className="md:col-span-2">
          <label htmlFor="email" className={labelBase}>
            Email *
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            autoComplete="email"
            className={`${inputBase} mt-2`}
            placeholder="you@example.com"
          />
        </div>
        <div>
          <label htmlFor="vehicle" className={labelBase}>
            Vehicle (Year / Make / Model)
          </label>
          <input
            id="vehicle"
            name="vehicle"
            type="text"
            className={`${inputBase} mt-2`}
            placeholder="2003 Chevy Silverado"
          />
        </div>
        <div>
          <label htmlFor="service" className={labelBase}>
            Service
          </label>
          <select
            id="service"
            name="service"
            className={`${inputBase} mt-2 appearance-none`}
            defaultValue=""
          >
            <option value="" disabled>
              Select a service
            </option>
            {SERVICES.map((s) => (
              <option key={s.slug} value={s.title}>
                {s.title}
              </option>
            ))}
            <option value="Other">Other / Not sure</option>
          </select>
        </div>
        <div className="md:col-span-2">
          <label htmlFor="message" className={labelBase}>
            Message *
          </label>
          <textarea
            id="message"
            name="message"
            required
            rows={6}
            className={`${inputBase} mt-2 resize-y`}
            placeholder="Tell us what you're working on, damage, timeline, photos you can send later, etc."
          />
        </div>
      </div>

      {status === "error" && error && (
        <div className="mt-6 flex items-start gap-3 border border-accent bg-accent/10 p-4 text-sm text-text">
          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
          <span>{error}</span>
        </div>
      )}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="group mt-8 inline-flex items-center gap-3 border border-accent bg-accent px-8 py-4 font-display text-sm uppercase tracking-[0.25em] text-white transition-all hover:bg-accent-dark disabled:cursor-not-allowed disabled:opacity-60"
      >
        {status === "submitting" ? "Sending…" : "Send Message"}
        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
      </button>

      <p className="mt-4 text-xs uppercase tracking-[0.2em] text-muted">
        * Required
      </p>
    </form>
  );
}
