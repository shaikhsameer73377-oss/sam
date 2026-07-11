import { buildMetadata } from "@/lib/metadata";
import { PricingSection } from "@/components/sections/PricingSection";
import { RevenueCalculator } from "@/components/sections/RevenueCalculator";
import { FaqSection } from "@/components/sections/FaqSection";
import { FinalCta } from "@/components/sections/FinalCta";

export const metadata = buildMetadata({
  title: "Pricing",
  description:
    "See planned launch pricing for ProofMindAI's Free, Premium, and Team plans, and estimate example subscription revenue.",
  path: "/pricing",
});

export default function PricingPage() {
  return (
    <>
      <PricingSection />
      <RevenueCalculator />
      <FaqSection />
      <FinalCta />
    </>
  );
}
