"use client";

import { motion } from "framer-motion";
import {
  Search,
  MousePointerClick,
  Share2,
  PenLine,
  Mail,
  Palette,
  LayoutTemplate,
  Gauge,
  BarChart3,
  ArrowUpRight,
} from "lucide-react";
import { SectionHeading } from "../ui/section-heading";

const services = [
  { title: "Search Engine Optimization", desc: "Rank higher and win compounding organic traffic with technical, on-page, and content SEO.", icon: Search },
  { title: "Paid Advertising (PPC)", desc: "High-ROAS Google, Meta, and LinkedIn ad campaigns engineered to scale profitably.", icon: MousePointerClick },
  { title: "Social Media Marketing", desc: "Build community and demand with strategy, content, and always-on engagement.", icon: Share2 },
  { title: "Content Marketing", desc: "SEO blogs, thought leadership, and video that attract and convert your audience.", icon: PenLine },
  { title: "Email & Automation", desc: "Lifecycle flows and newsletters that nurture leads into loyal, repeat customers.", icon: Mail },
  { title: "Branding & Creative", desc: "Distinct brand identity, visuals, and ad creative that stop the scroll.", icon: Palette },
  { title: "Web Design & Landing Pages", desc: "Fast, conversion-optimized sites and landers that turn clicks into revenue.", icon: LayoutTemplate },
  { title: "Conversion Rate Optimization", desc: "A/B testing and funnel tuning that squeezes more growth from existing traffic.", icon: Gauge },
  { title: "Analytics & Reporting", desc: "Transparent dashboards and attribution so you always know what's driving ROI.", icon: BarChart3 },
];

export function Services() {
  return (
    <section id="services" className="section-padding py-24 md:py-32">
      <SectionHeading
        eyebrow="What we do"
        title="Full-funnel growth marketing"
        description="Every channel you need to attract, convert, and retain customers — managed by one accountable growth team."
      />

      <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((s, i) => (
          <motion.a
            href="/services"
            key={s.title}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: (i % 3) * 0.08, ease: [0.22, 1, 0.36, 1] }}
            whileHover={{ y: -6 }}
            className="group relative overflow-hidden rounded-3xl glass p-6 transition-shadow hover:shadow-2xl hover:shadow-brand-purple/10"
          >
            <div className="absolute inset-0 -z-10 bg-brand-gradient opacity-0 transition-opacity duration-300 group-hover:opacity-[0.06]" />
            <span className="grid h-12 w-12 place-items-center rounded-2xl bg-brand-gradient text-white shadow-lg shadow-brand-purple/20">
              <s.icon className="h-5 w-5" />
            </span>
            <h3 className="mt-5 flex items-center gap-1.5 text-lg font-semibold">
              {s.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-black/55 dark:text-white/55">
              {s.desc}
            </p>
            <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-brand-purple opacity-0 transition-all group-hover:opacity-100 dark:text-cyan-300">
              Learn more <ArrowUpRight className="h-4 w-4" />
            </span>
          </motion.a>
        ))}
      </div>
    </section>
  );
}
