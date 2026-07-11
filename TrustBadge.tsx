import { buildMetadata } from "@/lib/metadata";

export const metadata = buildMetadata({
  title: "Cookie Policy",
  description: "How ProofMindAI uses cookies and similar local storage on this website.",
  path: "/cookies",
});

export default function CookiesPage() {
  return (
    <section className="section-y">
      <div className="container-page max-w-3xl">
        <h1 className="font-display text-3xl font-semibold text-ink">Cookie Policy</h1>
        <p className="mt-2 text-sm text-ink/50">Early-access draft. Last updated 2026.</p>

        <div className="mt-8 space-y-6 text-sm leading-relaxed text-ink/70">
          <p>
            This site uses local browser storage to remember your cookie preference and whether
            you&apos;ve dismissed certain prompts. No cookies are used for third-party advertising.
          </p>
          <div>
            <h2 className="font-display text-lg font-semibold text-ink">What we store locally</h2>
            <ul className="mt-2 list-disc space-y-1 pl-5">
              <li>Your cookie consent choice</li>
              <li>Whether you&apos;ve dismissed the exit-intent prompt</li>
              <li>Waitlist demo submissions, stored only in your browser</li>
            </ul>
          </div>
          <div>
            <h2 className="font-display text-lg font-semibold text-ink">Managing preferences</h2>
            <p className="mt-2">
              Clearing your browser&apos;s local storage will reset these preferences and this
              site&apos;s remembered choices.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
