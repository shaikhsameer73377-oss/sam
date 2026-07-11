"use client";

import { useState } from "react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PricingCard } from "@/components/ui/PricingCard";
import { PRICING_PLANS } from "@/lib/constants";
import { cn } from "@/lib/utils";

export function PricingSection() {
  const [yearly, setYearly] = useState(false);

  return (
    <section className="section-y">
      <div className="container-page">
        <SectionHeading eyebrow="Pricing" title="Simple, transparent pricing" />
        <p className="mt-4 text-center text-xs font-medium uppercase tracking-wide text-ink/40">
          Planned launch pricing
        </p>

        <div className="mt-8 flex items-center justify-center gap-4">
          <span className={cn("text-sm", !yearly ? "font-semibold text-ink" : "text-ink/50")}>Monthly</span>
          <button
            role="switch"
            aria-checked={yearly}
            aria-label="Toggle yearly pricing"
            onClick={() => setYearly((y) => !y)}
            className="focus-ring relative h-7 w-12 rounded-full bg-surface-alt transition-colors data-[on=true]:bg-brand"
            data-on={yearly}
          >
            <span
              className={cn(
                "absolute top-1 h-5 w-5 rounded-full bg-white shadow transition-transform",
                yearly ? "translate-x-6" : "translate-x-1"
              )}
            />
          </button>
          <span className={cn("text-sm", yearly ? "font-semibold text-ink" : "text-ink/50")}>Yearly</span>
        </div>

        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {PRICING_PLANS.map((plan) => (
            <PricingCard
              key={plan.id}
              id={plan.id}
              name={plan.name}
              price={
                plan.monthly === 0
                  ? "€0"
                  : `€${yearly ? Math.round(plan.yearly / 12) : plan.monthly}`
              }
              period={yearly ? "mo, billed yearly" : "month"}
              cta={plan.cta}
              features={plan.features}
              highlighted={plan.highlighted}
            />
          ))}
        </div>
        {yearly && (
          <p className="mt-6 text-center text-sm text-ink/50">
            Billed annually: Premium €144/year · Team €470/year
          </p>
        )}
      </div>
    </section>
  );
}
