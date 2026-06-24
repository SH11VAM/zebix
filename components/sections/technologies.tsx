"use client";

import { motion } from "framer-motion";
import { SectionHeading } from "../ui/section-heading";

const groups = [
  { title: "SEO", items: ["Ahrefs", "SEMrush", "Search Console"] },
  { title: "Paid Ads", items: ["Google Ads", "Meta Ads", "LinkedIn Ads", "TikTok Ads"] },
  { title: "Analytics", items: ["GA4", "Looker Studio", "Hotjar"] },
  { title: "Automation", items: ["HubSpot", "Mailchimp", "Klaviyo"] },
  { title: "Social", items: ["Meta Business", "Buffer", "Hootsuite"] },
  { title: "Web & CMS", items: ["WordPress", "Webflow", "Shopify"] },
];

export function Technologies() {
  return (
    <section className="section-padding py-24 md:py-32">
      <SectionHeading
        eyebrow="Our toolkit"
        title="Best-in-class platforms, mastered"
        description="We're certified across the tools that power modern marketing — and we go deep on every one."
      />

      <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {groups.map((g, i) => (
          <motion.div
            key={g.title}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: (i % 3) * 0.08 }}
            className="rounded-3xl glass p-6"
          >
            <h3 className="text-xs font-semibold uppercase tracking-widest text-brand-purple dark:text-cyan-300">
              {g.title}
            </h3>
            <div className="mt-4 flex flex-wrap gap-2">
              {g.items.map((item) => (
                <span
                  key={item}
                  className="rounded-xl border border-black/[0.06] bg-black/[0.02] px-3.5 py-2 text-sm font-medium transition-colors hover:border-brand-purple/40 hover:text-brand-purple dark:border-white/[0.08] dark:bg-white/[0.03] dark:hover:text-cyan-300"
                >
                  {item}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
