import type { Metadata } from "next";
import { PageHero } from "@/components/ui/page-hero";
import { CtaBand } from "@/components/ui/cta-band";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { CountUp } from "@/components/ui/count-up";
import {
  Target,
  Eye,
  Heart,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";

export const metadata: Metadata = {
  title: "About",
  description:
    "ZediaX is a growth-driven digital marketing agency on a mission to help brands digitalize and scale revenue with data-driven campaigns.",
};

const values = [
  { title: "Results Over Vanity", desc: "We optimize for revenue and ROI — not likes, impressions, or busywork.", icon: Target },
  { title: "Radical Transparency", desc: "Clear reporting, honest timelines, and no jargon. You always know what's happening.", icon: Eye },
  { title: "Client Obsession", desc: "Your goals are our scoreboard. We win only when your business grows.", icon: Heart },
  { title: "Data First", desc: "Every recommendation is backed by analytics, testing, and evidence.", icon: ShieldCheck },
  { title: "Always Experimenting", desc: "We test relentlessly so your campaigns keep getting sharper.", icon: Sparkles },
  { title: "True Partnership", desc: "We act like an in-house team that happens to have agency-level firepower.", icon: Users },
];

const timeline = [
  { year: "2019", title: "Founded", desc: "ZediaX starts with a single SEO client and a big ambition." },
  { year: "2021", title: "Full-funnel", desc: "Expanded into paid media, content, and CRO as a complete growth partner." },
  { year: "2023", title: "100+ brands", desc: "Crossed 100 brands served across 10+ industries worldwide." },
  { year: "2026", title: "Growth at scale", desc: "250+ campaigns launched and a data-driven team trusted globally." },
];

const team = [
  { name: "Sarah Chen", role: "Founder & CEO", gradient: "from-brand-blue to-brand-purple" },
  { name: "Marcus Reyes", role: "Head of Paid Media", gradient: "from-brand-purple to-brand-cyan" },
  { name: "Aisha Khan", role: "Head of SEO & Content", gradient: "from-brand-cyan to-brand-blue" },
  { name: "David Okafor", role: "Head of Analytics", gradient: "from-brand-blue to-brand-cyan" },
];

const stats = [
  { value: 250, suffix: "+", label: "Campaigns Launched" },
  { value: 7, suffix: " yrs", label: "Driving Growth" },
  { value: 40, suffix: "+", label: "Team Members" },
  { value: 98, suffix: "%", label: "Client Retention" },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About ZediaX"
        title="We help brands digitalize and grow"
        description="ZediaX is a full-service digital marketing agency built on a simple belief: marketing should be measurable, accountable, and tied directly to business growth."
      />

      {/* Mission & Vision */}
      <section className="section-padding py-12 md:py-16">
        <div className="grid gap-6 md:grid-cols-2">
          <Reveal>
            <div className="h-full rounded-3xl glass p-8">
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-brand-gradient text-white">
                <Target className="h-5 w-5" />
              </span>
              <h2 className="mt-5 text-2xl font-semibold">Our Mission</h2>
              <p className="mt-3 leading-relaxed text-black/60 dark:text-white/60">
                To make world-class digital marketing accessible to ambitious
                brands — turning online attention into predictable, profitable
                growth through strategy, creativity, and data.
              </p>
            </div>
          </Reveal>
          <Reveal delay={1}>
            <div className="h-full rounded-3xl glass p-8">
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-brand-cyan to-brand-blue text-white">
                <Eye className="h-5 w-5" />
              </span>
              <h2 className="mt-5 text-2xl font-semibold">Our Vision</h2>
              <p className="mt-3 leading-relaxed text-black/60 dark:text-white/60">
                A world where every great business — regardless of size — can
                compete and win online, powered by marketing that pays for
                itself many times over.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Stats */}
      <section className="section-padding py-12 md:py-16">
        <div className="grid grid-cols-2 gap-5 lg:grid-cols-4">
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
      </section>

      {/* Values */}
      <section className="section-padding py-16 md:py-24">
        <SectionHeading
          eyebrow="What we believe"
          title="Values that guide every campaign"
        />
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {values.map((v, i) => (
            <Reveal key={v.title} delay={i % 3}>
              <div className="h-full rounded-3xl glass p-6">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-brand-gradient text-white">
                  <v.icon className="h-5 w-5" />
                </span>
                <h3 className="mt-4 text-lg font-semibold">{v.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-black/55 dark:text-white/55">
                  {v.desc}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Timeline */}
      <section className="section-padding py-16 md:py-24">
        <SectionHeading eyebrow="Our journey" title="From one client to global growth partner" />
        <div className="relative mt-14">
          <div className="absolute left-0 right-0 top-7 hidden h-px bg-gradient-to-r from-transparent via-brand-purple/40 to-transparent md:block" />
          <div className="grid gap-8 md:grid-cols-4">
            {timeline.map((t, i) => (
              <Reveal key={t.year} delay={i}>
                <div className="text-center">
                  <div className="relative z-10 mx-auto grid h-14 w-14 place-items-center rounded-2xl glass-strong text-sm font-bold text-brand-purple shadow-lg dark:text-cyan-300">
                    {t.year}
                  </div>
                  <h3 className="mt-4 font-semibold">{t.title}</h3>
                  <p className="mt-1 text-sm text-black/55 dark:text-white/55">{t.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="section-padding py-16 md:py-24">
        <SectionHeading eyebrow="Leadership" title="The people behind your growth" />
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {team.map((m, i) => (
            <Reveal key={m.name} delay={i}>
              <div className="overflow-hidden rounded-3xl glass">
                <div className={`h-40 bg-gradient-to-br ${m.gradient}`} />
                <div className="p-5">
                  <h3 className="font-semibold">{m.name}</h3>
                  <p className="text-sm text-black/55 dark:text-white/55">{m.role}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <CtaBand />
    </>
  );
}
