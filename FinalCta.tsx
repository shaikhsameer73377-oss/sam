import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";
import type { PlanId } from "@/lib/constants";

export function PricingCard({
  id,
  name,
  price,
  period,
  cta,
  features,
  highlighted,
}: {
  id: PlanId;
  name: string;
  price: string;
  period: string;
  cta: string;
  features: string[];
  highlighted?: boolean;
}) {
  return (
    <div
      className={cn(
        "relative flex flex-col rounded-xl2 border bg-white p-8 shadow-card",
        highlighted ? "border-2 border-brand" : "border-border"
      )}
    >
      {highlighted && (
        <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-brand px-4 py-1 text-xs font-semibold text-white">
          Most Popular
        </span>
      )}
      <h3 className="font-display text-xl font-semibold text-ink">{name}</h3>
      <p className="mt-4">
        <span className="font-display text-4xl font-semibold text-ink">{price}</span>
        <span className="text-sm text-ink/50">/{period}</span>
      </p>
      <ul className="mt-6 flex-1 space-y-3">
        {features.map((f) => (
          <li key={f} className="flex items-start gap-2 text-sm text-ink/70">
            <span aria-hidden="true" className="mt-0.5 text-brand">✓</span>
            {f}
          </li>
        ))}
      </ul>
      <Button
        href={id === "team" ? "/contact" : "/coming-soon"}
        variant={highlighted ? "primary" : "secondary"}
        className="mt-8 w-full"
      >
        {cta}
      </Button>
    </div>
  );
}
