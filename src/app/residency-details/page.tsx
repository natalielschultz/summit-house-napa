import type { Metadata } from "next";
import Hero from "@/components/sections/Hero";
import SectionHeading from "@/components/ui/SectionHeading";
import FadeIn from "@/components/animation/FadeIn";
import LeaseDetailsForm from "@/components/sections/LeaseDetailsForm";

// Private page, shared by link with confirmed guests only. Not indexed, not
// in the navigation, and not in the sitemap.
export const metadata: Metadata = {
  title: "Residency Details | Summit House Napa",
  description:
    "Share a few details so we can prepare the lease agreement for your residency at Summit House Napa.",
  robots: { index: false, follow: false },
  alternates: { canonical: "/residency-details" },
};

const steps = [
  {
    number: "01",
    title: "Share Your Details",
    description:
      "Tell us who is coming, where home is now, and when you plan to arrive. It takes about five minutes.",
  },
  {
    number: "02",
    title: "We Prepare Your Lease",
    description:
      "We draft your lease agreement around your dates and send it to you to review and sign.",
  },
  {
    number: "03",
    title: "Settle In at the Summit",
    description:
      "With the paperwork complete, we turn to the rest: shaping your Napa life and readying the house for your arrival.",
  },
];

export default function ResidencyDetailsPage() {
  return (
    <>
      <Hero
        image="/images/twilight-aerial-aframe-glowing.jpg"
        title="Your Way to the Summit"
        subtitle="A few details, and your residency on Mount Veeder begins to take shape."
        alt="Aerial view of Summit House glowing at twilight among ancient redwoods on Mount Veeder"
      />

      <section className="bg-white py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-6 md:px-12">
          <FadeIn>
            <SectionHeading
              title="Before You Arrive"
              subtitle="Please share the following so we can prepare the lease agreement for your Napa residency. From there, we confirm your dates, curate your stay, and bring you to the summit."
            />
          </FadeIn>
          <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-8">
            {steps.map((step, i) => (
              <FadeIn key={step.number} delay={i * 0.15}>
                <div className="flex flex-col gap-4">
                  <span className="font-serif text-5xl text-brass/20">
                    {step.number}
                  </span>
                  <h3 className="font-serif font-light uppercase tracking-[2px] text-xl text-ink">
                    {step.title}
                  </h3>
                  <p className="font-sans text-sm text-text-muted leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <LeaseDetailsForm />
    </>
  );
}
