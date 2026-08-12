"use client";

import Image from "./ProductImage";
import { useReveal } from "./useReveal";

export default function Finishes() {
  const ref = useReveal<HTMLDivElement>({ y: 30 });

  return (
    <section className="relative py-20 md:py-32 border-t border-line">
      <div className="max-w-[1400px] mx-auto px-6 md:px-10">
        <div className="text-center mb-14 max-w-xl mx-auto">
          <span className="eyebrow mb-5 md:justify-center">Two finishes</span>
          <h2 className="font-display text-[34px] md:text-[44px] leading-[1.05] text-ink text-balance">
            Steel or slate. <span className="text-ink-dim">Same click.</span>
          </h2>
        </div>

        <div ref={ref} className="rounded-2xl overflow-hidden border border-line">
          <Image
            src="/media/product/color-variants.jpg"
            alt="PATCH in brushed aluminum and matte black finishes"
            width={1536}
            height={1024}
            className="w-full h-auto"
            sizes="100vw"
          />
        </div>
      </div>
    </section>
  );
}
