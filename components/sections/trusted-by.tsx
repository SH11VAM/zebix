"use client";

const logos = [
  "Northwind",
  "Acme Corp",
  "Quantum",
  "Lumina",
  "Vertex",
  "Helios",
  "Nimbus",
  "Atlas",
];

export function TrustedBy() {
  const row = [...logos, ...logos];
  return (
    <section className="border-y border-black/[0.06] py-10 dark:border-white/[0.08]">
      <p className="text-center text-xs font-medium uppercase tracking-widest text-black/40 dark:text-white/40">
        Trusted by teams across 10+ industries
      </p>
      <div className="group relative mt-8 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]">
        <div className="flex w-max animate-marquee gap-16 group-hover:[animation-play-state:paused]">
          {row.map((name, i) => (
            <span
              key={i}
              className="whitespace-nowrap text-xl font-semibold text-black/30 transition-colors hover:text-black/70 dark:text-white/30 dark:hover:text-white/70"
            >
              {name}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
