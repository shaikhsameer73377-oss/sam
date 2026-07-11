import { TrustBadge } from "@/components/ui/TrustBadge";
import { TRUST_CATEGORIES } from "@/lib/constants";

export function TrustStrip() {
  return (
    <section className="border-y border-border bg-surface-alt py-8">
      <div className="container-page flex flex-wrap items-center justify-center gap-3">
        <p className="mr-2 text-sm text-ink/50">Built for</p>
        {TRUST_CATEGORIES.map((c) => (
          <TrustBadge key={c} label={c} />
        ))}
      </div>
    </section>
  );
}
