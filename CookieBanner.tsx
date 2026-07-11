import { SectionHeading } from "@/components/ui/SectionHeading";
import { HOW_IT_WORKS } from "@/lib/constants";

export function HowItWorks() {
  return (
    <section className="section-y bg-surface-alt">
      <div className="container-page">
        <SectionHeading eyebrow="Process" title="How it works" />
        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {HOW_IT_WORKS.map((step, i) => (
            <div key={step.title} className="rounded-xl2 border border-border bg-white p-6">
              <span className="font-display text-sm font-semibold text-brand">Step {i + 1}</span>
              <h3 className="mt-2 font-display text-lg font-semibold text-ink">{step.title}</h3>
              <p className="mt-2 text-sm text-ink/70">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
