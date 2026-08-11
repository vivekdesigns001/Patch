"use client";

import { useReveal } from "./useReveal";

const POINTS = [
  {
    n: "01",
    title: "Screens ask first, act second",
    body: "Unlock, find the app, find the toggle. Three steps for something that should take one flick of a finger.",
  },
  {
    n: "02",
    title: "Software status is easy to ignore",
    body: "A banner notification gets swiped away in half a second. A glowing switch on your desk doesn't.",
  },
  {
    n: "03",
    title: "Automation lives behind menus",
    body: "Most smart-home routines are configured once and never touched again — because touching them again is a chore.",
  },
];

export default function WhyPatch() {
  const quoteRef = useReveal<HTMLDivElement>({ y: 30 });
  const gridRef = useReveal<HTMLDivElement>({ y: 24, delay: 0.15 });

  return (
    <section className="relative py-24 md:py-36 border-t border-line">
      <div className="max-w-[1400px] mx-auto px-6 md:px-10">
        <div ref={quoteRef} className="max-w-4xl">
          <span className="eyebrow">The problem</span>
          <p className="font-display mt-7 text-[9vw] md:text-[3.6vw] leading-[1.08] text-ink text-balance">
            We buried the switch inside the software —{" "}
            <span className="text-ink-dim">then wondered why nobody flips it.</span>
          </p>
        </div>

        <div
          ref={gridRef}
          className="mt-20 md:mt-28 grid grid-cols-1 md:grid-cols-3 gap-x-8 gap-y-14"
        >
          {POINTS.map((p) => (
            <div key={p.n}>
              <div className="hairline mb-6" />
              <span className="index-mark">{p.n}</span>
              <h3 className="mt-4 font-display text-[22px] md:text-[24px] leading-snug text-ink">
                {p.title}
              </h3>
              <p className="mt-3 text-[14px] leading-relaxed text-ink-dim max-w-xs">
                {p.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
