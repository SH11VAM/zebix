"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send, CheckCircle2 } from "lucide-react";

const services = [
  "SEO",
  "Paid Advertising",
  "Social Media",
  "Content Marketing",
  "Web & Landing Pages",
  "Full-funnel Growth",
  "Not sure yet",
];

const budgets = ["< $1.5k/mo", "$1.5k–$3.5k/mo", "$3.5k–$7.5k/mo", "$7.5k+/mo"];

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    company: "",
    service: services[0],
    budget: budgets[1],
    message: "",
  });

  const update = (key: keyof typeof form, value: string) =>
    setForm((f) => ({ ...f, [key]: value }));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // No backend wired yet — this simulates a successful submission.
    setSubmitted(true);
  };

  const inputClass =
    "w-full rounded-2xl glass px-4 py-3 text-sm outline-none transition-shadow focus:ring-2 focus:ring-brand-purple/40 placeholder:text-black/40 dark:placeholder:text-white/40";

  return (
    <div className="rounded-3xl glass-strong p-6 md:p-8">
      <AnimatePresence mode="wait">
        {submitted ? (
          <motion.div
            key="success"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex flex-col items-center py-12 text-center"
          >
            <span className="grid h-16 w-16 place-items-center rounded-full bg-brand-gradient text-white">
              <CheckCircle2 className="h-8 w-8" />
            </span>
            <h3 className="mt-6 text-2xl font-semibold">Thank you!</h3>
            <p className="mt-2 max-w-sm text-black/60 dark:text-white/60">
              Your request is in. A growth strategist will reach out within one
              business day with your free audit next steps.
            </p>
            <button
              onClick={() => setSubmitted(false)}
              className="mt-6 rounded-2xl glass px-5 py-2.5 text-sm font-semibold transition-colors hover:bg-black/[0.04] dark:hover:bg-white/[0.06]"
            >
              Send another message
            </button>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            onSubmit={handleSubmit}
            className="space-y-4"
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-sm font-medium">Full name</label>
                <input
                  required
                  value={form.name}
                  onChange={(e) => update("name", e.target.value)}
                  placeholder="Jane Doe"
                  className={inputClass}
                />
              </div>
              <div>
                <label className="mb-1.5 block text-sm font-medium">Work email</label>
                <input
                  required
                  type="email"
                  value={form.email}
                  onChange={(e) => update("email", e.target.value)}
                  placeholder="jane@company.com"
                  className={inputClass}
                />
              </div>
            </div>

            <div>
              <label className="mb-1.5 block text-sm font-medium">Company</label>
              <input
                value={form.company}
                onChange={(e) => update("company", e.target.value)}
                placeholder="Company name"
                className={inputClass}
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-sm font-medium">Service of interest</label>
                <select
                  value={form.service}
                  onChange={(e) => update("service", e.target.value)}
                  className={inputClass}
                >
                  {services.map((s) => (
                    <option key={s} className="bg-white dark:bg-ink-900">
                      {s}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="mb-1.5 block text-sm font-medium">Monthly budget</label>
                <select
                  value={form.budget}
                  onChange={(e) => update("budget", e.target.value)}
                  className={inputClass}
                >
                  {budgets.map((b) => (
                    <option key={b} className="bg-white dark:bg-ink-900">
                      {b}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="mb-1.5 block text-sm font-medium">
                Tell us about your goals
              </label>
              <textarea
                required
                rows={4}
                value={form.message}
                onChange={(e) => update("message", e.target.value)}
                placeholder="What are you trying to grow, and by when?"
                className={`${inputClass} resize-none`}
              />
            </div>

            <button
              type="submit"
              className="group inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-brand-gradient px-6 py-3.5 text-sm font-semibold text-white shadow-xl shadow-brand-purple/25 transition-transform hover:scale-[1.02]"
            >
              Get my free growth audit
              <Send className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </button>
            <p className="text-center text-xs text-black/45 dark:text-white/45">
              We&apos;ll never share your details. Expect a reply within one business day.
            </p>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
