import { buildMetadata } from "@/lib/metadata";

export const metadata = buildMetadata({
  title: "Terms",
  description: "Terms of use for the ProofMindAI early-access website.",
  path: "/terms",
});

export default function TermsPage() {
  return (
    <section className="section-y">
      <div className="container-page max-w-3xl">
        <h1 className="font-display text-3xl font-semibold text-ink">Terms of Use</h1>
        <p className="mt-2 text-sm text-ink/50">Early-access draft. Last updated 2026.</p>

        <div className="mt-8 space-y-6 text-sm leading-relaxed text-ink/70">
          <p>
            This website showcases the planned ProofMindAI platform ahead of general availability.
            Interactive demos generate simulated results for illustration only and do not reflect
            a live detection engine.
          </p>
          <div>
            <h2 className="font-display text-lg font-semibold text-ink">No guarantee of accuracy</h2>
            <p className="mt-2">
              Detection results, once the full platform launches, will not be guaranteed to be
              100% accurate and should support, not replace, human judgment.
            </p>
          </div>
          <div>
            <h2 className="font-display text-lg font-semibold text-ink">Acceptable use</h2>
            <p className="mt-2">
              This site and the planned platform are not intended to help users evade academic
              integrity policies or misrepresent the origin of content.
            </p>
          </div>
          <div>
            <h2 className="font-display text-lg font-semibold text-ink">Changes</h2>
            <p className="mt-2">
              These terms will be updated as the platform moves from early access to general
              availability.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
