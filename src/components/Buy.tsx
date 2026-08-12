"use client";

import Image from "./ProductImage";
import { useReveal } from "./useReveal";

export default function Buy() {
  const textRef = useReveal<HTMLDivElement>({ y: 26 });
  const imgRef = useReveal<HTMLDivElement>({ y: 34, delay: 0.1 });

  return (
    <section id="buy" className="relative py-24 md:py-36 border-t border-line overflow-hidden">
      <div className="absolute -z-10 w-[700px] h-[700px] rounded-full blur-[160px] bg-amber/10 left-1/2 -translate-x-1/2 top-0" />

      <div className="max-w-[1400px] mx-auto px-6 md:px-10 grid grid-cols-1 md:grid-cols-2 gap-14 items-center">
        <div ref={imgRef} className="rounded-2xl overflow-hidden border border-line">
          <Image
            src="/media/product/packaging.jpg"
            alt="PATCH unboxed, with patch cable and quick start guide"
            width={1536}
            height={1024}
            className="w-full h-auto"
            sizes="(max-width: 768px) 100vw, 50vw"
          />
        </div>

        <div ref={textRef}>
          <span className="eyebrow mb-5">Designed to simplify</span>
          <h2 className="font-display text-[34px] md:text-[48px] leading-[1.05] text-ink text-balance mb-6">
            Reserve yours before the first run ships.
          </h2>
          <p className="text-[15px] md:text-[16px] leading-relaxed text-ink-dim max-w-md mb-10">
            Includes PATCH switchboard, two patch cables, USB-C cable, and
            wall mount. Ships in Steel or Slate. Limited first production
            run.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <a
              href="#"
              className="inline-flex items-center justify-center px-8 py-4 rounded-full bg-amber text-[#171006] text-[13px] font-medium tracking-wide hover:bg-[#f6b658] transition-colors duration-300"
            >
              Pre-order — $229
            </a>
            <a
              href="#specs"
              className="inline-flex items-center justify-center px-8 py-4 rounded-full border border-line text-ink text-[13px] tracking-wide hover:border-amber hover:text-amber transition-colors duration-300"
            >
              View specs
            </a>
          </div>

          <p className="mt-6 text-[12px] text-ink-faint tracking-wide">
            Ships worldwide · 30-day returns · 2-year warranty
          </p>
        </div>
      </div>
    </section>
  );
}
