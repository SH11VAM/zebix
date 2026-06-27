import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/ui/page-hero";
import { CtaBand } from "@/components/ui/cta-band";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import {
  Search,
  MousePointerClick,
  Share2,
  PenLine,
  Mail,
  Palette,
  LayoutTemplate,
  Gauge,
  BarChart3,
  Check,
  ArrowRight,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Full-funnel digital marketing services: SEO, paid advertising, social media, content, email, branding, web design, CRO, and analytics.",
};

const services = [
  {
    title: "Search Engine Optimization",
    icon: Search,
    desc: "Earn compounding organic traffic with technical SEO, on-page optimization, and authority-building content.",
    features: ["Technical & on-page SEO", "Keyword & content strategy", "Link building & digital PR", "Local SEO"],
  },
  {
    title: "Paid Advertising (PPC)",
    icon: MousePointerClick,
    desc: "Profitable, scalable ad campaigns across Google, Meta, and LinkedIn engineered around ROAS.",
    features: ["Google & Bing Ads", "Meta & TikTok Ads", "LinkedIn Ads", "Retargeting & creative testing"],
  },
  {
    title: "Social Media Marketing",
    icon: Share2,
    desc: "Build community and demand with a content strategy and always-on engagement that grows your brand.",
    features: ["Content calendars", "Community management", "Influencer partnerships", "Short-form video"],
  },
  {
    title: "Content Marketing",
    icon: PenLine,
    desc: "Attract and convert your audience with SEO blogs, thought leadership, and video that ranks and resonates.",
    features: ["Blog & article writing", "Video & podcast", "Lead magnets", "Editorial strategy"],
  },
  {
    title: "Email & Automation",
    icon: Mail,
    desc: "Turn subscribers into revenue with lifecycle flows, newsletters, and segmentation that nurtures every lead.",
    features: ["Welcome & nurture flows", "Newsletters", "Segmentation", "A/B testing"],
  },
  {
    title: "Branding & Creative",
    icon: Palette,
    desc: "A distinct identity, visuals, and scroll-stopping ad creative that make your brand instantly recognizable.",
    features: ["Brand identity", "Ad creative", "Design systems", "Motion & video"],
  },
  {
    title: "Web Design & Landing Pages",
    icon: LayoutTemplate,
    desc: "Fast, conversion-optimized websites and landing pages that turn expensive clicks into revenue.",
    features: ["Landing page design", "Website builds", "Speed optimization", "Mobile-first UX"],
  },
  {
    title: "Conversion Rate Optimization",
    icon: Gauge,
    desc: "Squeeze more growth from existing traffic through rigorous A/B testing and funnel optimization.",
    features: ["A/B & multivariate testing", "Funnel analysis", "Heatmaps & session replay", "UX research"],
  },
  {
    title: "Analytics & Reporting",
    icon: BarChart3,
    desc: "Know exactly what's driving ROI with transparent dashboards, attribution, and actionable insights.",
    features: ["Custom dashboards", "Attribution modeling", "Conversion tracking", "Monthly insights"],
  },
];

const process = [
  { step: "01", title: "Audit", desc: "We analyze your funnel, channels, and competitors." },
  { step: "02", title: "Strategy", desc: "A custom roadmap built around your business goals." },
  { step: "03", title: "Execute", desc: "Campaigns launch with precise targeting and tracking." },
  { step: "04", title: "Scale", desc: "We optimize, double down on winners, and report on ROI." },
];

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Our services"
        title="Everything you need to grow online"
        description="From the first impression to the final conversion, ZediaX manages every channel that drives your growth — all under one accountable team."
      />

      <section className="section-padding py-12 md:py-16">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <Reveal key={s.title} delay={i % 3}>
              <div className="group flex h-full flex-col rounded-3xl glass p-7 transition-shadow hover:shadow-2xl hover:shadow-brand-purple/10">
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-brand-gradient text-white shadow-lg shadow-brand-purple/20">
                  <s.icon className="h-5 w-5" />
                </span>
                <h3 className="mt-5 text-lg font-semibold">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-black/55 dark:text-white/55">
                  {s.desc}
                </p>
                <ul className="mt-5 space-y-2.5">
                  {s.features.map((f) => (
                    <li key={f} className="flex items-center gap-2.5 text-sm">
                      <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-brand-gradient/10 text-brand-purple dark:text-cyan-300">
                        <Check className="h-3 w-3" />
                      </span>
                      {f}
                    </li>
                  ))}
                </ul>
                <Link
                  href="/contact"
                  className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-purple transition-colors group-hover:gap-2.5 dark:text-cyan-300"
                >
                  Get started <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Mini process */}
      <section className="section-padding py-16 md:py-24">
        <SectionHeading
          eyebrow="How engagements work"
          title="A clear path from audit to scale"
        />
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {process.map((p, i) => (
            <Reveal key={p.step} delay={i}>
              <div className="h-full rounded-3xl glass p-6">
                <span className="text-3xl font-bold text-gradient">{p.step}</span>
                <h3 className="mt-3 font-semibold">{p.title}</h3>
                <p className="mt-1 text-sm text-black/55 dark:text-white/55">{p.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <CtaBand
        title="Not sure which service you need?"
        description="Book a free growth audit and we'll recommend the exact mix of channels to hit your goals."
      />
    </>
  );
}
