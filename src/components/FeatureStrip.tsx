"use client";

import { useReveal } from "./useReveal";

const ITEMS = [
  {
    title: "Physical control",
    body: "Eight programmable toggles, one per routine. No app required to flip a status.",
  },
  {
    title: "Patch routing",
    body: "Route one switch's action into another with real patch cables — wire your own automations.",
  },
  {
    title: "Smart home native",
    body: "Matter, Home Assistant, and MQTT support out of the box. No vendor lock-in.",
  },
  {
    title: "Open by design",
    body: "Open HTTP API, self-hosted option, Python & TypeScript SDKs.",
  },
];

export default function FeatureStrip() {
  const ref = useReveal<HTMLDivElement>({ y: 24 });

  return (
    <section className="relative border-t border-b border-line bg-bg-elevated">
      <div
        ref={ref}
        className="max-w-[1400px] mx-auto px-6 md:px-10 py-14 md:py-20 grid grid-cols-1 md:grid-cols-4 gap-10 md:gap-8"
      >
        {ITEMS.map((item, i) => (
          <div key={item.title} className="md:border-l md:border-line md:pl-8 first:md:border-l-0 first:md:pl-0">
            <span className="index-mark">
              {String(i + 1).padStart(2, "0")}
            </span>
            <h3 className="mt-3 font-display text-[19px] text-ink">
              {item.title}
            </h3>
            <p className="mt-2 text-[14px] leading-relaxed text-ink-dim">
              {item.body}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
