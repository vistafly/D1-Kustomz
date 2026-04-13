import type { Metadata } from "next";
import { MapPin, Phone, Mail, Clock, Navigation, ExternalLink } from "lucide-react";
import ContactForm from "@/components/ContactForm";
import HeroBackground from "@/components/HeroBackground";
import { SHOP } from "@/lib/shop";

export const metadata: Metadata = {
  title: "Contact — D1 Kustomz & Restorationz",
  description:
    "Get a quote from D1 Kustomz & Restorationz in Selma, CA — serving Selma and the surrounding areas. Call, email, or send us photos of your project.",
};

export default function ContactPage() {
  return (
    <>
      <section className="relative flex min-h-170 flex-col overflow-hidden border-b border-border bg-bg md:min-h-195">
        <HeroBackground />
        <div className="absolute inset-0 bg-grid opacity-20" aria-hidden />
        <div
          className="pointer-events-none absolute left-0 top-0 h-full w-2 bg-accent"
          aria-hidden
        />
        <div className="relative mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center px-5 py-16 md:px-8 md:py-20">
          <div className="flex items-center gap-3 font-display text-xs uppercase tracking-[0.3em] text-muted">
            <span className="h-px w-10 bg-accent" />
            Contact
          </div>
          <h1 className="mt-5 font-display text-6xl uppercase leading-[0.85] tracking-tight text-text md:text-8xl lg:text-9xl">
            Let's talk
            <br />
            <span className="text-accent">shop.</span>
          </h1>
          <p className="mt-8 max-w-2xl text-base leading-relaxed text-muted md:text-lg">
            Send a message, call the shop, or drop by. We'll walk your vehicle and give you
            an honest read on what it needs.
          </p>
        </div>
      </section>

      <section className="border-b border-border bg-bg py-20 md:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 md:px-8 lg:grid-cols-5 lg:gap-16">
          <aside className="lg:col-span-2">
            <div className="flex flex-col gap-px bg-border">
              <div className="bg-surface p-8">
                <div className="flex items-center gap-3">
                  <MapPin className="h-5 w-5 text-accent" />
                  <h3 className="font-display text-sm uppercase tracking-[0.25em] text-text">
                    Location
                  </h3>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-muted">
                  {SHOP.addressLine1}
                  {SHOP.addressLine2 ? (
                    <>
                      <br />
                      {SHOP.addressLine2}
                    </>
                  ) : null}
                </p>
                <a
                  href={SHOP.mapDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center gap-2 border border-border bg-bg px-4 py-2 font-display text-[11px] uppercase tracking-[0.25em] text-text transition-all hover:border-accent hover:text-accent"
                >
                  <Navigation className="h-3.5 w-3.5" />
                  Get Directions
                </a>
              </div>

              <div className="bg-surface p-8">
                <div className="flex items-center gap-3">
                  <Phone className="h-5 w-5 text-accent" />
                  <h3 className="font-display text-sm uppercase tracking-[0.25em] text-text">
                    Phone
                  </h3>
                </div>
                <a
                  href={SHOP.phoneHref}
                  className="mt-4 block font-display text-2xl uppercase tracking-wider text-text transition-colors hover:text-accent"
                >
                  {SHOP.phone}
                </a>
              </div>

              <div className="bg-surface p-8">
                <div className="flex items-center gap-3">
                  <Mail className="h-5 w-5 text-accent" />
                  <h3 className="font-display text-sm uppercase tracking-[0.25em] text-text">
                    Email
                  </h3>
                </div>
                <a
                  href={SHOP.emailHref}
                  className="mt-4 block break-all text-sm text-muted transition-colors hover:text-accent"
                >
                  {SHOP.email}
                </a>
              </div>

              <div className="bg-surface p-8">
                <div className="flex items-center gap-3">
                  <Clock className="h-5 w-5 text-accent" />
                  <h3 className="font-display text-sm uppercase tracking-[0.25em] text-text">
                    Shop Hours
                  </h3>
                </div>
                <ul className="mt-4 flex flex-col gap-2 text-sm text-muted">
                  {SHOP.hours.map((h) => (
                    <li key={h.day} className="flex justify-between gap-4">
                      <span className="uppercase tracking-wider text-text">{h.day}</span>
                      <span>{h.time}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </aside>

          <div className="lg:col-span-3">
            <ContactForm />
          </div>
        </div>
      </section>

      <section className="relative border-b border-border bg-bg">
        <div className="mx-auto max-w-7xl px-5 pt-20 md:px-8 md:pt-28">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <div className="flex items-center gap-3 font-display text-xs uppercase tracking-[0.3em] text-muted">
                <span className="h-px w-10 bg-accent" />
                Find The Shop
              </div>
              <h2 className="mt-5 font-display text-5xl uppercase tracking-wider text-text md:text-6xl">
                Drop by
                <br />
                <span className="text-accent">the shop.</span>
              </h2>
            </div>
            <a
              href={SHOP.mapPlaceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border border-border bg-surface px-5 py-3 font-display text-xs uppercase tracking-[0.25em] text-text transition-all hover:border-accent hover:text-accent"
            >
              Open In Google Maps
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        <div className="mx-auto mt-12 max-w-7xl px-5 pb-20 md:px-8 md:pb-28">
          <div className="relative border border-border bg-surface">
            <div className="relative h-105 w-full md:h-130">
              <iframe
                src={SHOP.mapEmbedUrl}
                title={`${SHOP.name} — Google Maps`}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
                className="absolute inset-0 h-full w-full grayscale contrast-110"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
