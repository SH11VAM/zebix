"use client";

import { motion, type Variants } from "framer-motion";
import { ArrowUpRight, TrendingUp } from "lucide-react";
import { SectionHeading } from "../ui/section-heading";

const container: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};

const card: Variants = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
  },
};

const products = [
  {
    name: "Northwind",
    industry: "Retail",
    channels: ["SEO", "Meta Ads", "Email"],
    problem: "Stagnant online sales and rising ad costs.",
    solution: "Full-funnel SEO + paid social with lifecycle email flows.",
    result: "+148% online revenue",
    gradient: "from-brand-blue to-brand-cyan",
  },
  {
    name: "FinPilot",
    industry: "Finance",
    channels: ["Google Ads", "CRO", "Landing Pages"],
    problem: "High cost per acquisition on paid search.",
    solution: "Account restructure, CRO, and high-intent keyword targeting.",
    result: "-41% cost per lead",
    gradient: "from-brand-purple to-brand-blue",
  },
  {
    name: "LearnLoop",
    industry: "Education",
    channels: ["Content", "SEO", "YouTube"],
    problem: "Low organic visibility and discovery.",
    solution: "Content engine + topical SEO clusters and video strategy.",
    result: "+212% organic traffic",
    gradient: "from-brand-cyan to-brand-purple",
  },
  {
    name: "ShopVerse",
    industry: "E-commerce",
    channels: ["Meta Ads", "Email", "CRO"],
    problem: "Unprofitable scaling and low repeat purchases.",
    solution: "Creative testing, audience scaling, and retention automation.",
    result: "5.8x return on ad spend",
    gradient: "from-brand-blue to-brand-purple",
  },
];

export function FeaturedProducts() {
  return (
    <section id="products" className="py-24 md:py-32">
      <div className="section-padding">
        <SectionHeading
          eyebrow="Client results"
          title="Growth stories, not vanity metrics"
          description="We measure success in revenue, leads, and ROI. Here's how we've moved the needle for brands like yours."
        />
      </div>

      <motion.div
        variants={container}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-60px" }}
        className="mt-14 flex snap-x snap-mandatory gap-6 overflow-x-auto px-6 pb-6 [scrollbar-width:none] md:px-10 lg:mx-auto lg:grid lg:max-w-7xl lg:grid-cols-4 lg:overflow-visible lg:px-16 [&::-webkit-scrollbar]:hidden">
          {products.map((p) => (
            <motion.article
              key={p.name}
              variants={card}
              className="group relative w-[80vw] max-w-[340px] shrink-0 snap-start overflow-hidden rounded-3xl glass p-1.5 sm:w-[340px] lg:w-auto lg:max-w-none"
            >
              <div className={`relative h-44 overflow-hidden rounded-[20px] bg-gradient-to-br ${p.gradient}`}>
                <div className="absolute inset-0 opacity-30 [background-image:radial-gradient(circle_at_30%_20%,white,transparent_40%)]" />
                <div className="absolute bottom-3 left-4 rounded-full bg-white/20 px-3 py-1 text-xs font-medium text-white backdrop-blur-md">
                  {p.industry}
                </div>
                <div className="absolute right-4 top-4 grid h-10 w-10 place-items-center rounded-xl bg-white/20 text-lg font-bold text-white backdrop-blur-md">
                  {p.name[0]}
                </div>
              </div>

              <div className="p-5">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold">{p.name}</h3>
                  <ArrowUpRight className="h-5 w-5 text-black/30 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-brand-purple dark:text-white/30 dark:group-hover:text-cyan-300" />
                </div>

                <p className="mt-3 text-sm text-black/55 dark:text-white/55">
                  <span className="font-medium text-black/70 dark:text-white/70">Challenge: </span>
                  {p.problem}
                </p>
                <p className="mt-2 text-sm text-black/55 dark:text-white/55">
                  <span className="font-medium text-black/70 dark:text-white/70">Strategy: </span>
                  {p.solution}
                </p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {p.channels.map((t) => (
                    <span key={t} className="rounded-full bg-black/[0.04] px-2.5 py-1 text-xs font-medium text-black/60 dark:bg-white/[0.06] dark:text-white/60">
                      {t}
                    </span>
                  ))}
                </div>

                <div className="mt-4 flex items-center gap-1.5 text-sm font-semibold text-emerald-500">
                  <TrendingUp className="h-4 w-4" /> {p.result}
                </div>
              </div>
            </motion.article>
          ))}
      </motion.div>
    </section>
  );
}
