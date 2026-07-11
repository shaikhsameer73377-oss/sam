import { buildMetadata } from "@/lib/metadata";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";

export const metadata = buildMetadata({
  title: "API",
  description: "Planned API access for integrating ProofMindAI's detection and analysis tools into your own products.",
  path: "/api",
});

const ENDPOINTS = [
  { method: "POST", path: "/v1/text/analyze", description: "Submit text for AI-detection and originality scoring." },
  { method: "POST", path: "/v1/images/analyze", description: "Submit an image for authenticity and deepfake-risk scoring." },
  { method: "POST", path: "/v1/rewrite", description: "Request a human-style rewrite of submitted text." },
  { method: "GET", path: "/v1/reports/:id", description: "Retrieve a previously generated report." },
];

export default function ApiPage() {
  return (
    <section className="section-y">
      <div className="container-page">
        <SectionHeading
          align="left"
          eyebrow="Developers"
          title="Build with ProofMindAI"
          description="API access is planned for Premium and Team tiers after launch. Here's a preview of the planned surface."
        />
        <div className="mt-10 overflow-hidden rounded-xl2 border border-border">
          {ENDPOINTS.map((e, i) => (
            <div
              key={e.path}
              className={`flex items-center gap-4 bg-white p-4 ${i !== 0 ? "border-t border-border" : ""}`}
            >
              <span className="w-16 shrink-0 rounded bg-brand-light px-2 py-1 text-center text-xs font-semibold text-brand-dark">
                {e.method}
              </span>
              <code className="text-sm text-ink">{e.path}</code>
              <span className="ml-auto hidden text-sm text-ink/50 sm:block">{e.description}</span>
            </div>
          ))}
        </div>
        <div className="mt-10">
          <Button href="/coming-soon">Request API Access</Button>
        </div>
      </div>
    </section>
  );
}
