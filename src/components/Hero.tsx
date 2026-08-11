"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

export default function Hero() {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    // Nonessential background loop: stop decoding once it scrolls out of
    // view instead of playing indefinitely off-screen.
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          video.play().catch(() => {});
        } else {
          video.pause();
        }
      },
      { threshold: 0 }
    );
    observer.observe(video);

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      tl.fromTo(
        ".hero-eyebrow",
        { opacity: 0, y: 16 },
        { opacity: 1, y: 0, duration: 0.7 },
        0.15
      )
        .fromTo(
          ".hero-line",
          { opacity: 0, y: 60 },
          { opacity: 1, y: 0, duration: 1.1, stagger: 0.1 },
          0.3
        )
        .fromTo(
          ".hero-sub",
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.8 },
          0.8
        )
        .fromTo(
          ".hero-cta",
          { opacity: 0, y: 16 },
          { opacity: 1, y: 0, duration: 0.7, stagger: 0.08 },
          0.95
        )
        .fromTo(
          ".hero-video-wrap",
          { opacity: 0, scale: 1.04 },
          { opacity: 1, scale: 1, duration: 1.4 },
          0.2
        );
    }, rootRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      id="top"
      ref={rootRef}
      className="relative min-h-[100svh] flex flex-col justify-end overflow-hidden bg-bg"
    >
      <div className="hero-video-wrap absolute inset-0">
        <video
          ref={videoRef}
          className="w-full h-full object-cover opacity-70"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
        >
          <source src="/media/hero-video.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-t from-bg via-bg/40 to-bg/70" />
        <div className="absolute inset-0 bg-gradient-to-b from-bg/60 via-transparent to-transparent" />
      </div>

      <div className="relative z-10 max-w-[1400px] w-full mx-auto px-6 md:px-10 pb-16 md:pb-24 pt-40">
        <p className="hero-eyebrow eyebrow mb-7">Introducing Patch</p>
        <h1 className="font-display max-w-4xl text-[15vw] leading-[0.92] md:text-[6.6vw] md:leading-[0.92] font-semibold text-ink text-balance overflow-hidden">
          <span className="block overflow-hidden">
            <span className="hero-line block">Every switch,</span>
          </span>
          <span className="block overflow-hidden">
            <span className="hero-line block text-ink-dim">
              wired by hand.
            </span>
          </span>
        </h1>

        <div className="mt-9 md:mt-11 flex flex-col md:flex-row md:items-end justify-between gap-8">
          <p className="hero-sub max-w-md text-[15px] md:text-[16px] leading-relaxed text-ink-dim">
            A modular desk switchboard for status, focus, and your smart
            home — every toggle programmable, every routine patched by hand.
          </p>

          <div className="flex items-center gap-4">
            <a
              href="#buy"
              className="hero-cta inline-flex items-center justify-center px-7 py-3.5 rounded-full bg-amber text-[#171006] text-[13px] font-medium tracking-wide hover:bg-[#f6b658] transition-colors duration-300"
            >
              Pre-order — $229
            </a>
            <a
              href="#features"
              className="hero-cta inline-flex items-center justify-center px-7 py-3.5 rounded-full border border-line text-ink text-[13px] tracking-wide hover:border-amber hover:text-amber transition-colors duration-300"
            >
              Explore
            </a>
          </div>
        </div>
      </div>

      <div className="hero-cta absolute bottom-8 left-1/2 -translate-x-1/2 z-10 hidden md:flex flex-col items-center gap-2 text-ink-faint">
        <span className="font-mono-label text-[10px]">Scroll</span>
        <span className="w-px h-10 bg-gradient-to-b from-ink-faint to-transparent" />
      </div>
    </section>
  );
}
