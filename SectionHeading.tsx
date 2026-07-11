import { buildMetadata } from "@/lib/metadata";

export const metadata = buildMetadata({
  title: "Privacy Policy",
  description: "How ProofMindAI plans to handle data during early access and after launch.",
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <section className="section-y">
      <div className="container-page max-w-3xl">
        <h1 className="font-display text-3xl font-semibold text-ink">Privacy Policy</h1>
        <p className="mt-2 text-sm text-ink/50">Early-access draft. Last updated 2026.</p>

        <div className="mt-8 space-y-6 text-sm leading-relaxed text-ink/70">
          <p>
            ProofMindAI is currently in early access. This page describes our planned approach to
            privacy; it will be finalized ahead of general availability.
          </p>
          <div>
            <h2 className="font-display text-lg font-semibold text-ink">Information we collect</h2>
            <p className="mt-2">
              During early access, we collect the email address you provide when joining the
              waitlist, and any information you submit through our contact form. Interactive demos
              on this site run entirely in your browser and do not send content to our servers.
            </p>
          </div>
          <div>
            <h2 className="font-display text-lg font-semibold text-ink">Planned data handling</h2>
            <p className="mt-2">
              The full platform is being designed around a minimal-data approach, with automatic
              deletion of processed files and GDPR-oriented deletion-request support.
            </p>
          </div>
          <div>
            <h2 className="font-display text-lg font-semibold text-ink">Contact</h2>
            <p className="mt-2">
              Questions about this policy can be sent through our contact page.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
