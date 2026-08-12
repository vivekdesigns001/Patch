"use client";

import Image from "./ProductImage";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function RoutingFeature() {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const bgRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const root = rootRef.current;
    const bg = bgRef.current;
    if (!root || !bg) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        bg,
        { opacity: 0, scale: 1.15 },
        {
          opacity: 1,
          scale: 1,
          duration: 1.6,
          ease: "power2.out",
          scrollTrigger: { trigger: root, start: "top 85%" },
        }
      );
      gsap.to(bg, {
        scale: 1.08,
        ease: "none",
        scrollTrigger: {
          trigger: root,
          start: "top bottom",
          end: "bottom top",
          scrub: 0.7,
        },
      });
      gsap.fromTo(
        ".rf-text",
        { opacity: 0, y: 26 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          stagger: 0.08,
          ease: "power3.out",
          scrollTrigger: { trigger: root, start: "top 70%" },
        }
      );
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={rootRef}
      className="relative min-h-[85vh] md:min-h-[92vh] flex items-end overflow-hidden border-t border-line"
    >
      <div ref={bgRef} className="absolute inset-0">
        <Image
          src="/media/product/patch-cable.jpg"
          alt="Patch cables connected to jack ports on the PATCH panel"
          fill
          className="object-cover"
          sizes="100vw"
          priority={false}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-bg via-bg/60 to-bg/10" />
        <div className="absolute inset-0 bg-gradient-to-r from-bg/50 via-transparent to-transparent" />
      </div>

      <div className="relative z-10 max-w-[1400px] w-full mx-auto px-6 md:px-10 pb-16 md:pb-20">
        <div className="max-w-xl rounded-2xl border border-line/80 bg-bg/70 backdrop-blur-md p-8 md:p-10">
          <span className="rf-text eyebrow mb-5">Patch routing</span>
          <h2 className="rf-text font-display text-[30px] md:text-[38px] leading-[1.08] text-ink text-balance">
            Wire your own automations.
          </h2>
          <p className="rf-text mt-5 text-[14px] md:text-[15px] leading-relaxed text-ink-dim">
            Two patch jacks let you route one switch&rsquo;s action straight
            into another — pause music when you go DND, dim the lights when
            focus mode starts. No app, no code, just cables.
          </p>
        </div>
      </div>
    </section>
  );
}
