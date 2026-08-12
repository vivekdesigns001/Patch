"use client";

import Image from "./ProductImage";
import { useReveal } from "./useReveal";

const CHIPS = ["Wi-Fi — off", "Bluetooth — off", "Cloud sync — off"];

export default function MasterSwitchFeature() {
  const textRef = useReveal<HTMLDivElement>({ y: 26 });
  const imgRef = useReveal<HTMLDivElement>({ y: 34, delay: 0.1 });

  return (
    <section className="theme-light relative py-24 md:py-32 border-t border-line bg-bg">
      <div className="max-w-[1400px] mx-auto px-6 md:px-10 grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16 items-center">
        <div ref={textRef}>
          <span className="eyebrow mb-6">Master switch</span>
          <h2 className="font-display text-[38px] md:text-[3.4vw] leading-[1.08] text-ink text-balance">
            One flip.
            <br />
            <span className="text-red">Fully offline.</span>
          </h2>
          <p className="mt-6 text-[15px] md:text-[16px] leading-relaxed text-ink-dim max-w-md">
            The red master switch kills every connection instantly. For when
            &ldquo;busy&rdquo; needs to mean it, no exceptions.
          </p>

          <ul className="mt-8 flex flex-wrap gap-3">
            {CHIPS.map((chip) => (
              <li
                key={chip}
                className="font-mono-label text-[10px] text-ink-dim border border-line rounded-full px-3.5 py-2 flex items-center gap-2"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-red shrink-0" />
                {chip}
              </li>
            ))}
          </ul>
        </div>

        <div ref={imgRef} className="relative">
          <div className="absolute -inset-8 -z-10 rounded-full blur-[90px] bg-red/[0.08]" />
          <div className="rounded-2xl overflow-hidden border border-line shadow-[0_30px_80px_-30px_rgba(24,20,15,0.25)]">
            <Image
              src="/media/product/master-switch.jpg"
              alt="Close-up of the red master kill switch on the PATCH panel"
              width={1536}
              height={1024}
              className="w-full h-auto object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
