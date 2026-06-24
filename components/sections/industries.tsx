"use client";

import { motion } from "framer-motion";
import {
  HeartPulse,
  Landmark,
  GraduationCap,
  Factory,
  Building2,
  ShoppingBag,
  Plane,
  Hotel,
  Truck,
  Cloud,
} from "lucide-react";
import { SectionHeading } from "../ui/section-heading";

const industries = [
  { label: "Healthcare", icon: HeartPulse },
  { label: "Finance", icon: Landmark },
  { label: "Education", icon: GraduationCap },
  { label: "Manufacturing", icon: Factory },
  { label: "Real Estate", icon: Building2 },
  { label: "Retail", icon: ShoppingBag },
  { label: "Travel", icon: Plane },
  { label: "Hospitality", icon: Hotel },
  { label: "Logistics", icon: Truck },
  { label: "SaaS", icon: Cloud },
];

export function Industries() {
  return (
    <section id="industries" className="section-padding py-24 md:py-32">
      <SectionHeading
        eyebrow="Industries"
        title="Domain expertise that compounds"
        description="A decade of patterns across regulated, high-scale, and consumer industries — applied to your product from day one."
      />

      <div className="mt-14 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
        {industries.map((ind, i) => (
          <motion.div
            key={ind.label}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.4, delay: (i % 5) * 0.06 }}
            whileHover={{ y: -6 }}
            className="group flex flex-col items-center gap-3 rounded-3xl glass p-6 text-center transition-shadow hover:shadow-xl hover:shadow-brand-purple/10"
          >
            <span className="grid h-12 w-12 place-items-center rounded-2xl bg-black/[0.04] text-brand-purple transition-colors group-hover:bg-brand-gradient group-hover:text-white dark:bg-white/[0.06] dark:text-cyan-300">
              <ind.icon className="h-5 w-5" />
            </span>
            <span className="text-sm font-medium">{ind.label}</span>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
