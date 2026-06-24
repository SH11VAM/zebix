"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  Menu,
  X,
  Search,
  MousePointerClick,
  Share2,
  PenLine,
  LayoutTemplate,
  BarChart3,
  ChevronDown,
} from "lucide-react";
import { ThemeToggle } from "./ui/theme-toggle";

const services = [
  { label: "SEO", desc: "Rank higher, grow organic traffic", icon: Search },
  { label: "Paid Advertising", desc: "High-ROAS Google & Meta ads", icon: MousePointerClick },
  { label: "Social Media", desc: "Content, community, engagement", icon: Share2 },
  { label: "Content Marketing", desc: "Blogs, video, thought leadership", icon: PenLine },
  { label: "Web & Landing Pages", desc: "Conversion-first design", icon: LayoutTemplate },
  { label: "Analytics & CRO", desc: "Testing, reporting, ROI", icon: BarChart3 },
];

const navLinks = [
  { label: "Results", href: "#products" },
  { label: "Process", href: "#process" },
  { label: "Industries", href: "#industries" },
  { label: "Why Us", href: "#why" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
  }, [mobileOpen]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 flex justify-center px-4 pt-3">
      <motion.nav
        initial={{ y: -24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className={`flex w-full max-w-6xl items-center justify-between rounded-2xl px-4 py-2.5 transition-all duration-300 ${
          scrolled ? "glass-strong shadow-lg shadow-black/5" : "bg-transparent"
        }`}
      >
        <Link href="/" className="flex items-center gap-2 px-1">
          <span className="grid h-8 w-8 place-items-center rounded-xl bg-brand-gradient text-sm font-bold text-white">
            Z
          </span>
          <span className="text-lg font-semibold tracking-tight">ZediaX</span>
        </Link>

        <div className="hidden items-center gap-1 lg:flex">
          <div
            className="relative"
            onMouseEnter={() => setMegaOpen(true)}
            onMouseLeave={() => setMegaOpen(false)}
          >
            <button className="flex items-center gap-1 rounded-xl px-3 py-2 text-sm font-medium text-black/70 transition-colors hover:text-black dark:text-white/70 dark:hover:text-white">
              Services
              <ChevronDown
                className={`h-4 w-4 transition-transform ${megaOpen ? "rotate-180" : ""}`}
              />
            </button>
            <AnimatePresence>
              {megaOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.98 }}
                  transition={{ duration: 0.2 }}
                  className="absolute left-1/2 top-full w-[560px] -translate-x-1/2 pt-4"
                >
                  <div className="grid grid-cols-2 gap-1 rounded-3xl glass-strong p-3 shadow-2xl shadow-black/10">
                    {services.map((s) => (
                      <Link
                        key={s.label}
                        href="#services"
                        className="group flex items-start gap-3 rounded-2xl p-3 transition-colors hover:bg-black/[0.04] dark:hover:bg-white/[0.06]"
                      >
                        <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-brand-gradient/10 text-brand-purple dark:text-cyan-300">
                          <s.icon className="h-[18px] w-[18px]" />
                        </span>
                        <span>
                          <span className="block text-sm font-medium">{s.label}</span>
                          <span className="block text-xs text-black/50 dark:text-white/50">
                            {s.desc}
                          </span>
                        </span>
                      </Link>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {navLinks.map((l) => (
            <Link
              key={l.label}
              href={l.href}
              className="rounded-xl px-3 py-2 text-sm font-medium text-black/70 transition-colors hover:text-black dark:text-white/70 dark:hover:text-white"
            >
              {l.label}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <Link
            href="#contact"
            className="hidden rounded-xl bg-brand-gradient px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-brand-purple/20 transition-transform hover:scale-[1.03] sm:inline-flex"
          >
            Free Growth Audit
          </Link>
          <button
            className="grid h-10 w-10 place-items-center rounded-full glass lg:hidden"
            onClick={() => setMobileOpen((o) => !o)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </motion.nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 top-[72px] z-40 px-4 lg:hidden"
          >
            <motion.div
              initial={{ y: -16, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -16, opacity: 0 }}
              className="flex flex-col gap-1 rounded-3xl glass-strong p-4 shadow-2xl"
            >
              {[{ label: "Services", href: "#services" }, ...navLinks].map((l) => (
                <Link
                  key={l.label}
                  href={l.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-2xl px-4 py-3 text-base font-medium transition-colors hover:bg-black/[0.04] dark:hover:bg-white/[0.06]"
                >
                  {l.label}
                </Link>
              ))}
              <Link
                href="#contact"
                onClick={() => setMobileOpen(false)}
                className="mt-2 rounded-2xl bg-brand-gradient px-4 py-3 text-center text-base font-semibold text-white"
              >
                Free Growth Audit
              </Link>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
