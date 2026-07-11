import { buildMetadata } from "@/lib/metadata";
import { Button } from "@/components/ui/Button";

export const metadata = buildMetadata({
  title: "Coming Soon",
  description: "This feature is part of the planned ProofMindAI launch.",
  path: "/coming-soon",
});

export default function ComingSoonPage() {
  return (
    <section className="section-y">
      <div className="container-page flex flex-col items-center text-center">
        <p className="rounded-full bg-brand-light px-4 py-1 text-xs font-semibold uppercase tracking-wide text-brand-dark">
          Coming soon
        </p>
        <h1 className="mt-4 font-display text-3xl font-semibold text-ink md:text-4xl">
          This feature launches with the full platform
        </h1>
        <p className="mt-4 max-w-lg text-ink/70">
          We&apos;re building this as part of ProofMindAI&apos;s full release. Join the waitlist
          to get notified the moment it&apos;s available.
        </p>
        <Button href="/pricing" size="lg" className="mt-8">
          Join the Waitlist
        </Button>
      </div>
    </section>
  );
}
