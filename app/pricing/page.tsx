import type { Metadata } from "next";
import { PageHero } from "@/components/ui/page-hero";
import { CtaBand } from "@/components/ui/cta-band";
import { SectionHeading } from "@/components/ui/section-heading";
import { PricingTables } from "@/components/pricing-tables";
import { Faq } from "@/components/ui/faq";

export const metadata: Metadata = {
  title: "Pricing",
  description:
    "Simple, transparent pricing for ZediaX digital marketing services. Starter, Growth, and Enterprise plans plus custom quotes.",
};

const faqs = [
  {
    q: "Are there any long-term contracts?",
    a: "Our plans are month-to-month after an initial 90-day ramp period. We earn your business with results, not lock-in clauses.",
  },
  {
    q: "What's included in the management fee?",
    a: "Strategy, execution, creative, optimization, and reporting are all included. Ad spend (the budget you put into platforms like Google or Meta) is billed separately and paid directly to the platforms.",
  },
  {
    q: "How quickly will I see results?",
    a: "Paid channels can drive results within weeks, while SEO and content compound over 3–6 months. We set clear milestones so you always know what to expect.",
  },
  {
    q: "Can I change plans later?",
    a: "Absolutely. You can upgrade, downgrade, or add channels as your needs evolve — just talk to your account manager.",
  },
  {
    q: "Do you work with my industry?",
    a: "We've driven growth across 10+ industries including retail, finance, education, SaaS, and healthcare. If we're not the right fit, we'll tell you honestly.",
  },
];

export default function PricingPage() {
  return (
    <>
      <PageHero
        eyebrow="Pricing"
        title="Simple, transparent pricing"
        description="Plans that scale with your ambition. No hidden fees, no surprises — just measurable growth tied to clear deliverables."
      />

      <PricingTables />

      <section className="section-padding py-16 md:py-24">
        <SectionHeading eyebrow="Questions" title="Pricing FAQ" />
        <Faq items={faqs} />
      </section>

      <CtaBand
        title="Still weighing your options?"
        description="Book a free growth audit and we'll recommend the plan that delivers the best ROI for your goals."
      />
    </>
  );
}
