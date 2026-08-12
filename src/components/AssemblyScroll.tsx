"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const STAGES = [
  { at: 0, label: "Milled aluminum panel" },
  { at: 0.24, label: "Switch array, seated by hand" },
  { at: 0.5, label: "Walnut base, fitted" },
  { at: 0.76, label: "Patch ports, wired" },
  { at: 0.94, label: "Assembled. Ready to patch." },
];

export default function AssemblyScroll() {
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const barRef = useRef<HTMLDivElement | null>(null);
  const [activeStage, setActiveStage] = useState(0);
  const [ready, setReady] = useState(false);
  const [shouldLoad, setShouldLoad] = useState(false);

  // This section sits well down the page — don't make every visitor's
  // first load pay for a 2.5MB video download. Start fetching it only
  // once the section is getting close, not the moment the page opens.
  // This is independent of the pin/scrub setup below: the scroll
  // geometry has to exist immediately (before the section is anywhere
  // near the viewport), or every section after it renders at the wrong
  // scroll offset.
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShouldLoad(true);
          observer.disconnect();
        }
      },
      { rootMargin: "150% 0px" }
    );
    observer.observe(section);

    return () => observer.disconnect();
  }, []);

  // Pin + scroll-scrub: must be set up on mount regardless of video
  // load state, since it defines this section's height in the page.
  useEffect(() => {
    const section = sectionRef.current;
    const video = videoRef.current;
    if (!section || !video) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      const st = ScrollTrigger.create({
        trigger: section,
        start: "top top",
        end: "+=280%",
        pin: true,
        scrub: 0.4,
        onUpdate: (self) => {
          const duration = video.duration;
          if (duration && !Number.isNaN(duration)) {
            video.currentTime = self.progress * duration;
          }
          if (barRef.current) {
            barRef.current.style.transform = `scaleX(${self.progress})`;
          }
          const stageIdx = STAGES.reduce(
            (acc, stage, i) => (self.progress >= stage.at ? i : acc),
            0
          );
          setActiveStage(stageIdx);
        },
      });

      return () => st.kill();
    }, section);

    return () => ctx.revert();
  }, []);

  // Actually start fetching + (for reduced-motion) playing the video
  // once shouldLoad flips true.
  useEffect(() => {
    const video = videoRef.current;
    if (!video || !shouldLoad) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const onLoaded = () => setReady(true);
    video.addEventListener("loadedmetadata", onLoaded);
    video.load();

    if (prefersReduced) {
      video.autoplay = true;
      video.loop = true;
      video.play().catch(() => {});
    }

    return () => video.removeEventListener("loadedmetadata", onLoaded);
  }, [shouldLoad]);

  return (
    <section
      ref={sectionRef}
      className="relative h-[100svh] overflow-hidden bg-bg-sunken border-t border-line"
    >
      <div className="absolute inset-0 flex items-center justify-center">
        <video
          ref={videoRef}
          className={`h-full w-full object-cover transition-opacity duration-700 ${
            ready ? "opacity-100" : "opacity-0"
          }`}
          muted
          playsInline
          preload="none"
        >
          {shouldLoad && (
            <source src="/media/assembly.mp4" type="video/mp4" />
          )}
        </video>
        <div className="absolute inset-0 bg-gradient-to-t from-bg-sunken via-transparent to-bg-sunken/60" />
        <div className="absolute inset-0 bg-gradient-to-r from-bg-sunken/70 via-transparent to-bg-sunken/40" />
      </div>

      <div className="relative z-10 h-full flex flex-col justify-between max-w-[1400px] mx-auto px-6 md:px-10 py-10 md:py-14">
        <div className="flex items-center justify-between">
          <span className="eyebrow">Assembly</span>
          <span className="index-mark">
            {String(activeStage + 1).padStart(2, "0")} /{" "}
            {String(STAGES.length).padStart(2, "0")}
          </span>
        </div>

        <div>
          <h2 className="font-display text-[10vw] md:text-[4.4vw] leading-[1.02] tracking-[-0.01em] text-ink text-balance max-w-3xl min-h-[1.2em]">
            {STAGES[activeStage].label}
          </h2>
          <p className="mt-4 max-w-md text-[14px] md:text-[15px] text-ink-dim">
            Scroll to build one, piece by piece — the same order it leaves
            the bench.
          </p>

          <div className="mt-8 h-px w-full max-w-lg bg-line relative overflow-hidden">
            <div
              ref={barRef}
              className="absolute inset-y-0 left-0 w-full bg-amber origin-left"
              style={{ transform: "scaleX(0)" }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
