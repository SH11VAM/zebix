import type { Metadata } from "next";
import { PageHero } from "@/components/ui/page-hero";
import { ContactForm } from "@/components/contact-form";
import { SectionHeading } from "@/components/ui/section-heading";
import { Faq } from "@/components/ui/faq";
import { Reveal } from "@/components/ui/reveal";
import { Mail, Phone, MapPin, Clock } from "lucide-react";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with ZediaX for a free growth audit. Tell us your goals and we'll build a data-driven plan to grow your brand online.",
};

const info = [
  { label: "Email", value: "hello@zediax.com", icon: Mail },
  { label: "Phone", value: "+1 (555) 012-3456", icon: Phone },
  { label: "Office", value: "Remote-first · Worldwide", icon: MapPin },
  { label: "Hours", value: "Mon–Fri, 9am–6pm", icon: Clock },
];

const faqs = [
  {
    q: "What happens after I submit the form?",
    a: "A growth strategist reviews your goals and reaches out within one business day to schedule your free audit — no pressure, no obligation.",
  },
  {
    q: "Is the growth audit really free?",
    a: "Yes. We'll analyze your current presence and share concrete opportunities. If we're a good fit to execute, we'll talk next steps. If not, the insights are yours to keep.",
  },
  {
    q: "Do you work with businesses outside my country?",
    a: "We're remote-first and work with brands worldwide across time zones. Communication and reporting are built to keep you in the loop wherever you are.",
  },
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact us"
        title="Let's build your growth plan"
        description="Tell us where you want to go. We'll show you how to get there with a free, no-obligation growth audit."
      />

      <section className="section-padding pb-8">
        <div className="grid gap-8 lg:grid-cols-[1.4fr_1fr]">
          <ContactForm />

          <div className="space-y-4">
            {info.map((item, i) => (
              <Reveal key={item.label} delay={i}>
                <div className="flex items-center gap-4 rounded-3xl glass p-5">
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-brand-gradient text-white">
                    <item.icon className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-xs text-black/50 dark:text-white/50">{item.label}</p>
                    <p className="font-semibold">{item.value}</p>
                  </div>
                </div>
              </Reveal>
            ))}

            <Reveal delay={4}>
              <div className="relative h-48 overflow-hidden rounded-3xl glass">
                <div className="absolute inset-0 bg-gradient-to-br from-brand-blue/20 via-brand-purple/15 to-brand-cyan/20" />
                <div className="absolute inset-0 [background-image:linear-gradient(rgba(124,58,237,0.15)_1px,transparent_1px),linear-gradient(90deg,rgba(124,58,237,0.15)_1px,transparent_1px)] [background-size:28px_28px]" />
                <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-center">
                  <span className="grid h-12 w-12 place-items-center rounded-full bg-brand-gradient text-white shadow-xl mx-auto">
                    <MapPin className="h-5 w-5" />
                  </span>
                  <p className="mt-3 text-sm font-medium">Serving clients worldwide</p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section-padding py-16 md:py-24">
        <SectionHeading eyebrow="Before you ask" title="Common questions" />
        <Faq items={faqs} />
      </section>
    </>
  );
}
