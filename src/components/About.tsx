import Link from "next/link";
import { ArrowRight } from "lucide-react";

const STATS = [
  { value: "20+", label: "Years In The Trade" },
  { value: "1000+", label: "Builds Completed" },
  { value: "100%", label: "Work Done In-House" },
  { value: "0", label: "Corners Cut" },
];

export default function About() {
  return (
    <section className="relative border-b border-border bg-surface py-24 md:py-32">
      <div className="absolute inset-0 bg-noise opacity-[0.08] mix-blend-overlay" aria-hidden />
      <div className="relative mx-auto grid max-w-7xl gap-16 px-5 md:px-8 lg:grid-cols-2 lg:gap-24">
        <div>
          <div className="flex items-center gap-3 font-display text-xs uppercase tracking-[0.3em] text-muted">
            <span className="h-px w-10 bg-accent" />
            About The Shop
          </div>
          <h2 className="mt-5 font-display text-5xl uppercase tracking-wider text-text md:text-7xl">
            Real work.
            <br />
            <span className="text-accent">Real metal.</span>
          </h2>
          <div className="mt-8 flex flex-col gap-5 text-base leading-relaxed text-muted">
            <p>
              D1 Kustomz & Restorationz is a Selma auto body and restoration shop built
              around one idea — if it's worth doing, it's worth doing the right way. We
              serve all of Selma and the surrounding areas, painting, welding, fabricating,
              and wrenching on trucks, classics, daily drivers, and one-off builds.
            </p>
            <p>
              Our customers are truck guys, classic owners, shop regulars, and folks who
              got turned away from places that didn't want to take the time. We take the
              time. Every panel gets aligned. Every weld gets prepped. Every color gets
              matched under light that actually means something.
            </p>
          </div>
          <Link
            href="/contact"
            className="mt-10 inline-flex items-center gap-3 border border-border bg-bg px-6 py-4 font-display text-xs uppercase tracking-[0.25em] text-text transition-all hover:border-accent hover:text-accent"
          >
            Talk To Us
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-px self-start bg-border">
          {STATS.map((s) => (
            <div
              key={s.label}
              className="flex flex-col items-start justify-between bg-surface p-8 md:p-10"
            >
              <div className="font-display text-5xl uppercase tracking-wider text-accent md:text-6xl">
                {s.value}
              </div>
              <div className="mt-6 text-[11px] uppercase tracking-[0.25em] text-muted">
                {s.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
