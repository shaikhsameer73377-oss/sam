import { AnimatedCounter } from "@/components/ui/AnimatedCounter";
import { STATS } from "@/lib/constants";

export function StatsSection() {
  return (
    <section className="section-y bg-ink">
      <div className="container-page">
        <p className="text-center text-xs font-semibold uppercase tracking-wide text-white/50">
          Planned platform targets
        </p>
        <div className="mt-8 grid grid-cols-2 gap-8 md:grid-cols-4">
          {STATS.map((s) => (
            <AnimatedCounter key={s.label} value={s.value} suffix={s.suffix} label={s.label} dark />
          ))}
        </div>
      </div>
    </section>
  );
}
