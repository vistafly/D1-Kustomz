import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";
import { SHOP } from "@/lib/shop";

export default function CTA() {
  return (
    <section className="relative overflow-hidden border-b border-border bg-bg py-24 md:py-32">
      <div className="absolute inset-0 bg-grid opacity-40" aria-hidden />
      <div
        className="pointer-events-none absolute -bottom-20 -left-20 h-80 w-80 rounded-full bg-accent/15 blur-3xl"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -right-20 -top-20 h-80 w-80 rounded-full bg-accent/10 blur-3xl"
        aria-hidden
      />

      <div className="relative mx-auto max-w-7xl px-5 md:px-8">
        <div className="border border-border bg-surface/60 p-10 backdrop-blur md:p-16">
          <div className="flex flex-col items-start justify-between gap-10 lg:flex-row lg:items-center">
            <div>
              <div className="flex items-center gap-3 font-display text-xs uppercase tracking-[0.3em] text-muted">
                <span className="h-px w-10 bg-accent" />
                Quotes & Estimates
              </div>
              <h2 className="mt-5 font-display text-5xl uppercase tracking-wider text-text md:text-7xl">
                Ready to
                <br />
                <span className="text-accent">build?</span>
              </h2>
              <p className="mt-6 max-w-xl text-base leading-relaxed text-muted md:text-lg">
                Drop by the shop, send a few photos, or call. We'll walk your vehicle, give
                you an honest read, and quote real numbers — no high-pressure sales.
              </p>
            </div>
            <div className="flex flex-col gap-4">
              <Link
                href="/contact"
                className="group inline-flex items-center justify-between gap-6 border border-accent bg-accent px-8 py-5 font-display text-sm uppercase tracking-[0.25em] text-white transition-all hover:bg-accent-dark"
              >
                Start A Quote
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <a
                href={SHOP.phoneHref}
                className="group inline-flex items-center justify-between gap-6 border border-border bg-transparent px-8 py-5 font-display text-sm uppercase tracking-[0.25em] text-text transition-all hover:border-accent hover:text-accent"
              >
                <span className="flex items-center gap-3">
                  <Phone className="h-4 w-4" />
                  {SHOP.phone}
                </span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
