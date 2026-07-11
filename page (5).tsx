import { Hero } from "@/components/sections/Hero";
import { TrustStrip } from "@/components/sections/TrustStrip";
import { DemosSection } from "@/components/sections/DemosSection";
import { FeatureGridSection } from "@/components/sections/FeatureGridSection";
import { StatsSection } from "@/components/sections/StatsSection";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { HumanStyleWriting } from "@/components/sections/HumanStyleWriting";
import { WhyChoose } from "@/components/sections/WhyChoose";
import { UseCases } from "@/components/sections/UseCases";
import { PricingSection } from "@/components/sections/PricingSection";
import { RevenueCalculator } from "@/components/sections/RevenueCalculator";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { PrivacySection } from "@/components/sections/PrivacySection";
import { FaqSection } from "@/components/sections/FaqSection";
import { FinalCta } from "@/components/sections/FinalCta";
import { FAQS } from "@/lib/constants";

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <Hero />
      <TrustStrip />
      <DemosSection />
      <FeatureGridSection />
      <StatsSection />
      <HowItWorks />
      <HumanStyleWriting />
      <WhyChoose />
      <UseCases />
      <PricingSection />
      <RevenueCalculator />
      <TestimonialsSection />
      <PrivacySection />
      <FaqSection />
      <FinalCta />
    </>
  );
}
