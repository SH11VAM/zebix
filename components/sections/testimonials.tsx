"use client";

import { useEffect, useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { SectionHeading } from "../ui/section-heading";

const testimonials = [
  {
    name: "Sarah Chen",
    role: "CMO, Northwind Retail",
    rating: 5,
    text: "ZediaX nearly tripled our online revenue in two quarters. They treat our budget like their own — every dollar is tied to a result we can see in the dashboard.",
    gradient: "from-brand-blue to-brand-purple",
  },
  {
    name: "Marcus Reyes",
    role: "Founder, FinPilot",
    rating: 5,
    text: "Our cost per lead dropped 41% within weeks. Clear reporting, sharp strategy, and a team that actually understands performance marketing.",
    gradient: "from-brand-purple to-brand-cyan",
  },
  {
    name: "Aisha Khan",
    role: "Head of Growth, LearnLoop",
    rating: 5,
    text: "Organic traffic is up 212% and still climbing. ZediaX built us a content and SEO engine that compounds month after month. Couldn't recommend them more.",
    gradient: "from-brand-cyan to-brand-blue",
  },
];

export function Testimonials() {
  const [index, setIndex] = useState(0);
  const next = useCallback(() => setIndex((i) => (i + 1) % testimonials.length), []);
  const prev = () => setIndex((i) => (i - 1 + testimonials.length) % testimonials.length);

  useEffect(() => {
    const t = setInterval(next, 6000);
    return () => clearInterval(t);
  }, [next]);

  const active = testimonials[index];

  return (
    <section className="relative overflow-hidden py-24 md:py-32">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-1/2 h-[360px] w-[700px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-blue/10 blur-[120px]" />
      </div>

      <div className="section-padding">
        <SectionHeading
          eyebrow="Testimonials"
          title="Loved by the teams we build with"
        />

        <div className="relative mx-auto mt-14 max-w-3xl">
          <AnimatePresence mode="wait">
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -24 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="rounded-3xl glass-strong p-8 text-center md:p-12"
            >
              <Quote className="mx-auto h-10 w-10 text-brand-purple/40" />
              <p className="mt-6 text-lg leading-relaxed md:text-2xl md:leading-relaxed">
                &ldquo;{active.text}&rdquo;
              </p>
              <div className="mt-6 flex justify-center gap-1">
                {Array.from({ length: active.rating }).map((_, i) => (
                  <Star key={i} className="h-5 w-5 fill-amber-400 text-amber-400" />
                ))}
              </div>
              <div className="mt-6 flex items-center justify-center gap-3">
                <span className={`h-12 w-12 rounded-full bg-gradient-to-br ${active.gradient}`} />
                <div className="text-left">
                  <p className="font-semibold">{active.name}</p>
                  <p className="text-sm text-black/55 dark:text-white/55">{active.role}</p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="mt-8 flex items-center justify-center gap-4">
            <button
              onClick={prev}
              aria-label="Previous testimonial"
              className="grid h-11 w-11 place-items-center rounded-full glass transition-colors hover:bg-black/[0.04] dark:hover:bg-white/[0.08]"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setIndex(i)}
                  aria-label={`Go to testimonial ${i + 1}`}
                  className={`h-2 rounded-full transition-all ${
                    i === index ? "w-6 bg-brand-gradient" : "w-2 bg-black/15 dark:bg-white/20"
                  }`}
                />
              ))}
            </div>
            <button
              onClick={next}
              aria-label="Next testimonial"
              className="grid h-11 w-11 place-items-center rounded-full glass transition-colors hover:bg-black/[0.04] dark:hover:bg-white/[0.08]"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
