"use client";

import Image from "./ProductImage";
import { useReveal } from "./useReveal";

const READOUT = [
  "Active scene name",
  "Focus timer countdown",
  "Connection status",
  "Battery level",
];

export default function DisplayFeature() {
  const leftRef = useReveal<HTMLDivElement>({ y: 24 });
  const imgRef = useReveal<HTMLDivElement>({ y: 20, delay: 0.1 });
  const rightRef = useReveal<HTMLDivElement>({ y: 24, delay: 0.2 });

  return (
    <section className="relative py-24 md:py-32 border-t border-line overflow-hidden">
      <div className="absolute -z-10 w-[500px] h-[500px] rounded-full blur-[150px] bg-amber/[0.06] left-1/2 -translate-x-1/2 top-1/3" />

      <div className="max-w-[1400px] mx-auto px-6 md:px-10 grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] gap-12 md:gap-10 items-center text-center md:text-left">
        <div ref={leftRef} className="md:text-right md:justify-self-end">
          <span className="eyebrow md:justify-end mb-5">At a glance</span>
          <h2 className="font-display text-[30px] md:text-[34px] leading-[1.1] text-ink text-balance max-w-xs md:ml-auto">
            A tiny screen, for context only.
          </h2>
          <p className="mt-5 text-[14px] leading-relaxed text-ink-dim max-w-xs md:ml-auto">
            Never the hero, always useful — no pixel-art status messages to
            design, just a quiet confirmation of what&rsquo;s active.
          </p>
        </div>

        <div ref={imgRef} className="w-[220px] md:w-[260px] mx-auto">
          <div className="rounded-xl overflow-hidden border border-line bg-bg-elevated">
            <Image
              src="/media/product/pixel-display.jpg"
              alt="Close-up of the pixel-matrix display on the PATCH panel"
              width={800}
              height={800}
              className="w-full h-auto"
              sizes="260px"
            />
          </div>
        </div>

        <div ref={rightRef} className="md:justify-self-start">
          <p className="font-mono-label text-[11px] text-ink-faint mb-4">
            24×12 readout shows
          </p>
          <ul className="space-y-2.5">
            {READOUT.map((item) => (
              <li
                key={item}
                className="text-[14px] text-ink-dim flex items-center gap-3 justify-center md:justify-start"
              >
                <span className="w-1 h-1 rounded-full bg-amber shrink-0" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
