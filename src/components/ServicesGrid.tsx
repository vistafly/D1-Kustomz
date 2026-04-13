import { SERVICES } from "@/lib/services";
import ServiceCard from "./ServiceCard";

type Props = {
  variant?: "compact" | "full";
  heading?: string;
  eyebrow?: string;
  lead?: string;
};

export default function ServicesGrid({
  variant = "compact",
  heading = "What We Do",
  eyebrow = "Services",
  lead,
}: Props) {
  return (
    <section className="relative border-b border-border bg-bg py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <div className="flex items-center gap-3 font-display text-xs uppercase tracking-[0.3em] text-muted">
              <span className="h-px w-10 bg-accent" />
              {eyebrow}
            </div>
            <h2 className="mt-5 font-display text-5xl uppercase tracking-wider text-text md:text-7xl">
              {heading}
            </h2>
          </div>
          {lead && (
            <p className="max-w-md text-sm leading-relaxed text-muted md:text-base">
              {lead}
            </p>
          )}
        </div>

        <div className="mt-16 grid gap-px bg-border sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service, i) => (
            <ServiceCard
              key={service.slug}
              service={service}
              variant={variant}
              index={i}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
