import { buildMetadata } from "@/lib/metadata";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ContactForm } from "@/components/forms/ContactForm";

export const metadata = buildMetadata({
  title: "Contact",
  description: "Get in touch with the ProofMindAI team.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <section className="section-y">
      <div className="container-page">
        <SectionHeading align="left" eyebrow="Contact" title="Get in touch" />
        <div className="mt-10 max-w-xl">
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
