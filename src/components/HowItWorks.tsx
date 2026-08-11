"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const STEPS = [
  {
    n: "01",
    title: "Flip",
    body: "Press a toggle. It maps to exactly one routine — DND, lights, focus, whatever you've named it.",
  },
  {
    n: "02",
    title: "Route",
    body: "Patch a cable from one switch to another to chain actions — no app, no menus, just physical wiring.",
  },
  {
    n: "03",
    title: "Automate",
    body: "Once patched, the routine runs itself. Matter, MQTT, and the open API keep it running offline.",
  },
];

export default function HowItWorks() {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const lineRef = useRef<SVGLineElement | null>(null);

  useEffect(() => {
    const root = rootRef.current;
    const line = lineRef.current;
    if (!root || !line) return;

    const length = line.getTotalLength();

    const ctx = gsap.context(() => {
      gsap.set(line, { strokeDasharray: length, strokeDashoffset: length });

      gsap.to(line, {
        strokeDashoffset: 0,
        ease: "none",
        scrollTrigger: {
          trigger: root,
          start: "top 70%",
          end: "bottom 60%",
          scrub: 0.5,
        },
      });

      gsap.fromTo(
        ".how-step",
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.9,
          ease: "power3.out",
          stagger: 0.15,
          scrollTrigger: { trigger: root, start: "top 75%" },
        }
      );
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={rootRef}
      className="relative py-24 md:py-36 border-t border-line bg-bg-elevated overflow-hidden"
    >
      <div className="max-w-[1400px] mx-auto px-6 md:px-10">
        <div className="flex items-end justify-between mb-16 md:mb-24 flex-wrap gap-6">
          <div>
            <span className="eyebrow">How it works</span>
            <h2 className="mt-6 font-display text-[10vw] md:text-[3.6vw] leading-[1.05] text-ink text-balance max-w-2xl">
              Three motions. No menus.
            </h2>
          </div>
        </div>

        <div className="relative">
          <svg
            className="absolute top-[26px] left-0 w-full h-px hidden md:block"
            preserveAspectRatio="none"
            viewBox="0 0 100 1"
          >
            <line
              ref={lineRef}
              x1="0"
              y1="0.5"
              x2="100"
              y2="0.5"
              stroke="var(--amber)"
              strokeWidth="1"
              vectorEffect="non-scaling-stroke"
            />
          </svg>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-14 md:gap-10 relative">
            {STEPS.map((step) => (
              <div key={step.n} className="how-step relative">
                <div className="w-[52px] h-[52px] rounded-full border border-line bg-bg flex items-center justify-center relative z-10 mb-8 font-mono-label text-[13px] text-amber">
                  {step.n}
                </div>
                <h3 className="font-display text-[26px] md:text-[28px] text-ink mb-3">
                  {step.title}
                </h3>
                <p className="text-[14px] leading-relaxed text-ink-dim max-w-xs">
                  {step.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
