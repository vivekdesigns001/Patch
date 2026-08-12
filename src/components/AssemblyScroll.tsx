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

  // Scroll progress is written here by ScrollTrigger and read by a
  // requestAnimationFrame loop. Seeking a video is far more expensive
  // than a scroll event fires, so writing `currentTime` directly inside
  // onUpdate queues seeks faster than the decoder can retire them —
  // which is exactly what makes a scrubbed video look glitchy. One seek
  // per frame, targeting the latest known position, stays smooth.
  const progressRef = useRef(0);
  const seekingRef = useRef(false);

  const [activeStage, setActiveStage] = useState(0);
  const [ready, setReady] = useState(false);
  const [shouldLoad, setShouldLoad] = useState(false);

  // Start fetching well before the section arrives so it is buffered by
  // the time it is scrolled into. A seek into an unbuffered region is
  // the other half of the glitchiness.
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
      { rootMargin: "400% 0px" }
    );
    observer.observe(section);

    return () => observer.disconnect();
  }, []);

  // Pin + scrub. Set up on mount regardless of video state, since this
  // defines the section's height in the page; if it were deferred, every
  // section below would sit at the wrong scroll offset until it ran.
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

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
        pinSpacing: true,
        anticipatePin: 1,
        scrub: 0.6,
        onUpdate: (self) => {
          progressRef.current = self.progress;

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

  // Fetch the video once it is close, and only mark it ready once there
  // is enough buffered to seek through without stalling.
  useEffect(() => {
    const video = videoRef.current;
    if (!video || !shouldLoad) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const onReady = () => setReady(true);
    video.addEventListener("loadeddata", onReady);
    video.addEventListener("canplaythrough", onReady);
    video.load();

    if (prefersReduced) {
      video.autoplay = true;
      video.loop = true;
      video.play().catch(() => {});
    }

    return () => {
      video.removeEventListener("loadeddata", onReady);
      video.removeEventListener("canplaythrough", onReady);
    };
  }, [shouldLoad]);

  // One seek per animation frame, and never a second seek while the
  // previous one is still resolving.
  useEffect(() => {
    if (!ready) return;
    const video = videoRef.current;
    if (!video) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    let frame = 0;

    const onSeeked = () => {
      seekingRef.current = false;
    };
    video.addEventListener("seeked", onSeeked);

    const tick = () => {
      frame = requestAnimationFrame(tick);

      const duration = video.duration;
      if (!duration || Number.isNaN(duration)) return;
      if (seekingRef.current) return;

      const target = progressRef.current * duration;
      // Sub-frame differences are invisible but still cost a full seek.
      if (Math.abs(target - video.currentTime) < 1 / 30) return;

      seekingRef.current = true;
      if (typeof video.fastSeek === "function") {
        video.fastSeek(target);
        // fastSeek does not reliably emit "seeked" in every engine.
        seekingRef.current = false;
      } else {
        video.currentTime = target;
      }
    };

    frame = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(frame);
      video.removeEventListener("seeked", onSeeked);
    };
  }, [ready]);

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
          preload="auto"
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
