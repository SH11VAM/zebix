"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Play, Sparkles, TrendingUp, Target } from "lucide-react";

const float = (delay: number) => ({
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] as const },
});

const bars = [42, 58, 50, 72, 66, 88, 80, 96];

export function Hero() {
  return (
    <section className="relative overflow-hidden pt-36 pb-20 md:pt-44 md:pb-28">
      {/* Gradient mesh background */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-0 h-[600px] w-[900px] -translate-x-1/2 rounded-full bg-brand-blue/20 blur-[120px] dark:bg-brand-blue/25" />
        <div className="absolute right-0 top-40 h-[400px] w-[400px] rounded-full bg-brand-purple/20 blur-[120px]" />
        <div className="absolute left-0 top-60 h-[360px] w-[360px] rounded-full bg-brand-cyan/20 blur-[120px]" />
      </div>

      <div className="section-padding grid items-center gap-14 lg:grid-cols-[1.05fr_0.95fr]">
        <div>
          <motion.div {...float(0)}>
            <span className="eyebrow">
              <Sparkles className="h-3.5 w-3.5" /> Growth-Driven Digital Marketing
            </span>
          </motion.div>

          <motion.h1
            {...float(0.1)}
            className="mt-6 text-4xl font-semibold leading-[1.05] tracking-tight sm:text-5xl md:text-6xl lg:text-[68px]"
          >
            Digitalize Your Brand and{" "}
            <span className="text-gradient animate-gradient-pan">Accelerate Real Growth</span>
          </motion.h1>

          <motion.p
            {...float(0.2)}
            className="mt-6 max-w-xl text-base leading-relaxed text-black/60 dark:text-white/60 md:text-lg"
          >
            ZediaX is a full-service digital marketing agency helping brands grow
            online with SEO, paid advertising, social media, content, and
            data-driven campaigns that deliver measurable ROI.
          </motion.p>

          <motion.div {...float(0.3)} className="mt-8 flex flex-wrap items-center gap-3">
            <Link
              href="#contact"
              className="group inline-flex items-center gap-2 rounded-2xl bg-brand-gradient px-6 py-3.5 text-sm font-semibold text-white shadow-xl shadow-brand-purple/25 transition-transform hover:scale-[1.03]"
            >
              Get a Free Growth Audit
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              href="#products"
              className="inline-flex items-center gap-2 rounded-2xl glass px-6 py-3.5 text-sm font-semibold transition-colors hover:bg-black/[0.04] dark:hover:bg-white/[0.06]"
            >
              <Play className="h-4 w-4" /> See Our Results
            </Link>
          </motion.div>

          <motion.div {...float(0.4)} className="mt-10 flex items-center gap-6 text-sm text-black/50 dark:text-white/50">
            <div className="flex -space-x-2">
              {[
                "from-brand-blue to-brand-purple",
                "from-brand-purple to-brand-cyan",
                "from-brand-cyan to-brand-blue",
                "from-brand-blue to-brand-cyan",
              ].map((g, i) => (
                <span
                  key={i}
                  className={`h-8 w-8 rounded-full border-2 border-white bg-gradient-to-br dark:border-ink-950 ${g}`}
                />
              ))}
            </div>
            <span>250+ brands scaled across 10+ industries</span>
          </motion.div>
        </div>

        {/* Animated growth dashboard mockup */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="relative"
        >
          <div className="relative rounded-3xl glass-strong p-3 shadow-2xl shadow-brand-purple/10">
            <div className="flex items-center justify-between px-3 py-2">
              <div className="flex items-center gap-1.5">
                <span className="h-3 w-3 rounded-full bg-red-400/80" />
                <span className="h-3 w-3 rounded-full bg-yellow-400/80" />
                <span className="h-3 w-3 rounded-full bg-green-400/80" />
              </div>
              <span className="text-xs font-medium text-black/40 dark:text-white/40">
                Campaign Performance
              </span>
            </div>

            <div className="rounded-2xl bg-gradient-to-br from-ink-950 to-ink-900 p-5 text-white/90">
              <div className="flex items-end justify-between">
                <div>
                  <p className="text-xs text-white/50">Total Revenue</p>
                  <p className="text-2xl font-semibold">$1.84M</p>
                </div>
                <span className="flex items-center gap-1 rounded-full bg-emerald-500/15 px-2.5 py-1 text-xs font-semibold text-emerald-400">
                  <TrendingUp className="h-3.5 w-3.5" /> +186%
                </span>
              </div>

              {/* Bar chart */}
              <div className="mt-6 flex h-28 items-end gap-2">
                {bars.map((h, i) => (
                  <motion.div
                    key={i}
                    initial={{ height: 0 }}
                    animate={{ height: `${h}%` }}
                    transition={{ duration: 0.7, delay: 0.5 + i * 0.07, ease: [0.22, 1, 0.36, 1] }}
                    className="flex-1 rounded-md bg-brand-gradient"
                  />
                ))}
              </div>

              <div className="mt-5 grid grid-cols-3 gap-3 border-t border-white/10 pt-4 text-center">
                <div>
                  <p className="text-lg font-semibold">5.8x</p>
                  <p className="text-[11px] text-white/50">ROAS</p>
                </div>
                <div>
                  <p className="text-lg font-semibold">+212%</p>
                  <p className="text-[11px] text-white/50">Traffic</p>
                </div>
                <div>
                  <p className="text-lg font-semibold">38k</p>
                  <p className="text-[11px] text-white/50">Leads</p>
                </div>
              </div>
            </div>
          </div>

          {/* Floating cards */}
          <motion.div
            animate={{ y: [0, -14, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -left-6 top-10 hidden rounded-2xl glass-strong px-4 py-3 shadow-xl sm:block"
          >
            <div className="flex items-center gap-2">
              <span className="grid h-9 w-9 place-items-center rounded-xl bg-brand-gradient text-white">
                <Target className="h-[18px] w-[18px]" />
              </span>
              <div>
                <p className="text-xs text-black/50 dark:text-white/50">Conversion Rate</p>
                <p className="text-sm font-semibold">+64% lift</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            animate={{ y: [0, 14, 0] }}
            transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -right-4 bottom-8 hidden rounded-2xl glass-strong px-4 py-3 shadow-xl sm:block"
          >
            <div className="flex items-center gap-2">
              <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-brand-cyan to-brand-blue text-white">
                <TrendingUp className="h-[18px] w-[18px]" />
              </span>
              <div>
                <p className="text-xs text-black/50 dark:text-white/50">Cost per Lead</p>
                <p className="text-sm font-semibold">-41% lower</p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
