"use client";

import Image from "./ProductImage";
import { useReveal } from "./useReveal";

const STATS = [
  { n: "2", label: "Starter block", body: "Lights and fan. The smallest patch." },
  { n: "4", label: "Desk block", body: "Monitor, laptop, screen, alerts." },
  { n: "8", label: "Full board", body: "Every routine you run, one panel." },
];

export default function ModularFeature() {
  const introRef = useReveal<HTMLDivElement>({ y: 26 });
  const imgRef = useReveal<HTMLDivElement>({ y: 40, delay: 0.1 });
  const statsRef = useReveal<HTMLDivElement>({ y: 24, delay: 0.15 });

  return (
    <section
      id="patch-link"
      className="relative py-24 md:py-32 border-t border-line bg-bg-elevated"
    >
      <div className="max-w-[1400px] mx-auto px-6 md:px-10">
        <div
          ref={introRef}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14 md:mb-20"
        >
          <div>
            <span className="eyebrow mb-6">PatchLink · Modular</span>
            <h2 className="font-display text-[10vw] md:text-[3.6vw] leading-[1.05] text-ink text-balance max-w-2xl">
              Grows with your desk.
            </h2>
          </div>
          <p className="text-[14px] md:text-[15px] leading-relaxed text-ink-dim max-w-sm">
            Snap together 2, 4, or 8-switch blocks over the PatchLink
            connector — every module shares the same panel language.
          </p>
        </div>

        <div
          ref={imgRef}
          className="rounded-2xl overflow-hidden border border-line"
        >
          <Image
            src="/media/product/modular.jpg"
            alt="Three modular PATCH panel blocks connected together on a desk"
            width={1536}
            height={1024}
            className="w-full h-auto"
            sizes="100vw"
          />
        </div>

        <div
          ref={statsRef}
          className="mt-14 md:mt-20 grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-6"
        >
          {STATS.map((s) => (
            <div
              key={s.n}
              className="flex items-baseline gap-5 md:flex-col md:items-start md:gap-3 border-t border-line pt-6"
            >
              <span className="font-display text-[15vw] leading-none md:text-[64px] text-amber">
                {s.n}
              </span>
              <div>
                <p className="font-mono-label text-[11px] text-ink-faint mb-1.5">
                  {s.label}
                </p>
                <p className="text-[14px] text-ink-dim leading-relaxed max-w-[22ch]">
                  {s.body}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
