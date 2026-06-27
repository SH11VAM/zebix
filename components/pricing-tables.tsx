"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Check, Sparkles } from "lucide-react";

type Plan = {
  name: string;
  tagline: string;
  monthly: number;
  features: string[];
  highlight?: boolean;
};

const plans: Plan[] = [
  {
    name: "Starter",
    tagline: "For small businesses getting found online.",
    monthly: 1499,
    features: [
      "1–2 marketing channels",
      "SEO foundations",
      "Up to 8 content pieces / mo",
      "Monthly reporting dashboard",
      "Email support",
    ],
  },
  {
    name: "Growth",
    tagline: "For brands ready to scale acquisition.",
    monthly: 3499,
    highlight: true,
    features: [
      "Up to 4 marketing channels",
      "SEO + paid advertising",
      "Conversion rate optimization",
      "Bi-weekly strategy calls",
      "Custom dashboards & attribution",
      "Priority support",
    ],
  },
  {
    name: "Enterprise",
    tagline: "For ambitious teams scaling across markets.",
    monthly: 7499,
    features: [
      "Unlimited channels",
      "Dedicated growth team",
      "Advanced CRO & analytics",
      "Weekly strategy & reporting",
      "Creative & video production",
      "Slack + dedicated manager",
    ],
  },
];

export function PricingTables() {
  const [annual, setAnnual] = useState(false);

  return (
    <div className="section-padding">
      {/* Billing toggle */}
      <div className="flex items-center justify-center gap-4">
        <span className={`text-sm ${!annual ? "font-semibold" : "text-black/50 dark:text-white/50"}`}>
          Monthly
        </span>
        <button
          onClick={() => setAnnual((a) => !a)}
          className="relative h-8 w-14 rounded-full bg-brand-gradient p-1"
          aria-label="Toggle annual billing"
        >
          <motion.span
            layout
            transition={{ type: "spring", stiffness: 500, damping: 35 }}
            className={`block h-6 w-6 rounded-full bg-white shadow ${annual ? "ml-6" : "ml-0"}`}
          />
        </button>
        <span className={`text-sm ${annual ? "font-semibold" : "text-black/50 dark:text-white/50"}`}>
          Annual <span className="text-brand-purple dark:text-cyan-300">(save 20%)</span>
        </span>
      </div>

      <div className="mt-12 grid gap-6 lg:grid-cols-3">
        {plans.map((plan, i) => {
          const price = annual ? Math.round(plan.monthly * 0.8) : plan.monthly;
          return (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className={`relative flex flex-col rounded-3xl p-8 ${
                plan.highlight
                  ? "bg-brand-gradient text-white shadow-2xl shadow-brand-purple/30 lg:-mt-4 lg:mb-4"
                  : "glass"
              }`}
            >
              {plan.highlight && (
                <span className="absolute right-6 top-6 inline-flex items-center gap-1 rounded-full bg-white/20 px-3 py-1 text-xs font-semibold backdrop-blur-md">
                  <Sparkles className="h-3.5 w-3.5" /> Most popular
                </span>
              )}
              <h3 className="text-lg font-semibold">{plan.name}</h3>
              <p className={`mt-1 text-sm ${plan.highlight ? "text-white/80" : "text-black/55 dark:text-white/55"}`}>
                {plan.tagline}
              </p>
              <div className="mt-6 flex items-end gap-1">
                <span className="text-4xl font-semibold tracking-tight">
                  ${price.toLocaleString()}
                </span>
                <span className={`mb-1 text-sm ${plan.highlight ? "text-white/70" : "text-black/50 dark:text-white/50"}`}>
                  /mo
                </span>
              </div>

              <ul className="mt-6 space-y-3">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-center gap-2.5 text-sm">
                    <span
                      className={`grid h-5 w-5 shrink-0 place-items-center rounded-full ${
                        plan.highlight ? "bg-white/20" : "bg-brand-gradient/10 text-brand-purple dark:text-cyan-300"
                      }`}
                    >
                      <Check className="h-3 w-3" />
                    </span>
                    {f}
                  </li>
                ))}
              </ul>

              <Link
                href="/contact"
                className={`mt-8 inline-flex items-center justify-center rounded-2xl px-6 py-3.5 text-sm font-semibold transition-transform hover:scale-[1.03] ${
                  plan.highlight
                    ? "bg-white text-ink-950 shadow-xl"
                    : "bg-brand-gradient text-white shadow-lg shadow-brand-purple/20"
                }`}
              >
                Get started
              </Link>
            </motion.div>
          );
        })}
      </div>

      {/* Custom quote */}
      <div className="mt-8 rounded-3xl glass p-8 text-center">
        <h3 className="text-xl font-semibold">Need something custom?</h3>
        <p className="mx-auto mt-2 max-w-lg text-sm text-black/55 dark:text-white/55">
          Every brand is different. Tell us your goals and we&apos;ll build a tailored
          plan and quote around exactly what you need.
        </p>
        <Link
          href="/contact"
          className="mt-5 inline-flex rounded-2xl glass px-6 py-3.5 text-sm font-semibold transition-colors hover:bg-black/[0.04] dark:hover:bg-white/[0.06]"
        >
          Request a custom quote
        </Link>
      </div>
    </div>
  );
}
