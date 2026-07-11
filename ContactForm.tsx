import { Button } from "@/components/ui/Button";

export function FinalCta() {
  return (
    <section className="section-y bg-ink">
      <div className="container-page text-center">
        <h2 className="font-display text-3xl font-semibold text-white md:text-4xl">
          Verify Content With Greater Confidence
        </h2>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Button href="/pricing" size="lg">Join the Waitlist</Button>
          <Button
            href="/features"
            variant="secondary"
            size="lg"
            className="border-white/20 bg-transparent text-white hover:border-white hover:text-white"
          >
            Explore Features
          </Button>
        </div>
      </div>
    </section>
  );
}
