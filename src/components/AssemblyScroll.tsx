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

const FRAME_COUNT = 120;
const frameSrc = (i: number) =>
  `/media/assembly/f_${String(i + 1).padStart(3, "0")}.webp`;

// Phones get every second frame: half the bytes and half the decoded
// memory, on the devices least able to spare either. At 60 frames the
// sequence is still smooth across the pinned scroll distance.
const frameIndices = (narrow: boolean) => {
  const step = narrow ? 2 : 1;
  const list: number[] = [];
  for (let i = 0; i < FRAME_COUNT; i += step) list.push(i);
  return list;
};

export default function AssemblyScroll() {
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const barRef = useRef<HTMLDivElement | null>(null);

  // Scroll writes here; a rAF loop reads it and paints. Decoupling the
  // two means scroll events never do image work directly.
  const progressRef = useRef(0);
  const framesRef = useRef<HTMLImageElement[]>([]);
  const decodedRef = useRef<boolean[]>([]);
  const drawnFrameRef = useRef(-1);

  const [activeStage, setActiveStage] = useState(0);
  const [ready, setReady] = useState(false);
  const [shouldLoad, setShouldLoad] = useState(false);

  // Begin preloading well before the section arrives.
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

  // Preload the sequence. Scrubbing a <video> means asking the decoder to
  // seek on every frame, which stutters and — when the browser coalesces
  // seeks — can strand the picture entirely. A decoded image sequence has
  // no decoder in the loop: each scroll position maps to exactly one
  // already-loaded frame, so the result is deterministic and smooth.
  useEffect(() => {
    if (!shouldLoad) return;

    let cancelled = false;
    const indices = frameIndices(window.innerWidth < 768);
    const images = indices.map((i) => {
      const img = new Image();
      img.src = frameSrc(i);
      return img;
    });

    framesRef.current = images;
    decodedRef.current = new Array(images.length).fill(false);

    // Becoming visible must not depend on decode() resolving: browsers
    // defer decoding in a backgrounded tab, and it is absent on older
    // engines. Downloading the first frame is enough to start painting.
    const firstFrameReady = new Promise<void>((resolve) => {
      const first = images[0];
      if (first.complete && first.naturalWidth) resolve();
      else {
        first.addEventListener("load", () => resolve(), { once: true });
        first.addEventListener("error", () => resolve(), { once: true });
      }
    });
    firstFrameReady.then(() => {
      if (!cancelled) setReady(true);
    });

    // Downloading is not enough: browsers decode an image lazily, on the
    // first draw. That first decode costs tens of milliseconds and lands
    // squarely mid-scroll, which is what reads as stutter. Decoding up
    // front — in order, so the opening frames are usable immediately —
    // takes that work off the scroll path entirely.
    (async () => {
      for (let i = 0; i < images.length; i++) {
        if (cancelled) return;
        try {
          await images[i].decode();
          decodedRef.current[i] = true;
        } catch {
          // decode() rejects on a failed load, and is absent on older
          // engines; fall back to whatever the element reports.
          decodedRef.current[i] = images[i].complete && !!images[i].naturalWidth;
        }
        if (i === Math.min(11, images.length - 1) && !cancelled) setReady(true);
      }
      if (!cancelled) setReady(true);
    })();

    return () => {
      cancelled = true;
    };
  }, [shouldLoad]);

  // Pin + scrub. Registered on mount regardless of load state, because
  // this defines the section's height — deferring it would put every
  // section below at the wrong scroll offset.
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
        scrub: 0.5,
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

  // Paint loop: size the canvas to the viewport and draw the frame for
  // the current scroll position, cover-style. Only repaints when the
  // frame index actually changes.
  useEffect(() => {
    if (!ready) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const context = canvas.getContext("2d", { alpha: false });
    if (!context) return;

    let frame = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(canvas.clientWidth * dpr);
      canvas.height = Math.round(canvas.clientHeight * dpr);
      drawnFrameRef.current = -1; // force a repaint at the new size
    };

    const draw = (index: number) => {
      const img = framesRef.current[index];
      if (!img || !img.complete || !img.naturalWidth) return false;

      const cw = canvas.width;
      const ch = canvas.height;
      const scale = Math.max(cw / img.naturalWidth, ch / img.naturalHeight);
      const w = img.naturalWidth * scale;
      const h = img.naturalHeight * scale;

      context.drawImage(img, (cw - w) / 2, (ch - h) / 2, w, h);
      return true;
    };

    const tick = () => {
      frame = requestAnimationFrame(tick);

      const count = framesRef.current.length;
      if (!count) return;

      const index = Math.min(
        count - 1,
        Math.max(0, Math.round(progressRef.current * (count - 1)))
      );
      if (index === drawnFrameRef.current) return;

      // Prefer the nearest earlier frame that is already decoded, so the
      // common path never pays decode cost mid-scroll. If none is decoded
      // yet, fall back to any downloaded frame — a one-off decode hitch
      // beats showing nothing.
      let candidate = index;
      while (candidate >= 0 && !decodedRef.current[candidate]) candidate -= 1;
      if (candidate < 0) {
        candidate = index;
        while (candidate >= 0) {
          const img = framesRef.current[candidate];
          if (img && img.complete && img.naturalWidth) break;
          candidate -= 1;
        }
      }
      if (candidate < 0) return;

      if (draw(candidate)) drawnFrameRef.current = index;
    };

    resize();
    window.addEventListener("resize", resize);
    frame = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
    };
  }, [ready]);

  return (
    <section
      ref={sectionRef}
      className="relative h-[100svh] overflow-hidden bg-bg-sunken border-t border-line"
    >
      <div className="absolute inset-0">
        <canvas
          ref={canvasRef}
          className={`h-full w-full block transition-opacity duration-700 ${
            ready ? "opacity-100" : "opacity-0"
          }`}
        />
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
