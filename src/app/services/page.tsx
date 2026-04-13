import type { Metadata } from "next";
import ServicesGrid from "@/components/ServicesGrid";
import CTA from "@/components/CTA";
import HeroBackground from "@/components/HeroBackground";

export const metadata: Metadata = {
  title: "Services — D1 Kustomz & Restorationz",
  description:
    "Paint match, paint corrections, restoration body work, fiberglass repairs, body & trim, brakes, exhaust, oil change, and welding. All in-house in Selma, CA — serving Selma and the surrounding areas.",
};

export default function ServicesPage() {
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
            Services
          </div>
          <h1 className="mt-5 font-display text-6xl uppercase leading-[0.85] tracking-tight text-text text-balance md:text-8xl lg:text-9xl">
            Everything
            <br />
            under
            <br />
            <span className="text-accent">one roof.</span>
          </h1>
          <p className="mt-8 max-w-2xl text-base leading-relaxed text-muted md:text-lg">
            From factory-match paint repairs to full rotisserie restorations — plus the
            honest mechanical work your ride needs along the way. Nine services, one shop,
            no hand-offs to outside vendors.
          </p>
        </div>
      </section>

      <ServicesGrid
        variant="full"
        heading="Full Menu"
        eyebrow="All Services"
        lead="Every card below is work we do in-house. Click through, give us a call, or drop by the shop to talk specifics."
      />

      <CTA />
    </>
  );
}
