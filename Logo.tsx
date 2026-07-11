import { SectionHeading } from "@/components/ui/SectionHeading";

const PRIVACY_POINTS = [
  "HTTPS-ready deployment",
  "Minimal-data approach",
  "Planned automatic file deletion",
  "GDPR-oriented controls",
  "Deletion-request support",
  "Privacy-first processing",
];

export function PrivacySection() {
  return (
    <section className="section-y bg-surface-alt">
      <div className="container-page">
        <SectionHeading eyebrow="Privacy & Security" title="Designed with privacy in mind" />
        <div className="mx-auto mt-10 grid max-w-3xl grid-cols-2 gap-4 sm:grid-cols-3">
          {PRIVACY_POINTS.map((p) => (
            <div key={p} className="rounded-lg border border-border bg-white p-4 text-center text-sm text-ink/70">
              {p}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
