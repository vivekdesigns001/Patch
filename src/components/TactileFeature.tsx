"use client";

import Image from "./ProductImage";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function TactileFeature() {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const imgRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const root = rootRef.current;
    const img = imgRef.current;
    if (!root || !img) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".tf-text",
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: "power3.out",
          stagger: 0.08,
          scrollTrigger: { trigger: root, start: "top 78%" },
        }
      );
      gsap.fromTo(
        img,
        { opacity: 0, scale: 1.08, rotate: -2 },
        {
          opacity: 1,
          scale: 1,
          rotate: 0,
          duration: 1.3,
          ease: "power3.out",
          scrollTrigger: { trigger: root, start: "top 80%" },
        }
      );
      gsap.to(img, {
        y: -40,
        ease: "none",
        scrollTrigger: {
          trigger: root,
          start: "top bottom",
          end: "bottom top",
          scrub: 0.6,
        },
      });
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="features"
      ref={rootRef}
      className="relative py-24 md:py-32 border-t border-line overflow-hidden"
    >
      <span
        aria-hidden
        className="font-display absolute -left-4 md:left-4 top-10 text-[30vw] md:text-[16vw] leading-none text-ink/[0.03] select-none pointer-events-none"
      >
        01
      </span>

      <div className="relative max-w-[1400px] mx-auto px-6 md:px-10 grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-6 items-center">
        <div className="md:col-span-5 md:col-start-1 order-2 md:order-1">
          <span className="tf-text eyebrow mb-6">Tactile control</span>
          <h2 className="tf-text font-display text-[38px] md:text-[3.2vw] leading-[1.02] text-ink text-balance">
            Flip a switch.
            <br />
            <span className="text-ink-dim">Mean it.</span>
          </h2>
          <p className="tf-text mt-6 text-[15px] md:text-[16px] leading-relaxed text-ink-dim max-w-sm">
            Eight chunky toggles, each mapped to a routine — status, focus,
            lights, alerts. No screen to unlock, no app to open. Just a
            satisfying, physical click.
          </p>
          <div className="tf-text mt-8 flex items-center gap-3 font-mono-label text-[11px] text-ink-faint">
            <span className="w-2 h-2 rounded-full bg-amber" />
            8× programmable toggles
          </div>
        </div>

        <div className="md:col-span-7 md:col-start-6 order-1 md:order-2">
          <div
            ref={imgRef}
            className="relative rounded-2xl overflow-hidden border border-line bg-bg-elevated shadow-[0_40px_100px_-30px_rgba(0,0,0,0.6)]"
          >
            <Image
              src="/media/product/switch-macro.jpg"
              alt="Close-up of a single toggle switch on the PATCH panel"
              width={1536}
              height={1024}
              className="w-full h-auto object-cover"
              sizes="(max-width: 768px) 100vw, 60vw"
              priority={false}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
