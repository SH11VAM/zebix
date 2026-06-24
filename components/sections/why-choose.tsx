"use client";

import { Reveal } from "../ui/reveal";
import { CountUp } from "../ui/count-up";
import { Zap, Layers, Users } from "lucide-react";

const stats = [
  { value: 250, suffix: "+", label: "Campaigns Launched" },
  { value: 98, suffix: "%", label: "Client Retention" },
  { value: 10, suffix: "+", label: "Industries Served" },
  { value: 5, suffix: "x", label: "Average ROAS" },
];

const perks = [
  { title: "Data-Driven Strategy", desc: "Every decision is backed by analytics, testing, and real ROI — never guesswork.", icon: Zap },
  { title: "Full-Funnel Growth", desc: "We connect awareness, acquisition, and retention into one compounding engine.", icon: Layers },
  { title: "Dedicated Growth Team", desc: "Senior strategists and specialists obsessed with hitting your business goals.", icon: Users },
];

export function WhyChoose() {
  return (
    <section id="why" className="relative overflow-hidden py-24 md:py-32">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-1/2 h-[400px] w-[700px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-purple/10 blur-[120px]" />
      </div>

      <div className="section-padding">
        <div className="grid items-center gap-14 lg:grid-cols-2">
          <div>
            <Reveal>
              <span className="eyebrow">Why ZediaX</span>
            </Reveal>
            <Reveal delay={1}>
              <h2 className="mt-5 text-3xl font-semibold tracking-tight sm:text-4xl md:text-5xl">
                Marketing that pays for itself
              </h2>
            </Reveal>
            <Reveal delay={2}>
              <p className="mt-4 max-w-lg text-base leading-relaxed text-black/60 dark:text-white/60 md:text-lg">
                We pair creative firepower with rigorous analytics — so every
                campaign drives measurable revenue, not just impressions.
              </p>
            </Reveal>

            <div className="mt-8 space-y-3">
              {perks.map((p, i) => (
                <Reveal key={p.title} delay={i + 3}>
                  <div className="flex items-start gap-4 rounded-2xl glass p-4">
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-brand-gradient text-white">
                      <p.icon className="h-5 w-5" />
                    </span>
                    <div>
                      <h3 className="font-semibold">{p.title}</h3>
                      <p className="text-sm text-black/55 dark:text-white/55">{p.desc}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-5">
            {stats.map((s, i) => (
              <Reveal key={s.label} delay={i}>
                <div className="rounded-3xl glass p-7 text-center">
                  <p className="text-4xl font-semibold tracking-tight text-gradient md:text-5xl">
                    <CountUp to={s.value} suffix={s.suffix} />
                  </p>
                  <p className="mt-2 text-sm text-black/55 dark:text-white/55">{s.label}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
