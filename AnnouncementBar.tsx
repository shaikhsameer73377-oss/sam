import { SectionHeading } from "@/components/ui/SectionHeading";
import { TextDetectorDemo } from "@/components/demos/TextDetectorDemo";
import { ImageDetectorDemo } from "@/components/demos/ImageDetectorDemo";

export function DemosSection() {
  return (
    <section className="section-y bg-surface-alt">
      <div className="container-page">
        <SectionHeading
          eyebrow="Try it now"
          title="See how detection works"
          description="These interactive demos run fully in your browser and generate simulated results."
        />
        <div className="mt-12 space-y-10">
          <div id="text-detector">
            <h3 className="mb-4 font-display text-xl font-semibold text-ink">AI Text Detector</h3>
            <TextDetectorDemo />
          </div>
          <div id="image-detector">
            <h3 className="mb-4 font-display text-xl font-semibold text-ink">AI Image Detector</h3>
            <ImageDetectorDemo />
          </div>
        </div>
      </div>
    </section>
  );
}
