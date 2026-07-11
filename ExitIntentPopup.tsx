import { SectionHeading } from "@/components/ui/SectionHeading";
import { FaqAccordion } from "@/components/ui/FaqAccordion";
import { FAQS } from "@/lib/constants";

export function FaqSection() {
  return (
    <section className="section-y">
      <div className="container-page">
        <SectionHeading eyebrow="FAQ" title="Frequently asked questions" />
        <div className="mx-auto mt-12 max-w-2xl">
          <FaqAccordion items={FAQS.map((f) => ({ q: f.q, a: f.a }))} />
        </div>
      </div>
    </section>
  );
}
