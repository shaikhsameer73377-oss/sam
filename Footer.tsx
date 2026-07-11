import { SectionHeading } from "@/components/ui/SectionHeading";
import { FeatureCard } from "@/components/ui/FeatureCard";
import { USE_CASES } from "@/lib/constants";

export function UseCases() {
  return (
    <section className="section-y">
      <div className="container-page">
        <SectionHeading eyebrow="Who it's for" title="Built for every kind of reviewer" />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {USE_CASES.map((u) => (
            <FeatureCard key={u.title} title={u.title} description={u.description} />
          ))}
        </div>
      </div>
    </section>
  );
}
