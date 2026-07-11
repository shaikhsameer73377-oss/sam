import { buildMetadata } from "@/lib/metadata";
import { SectionHeading } from "@/components/ui/SectionHeading";

export const metadata = buildMetadata({
  title: "Blog",
  description: "Insights on AI content detection, authenticity, and responsible AI writing tools.",
  path: "/blog",
});

const POSTS = [
  {
    title: "How AI content detection actually works",
    excerpt: "A look at the signals detection tools analyze, and why no single indicator tells the full story.",
  },
  {
    title: "Academic integrity in the age of generative AI",
    excerpt: "What universities and instructors should consider when evaluating written submissions.",
  },
  {
    title: "Improving writing without losing your voice",
    excerpt: "How tone, clarity, and rewriting tools can support better writing rather than replace it.",
  },
];

export default function BlogPage() {
  return (
    <section className="section-y">
      <div className="container-page">
        <SectionHeading eyebrow="Blog" title="Insights on content verification" />
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {POSTS.map((post) => (
            <article key={post.title} className="rounded-xl2 border border-border bg-white p-6 shadow-card">
              <h2 className="font-display text-lg font-semibold text-ink">{post.title}</h2>
              <p className="mt-2 text-sm text-ink/70">{post.excerpt}</p>
              <p className="mt-4 text-xs font-medium uppercase tracking-wide text-ink/40">Coming soon</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
