import type { Service } from "@/lib/services";
import { ArrowUpRight } from "lucide-react";

type Props = {
  service: Service;
  variant?: "compact" | "full";
  index?: number;
};

export default function ServiceCard({ service, variant = "compact", index }: Props) {
  const Icon = service.icon;

  return (
    <div className="group relative flex h-full flex-col border border-border bg-surface p-8 transition-all duration-200 hover:border-accent hover:bg-surface-2">
      <div
        className="absolute left-0 top-0 h-[3px] w-0 bg-accent transition-all duration-300 group-hover:w-full"
        aria-hidden
      />

      <div className="flex items-start justify-between">
        <div className="flex h-14 w-14 items-center justify-center border border-border bg-bg text-accent transition-colors group-hover:border-accent">
          <Icon className="h-7 w-7" strokeWidth={1.5} />
        </div>
        {typeof index === "number" && (
          <span className="font-display text-xs uppercase tracking-[0.3em] text-muted">
            {String(index + 1).padStart(2, "0")}
          </span>
        )}
      </div>

      <h3 className="mt-8 font-display text-2xl uppercase tracking-wider text-text md:text-3xl">
        {service.title}
      </h3>

      <p className="mt-3 text-sm leading-relaxed text-muted">
        {variant === "full" ? service.longDescription : service.blurb}
      </p>

      {variant === "full" && (
        <ul className="mt-6 flex flex-col gap-2 border-t border-border pt-6 text-sm text-muted">
          {service.bullets.map((b) => (
            <li key={b} className="flex items-start gap-2">
              <span className="mt-2 h-px w-4 shrink-0 bg-accent" aria-hidden />
              <span>{b}</span>
            </li>
          ))}
        </ul>
      )}

      <div className="mt-auto flex items-center gap-2 pt-8 font-display text-xs uppercase tracking-[0.3em] text-muted transition-colors group-hover:text-accent">
        <span>In-House Service</span>
        <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      </div>
    </div>
  );
}
