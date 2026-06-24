"use client";

import { motion } from "framer-motion";
import {
  Search,
  Lightbulb,
  Palette,
  Rocket,
  FlaskConical,
  TrendingUp,
  BarChart3,
} from "lucide-react";
import { SectionHeading } from "../ui/section-heading";

const steps = [
  { title: "Audit", desc: "We analyze your brand, funnel, and competitors.", icon: Search },
  { title: "Strategy", desc: "A channel mix and roadmap built around your goals.", icon: Lightbulb },
  { title: "Creative", desc: "Ads, content, and landing pages designed to convert.", icon: Palette },
  { title: "Launch", desc: "Campaigns go live with precise targeting and tracking.", icon: Rocket },
  { title: "Optimize", desc: "Continuous A/B testing to improve every metric.", icon: FlaskConical },
  { title: "Scale", desc: "Double down on winners to grow profitably.", icon: TrendingUp },
  { title: "Report", desc: "Transparent dashboards tied to real ROI.", icon: BarChart3 },
];

export function Process() {
  return (
    <section id="process" className="section-padding py-24 md:py-32">
      <SectionHeading
        eyebrow="How we work"
        title="A growth engine, not a one-off"
        description="A transparent, data-driven process that compounds results month over month."
      />

      <div className="relative mt-16">
        <div className="absolute left-0 right-0 top-7 hidden h-px bg-gradient-to-r from-transparent via-brand-purple/40 to-transparent lg:block" />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-7 lg:gap-3">
          {steps.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.45, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="relative text-center"
            >
              <div className="relative z-10 mx-auto grid h-14 w-14 place-items-center rounded-2xl glass-strong shadow-lg">
                <s.icon className="h-5 w-5 text-brand-purple dark:text-cyan-300" />
                <span className="absolute -right-1 -top-1 grid h-5 w-5 place-items-center rounded-full bg-brand-gradient text-[10px] font-bold text-white">
                  {i + 1}
                </span>
              </div>
              <h3 className="mt-4 text-sm font-semibold">{s.title}</h3>
              <p className="mt-1 text-xs leading-relaxed text-black/50 dark:text-white/50">
                {s.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
