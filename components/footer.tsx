"use client";

import Link from "next/link";
import { Github, Linkedin, Twitter, Send, ArrowUp } from "lucide-react";

const columns = [
  {
    title: "Services",
    links: [
      { label: "SEO", href: "/services" },
      { label: "Paid Advertising", href: "/services" },
      { label: "Social Media", href: "/services" },
      { label: "Content Marketing", href: "/services" },
      { label: "Web & CRO", href: "/services" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "/about" },
      { label: "Results", href: "/#products" },
      { label: "Blog", href: "/blog" },
      { label: "Pricing", href: "/pricing" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Free Growth Audit", href: "/contact" },
      { label: "Case Studies", href: "/#products" },
      { label: "Our Process", href: "/#process" },
      { label: "Industries", href: "/#industries" },
      { label: "FAQ", href: "/contact" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="relative mt-24 border-t border-black/[0.06] dark:border-white/[0.08]">
      <div className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b from-transparent to-brand-blue/[0.04]" />
      <div className="section-padding py-16">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_2fr]">
          <div>
            <Link href="/" className="flex items-center gap-2">
              <span className="grid h-9 w-9 place-items-center rounded-xl bg-brand-gradient text-sm font-bold text-white">
                Z
              </span>
              <span className="text-xl font-semibold tracking-tight">ZediaX</span>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-black/60 dark:text-white/60">
              A growth-driven digital marketing agency helping brands digitalize,
              get found, and scale revenue across every channel.
            </p>

            <form
              className="mt-6 flex max-w-sm items-center gap-2 rounded-2xl glass p-1.5"
              onSubmit={(e) => e.preventDefault()}
            >
              <input
                type="email"
                required
                placeholder="Get product updates"
                className="w-full bg-transparent px-3 py-2 text-sm outline-none placeholder:text-black/40 dark:placeholder:text-white/40"
              />
              <button
                type="submit"
                aria-label="Subscribe"
                className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-brand-gradient text-white transition-transform hover:scale-105"
              >
                <Send className="h-4 w-4" />
              </button>
            </form>

            <div className="mt-6 flex gap-2">
              {[Twitter, Linkedin, Github].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="grid h-10 w-10 place-items-center rounded-full glass transition-colors hover:bg-black/[0.04] dark:hover:bg-white/[0.08]"
                  aria-label="Social link"
                >
                  <Icon className="h-[18px] w-[18px]" />
                </a>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
            {columns.map((col) => (
              <div key={col.title}>
                <h4 className="text-sm font-semibold">{col.title}</h4>
                <ul className="mt-4 space-y-3">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="text-sm text-black/55 transition-colors hover:text-brand-purple dark:text-white/55 dark:hover:text-cyan-300"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-black/[0.06] pt-6 text-sm text-black/50 dark:border-white/[0.08] dark:text-white/50 sm:flex-row">
          <p>© {new Date().getFullYear()} ZediaX. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <a href="#" className="hover:text-black dark:hover:text-white">Privacy</a>
            <a href="#" className="hover:text-black dark:hover:text-white">Terms</a>
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="flex items-center gap-1.5 hover:text-black dark:hover:text-white"
            >
              Back to top <ArrowUp className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
