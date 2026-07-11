import { SectionHeading } from "@/components/ui/SectionHeading";
import { FeatureCard } from "@/components/ui/FeatureCard";
import { FEATURE_GRID } from "@/lib/constants";

export function FeatureGridSection() {
  return (
    <section className="section-y">
      <div className="container-page">
        <SectionHeading
          eyebrow="Platform"
          title="Everything you need to verify content"
          description="One workspace for text, images, and documents."
        />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURE_GRID.map((f) => (
            <FeatureCard key={f.title} title={f.title} description={f.description} />
          ))}
        </div>
      </div>
    </section>
  );
}
