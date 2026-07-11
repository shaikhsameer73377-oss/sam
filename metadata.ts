import { WRITING_FEATURES } from "@/lib/constants";

export function HumanStyleWriting() {
  return (
    <section id="human-style-writer" className="section-y">
      <div className="container-page grid items-center gap-12 lg:grid-cols-2">
        <div>
          <h2 className="font-display text-3xl font-semibold text-ink md:text-4xl">
            Improve Writing Without Losing Your Voice
          </h2>
          <ul className="mt-6 grid grid-cols-2 gap-3">
            {WRITING_FEATURES.map((f) => (
              <li key={f} className="flex items-center gap-2 text-sm text-ink/70">
                <span aria-hidden="true" className="text-brand">✓</span>
                {f}
              </li>
            ))}
          </ul>
          <p className="mt-6 rounded-lg bg-surface-alt p-4 text-sm text-ink/60">
            ProofMindAI helps improve clarity, flow, tone, and readability. Users remain
            responsible for reviewing and verifying the final content.
          </p>
        </div>

        <div className="space-y-4">
          <div className="rounded-xl2 border border-border bg-white p-5 shadow-card">
            <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-ink/40">Before</p>
            <p className="text-sm text-ink/70">
              The utilization of advanced methodologies facilitates the optimization of
              organizational output metrics in a manner that is conducive to sustained growth.
            </p>
          </div>
          <div className="rounded-xl2 border border-brand bg-brand-light p-5 shadow-card">
            <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-brand-dark">After</p>
            <p className="text-sm text-ink">
              Using the right methods helps teams work more efficiently and grow sustainably
              over time.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
