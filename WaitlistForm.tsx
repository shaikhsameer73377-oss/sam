import { SectionHeading } from "@/components/ui/SectionHeading";
import { FeatureCard } from "@/components/ui/FeatureCard";
import { WHY_CHOOSE } from "@/lib/constants";

export function WhyChoose() {
  return (
    <section className="section-y bg-surface-alt">
      <div className="container-page">
        <SectionHeading eyebrow="Why ProofMindAI" title="Built for trust, from day one" />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {WHY_CHOOSE.map((c) => (
            <FeatureCard key={c.title} title={c.title} description={c.description} />
          ))}
        </div>
        <p className="mt-8 text-center text-xs text-ink/40">SOC 2-ready architecture planned</p>
      </div>
    </section>
  );
}
