import { buildMetadata } from "@/lib/metadata";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FinalCta } from "@/components/sections/FinalCta";

export const metadata = buildMetadata({
  title: "About",
  description: "Learn about ProofMindAI's mission to make content verification clear and accessible.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <section className="section-y">
        <div className="container-page">
          <SectionHeading
            align="left"
            eyebrow="About"
            title="Building trust into every piece of content"
            description="ProofMindAI is being built for a simple reason: as AI-generated content becomes more common, people need a fast, clear way to check what they're reading, publishing, or grading."
          />
          <div className="mt-12 grid gap-8 md:grid-cols-2">
            <div className="rounded-xl2 border border-border bg-white p-6 shadow-card">
              <h3 className="font-display text-lg font-semibold text-ink">Our approach</h3>
              <p className="mt-2 text-sm text-ink/70">
                Rather than relying on a single signal, ProofMindAI is designed to weigh multiple
                indicators, phrasing, structure, and visual consistency, into a single, readable
                report.
              </p>
            </div>
            <div className="rounded-xl2 border border-border bg-white p-6 shadow-card">
              <h3 className="font-display text-lg font-semibold text-ink">Where we are today</h3>
              <p className="mt-2 text-sm text-ink/70">
                ProofMindAI is currently in early access. The site you&apos;re viewing showcases
                the planned product experience ahead of the full platform launch.
              </p>
            </div>
          </div>
        </div>
      </section>
      <FinalCta />
    </>
  );
}
