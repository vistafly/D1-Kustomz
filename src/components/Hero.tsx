import Link from "next/link";
import { ArrowRight, Wrench } from "lucide-react";
import HeroBackground from "./HeroBackground";

export default function Hero() {
  return (
    <section className="relative flex min-h-170 flex-col overflow-hidden border-b border-border bg-bg md:min-h-195">
      <HeroBackground />
      <div className="absolute inset-0 bg-grid opacity-30" aria-hidden />
      <div className="absolute inset-0 bg-noise opacity-[0.10] mix-blend-overlay" aria-hidden />
      <div
        className="pointer-events-none absolute -right-24 top-1/2 h-[140%] w-[60%] -translate-y-1/2 rotate-12 bg-linear-to-br from-accent/20 via-transparent to-transparent blur-3xl"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute left-0 top-0 h-full w-2 bg-accent"
        aria-hidden
      />

      <div className="relative mx-auto grid w-full max-w-7xl flex-1 content-center gap-10 px-5 py-16 md:px-8 md:py-20 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-8">
          <div className="inline-flex items-center gap-2 border border-border bg-surface/60 px-4 py-2 font-display text-xs uppercase tracking-[0.3em] text-muted backdrop-blur">
            <Wrench className="h-3.5 w-3.5 text-accent" />
            Selma, California
          </div>

          <h1 className="mt-8 font-display text-6xl uppercase leading-[0.82] tracking-tight text-text text-balance sm:text-7xl md:text-8xl lg:text-[9rem]">
            Built in
            <br />
            <span className="text-accent">Selma.</span>
            <br />
            Dialed in right.
          </h1>

          <p className="mt-8 max-w-xl text-base leading-relaxed text-muted md:text-lg">
            Custom paint, restoration body work, welding, fabrication, and honest
            mechanical service. No corner cuts. No guesswork. Just real craft, real metal,
            and work that holds up.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <Link
              href="/services"
              className="group inline-flex items-center gap-3 border border-accent bg-accent px-7 py-4 font-display text-sm uppercase tracking-[0.25em] text-white transition-all hover:bg-accent-dark"
            >
              View Services
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              href="/contact"
              className="group inline-flex items-center gap-3 border border-border bg-transparent px-7 py-4 font-display text-sm uppercase tracking-[0.25em] text-text transition-all hover:border-accent hover:text-accent"
            >
              Get a Quote
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>

        <div className="relative hidden lg:col-span-4 lg:block">
          <div className="absolute right-0 top-4 flex flex-col gap-0 border-l border-border pl-8">
            {[
              { k: "EST", v: "Selma, CA" },
              { k: "SPECIALTY", v: "Paint & Resto" },
              { k: "SHOP", v: "Full Service" },
              { k: "STANDARD", v: "No Shortcuts" },
            ].map((item) => (
              <div
                key={item.k}
                className="border-b border-border py-5 last:border-b-0"
              >
                <div className="text-[10px] uppercase tracking-[0.3em] text-muted">
                  {item.k}
                </div>
                <div className="mt-1 font-display text-xl uppercase tracking-wider text-text">
                  {item.v}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="relative border-t border-border bg-surface/40">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-5 py-5 font-display text-xs uppercase tracking-[0.3em] text-muted md:px-8">
          <span className="accent-bar text-text">Paint</span>
          <span>Restoration</span>
          <span>Fiberglass</span>
          <span>Welding</span>
          <span>Brakes</span>
          <span>Exhaust</span>
          <span>Body & Trim</span>
        </div>
      </div>
    </section>
  );
}
