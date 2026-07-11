import { buildMetadata } from "@/lib/metadata";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FeatureGridSection } from "@/components/sections/FeatureGridSection";
import { DemosSection } from "@/components/sections/DemosSection";
import { HumanStyleWriting } from "@/components/sections/HumanStyleWriting";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { FinalCta } from "@/components/sections/FinalCta";

export const metadata = buildMetadata({
  title: "Features",
  description:
    "Explore ProofMindAI's AI text detection, image detection, human-style rewriting, and document analysis features.",
  path: "/features",
});

export default function FeaturesPage() {
  return (
    <>
      <section className="section-y">
        <div className="container-page">
          <SectionHeading
            align="left"
            eyebrow="Features"
            title="One platform, every verification tool"
            description="Text detection, image analysis, and human-style rewriting, built into a single workspace."
          />
        </div>
      </section>
      <FeatureGridSection />
      <HowItWorks />
      <DemosSection />
      <HumanStyleWriting />
      <FinalCta />
    </>
  );
}
