"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

export default function Preloader() {
  const overlayRef = useRef<HTMLDivElement | null>(null);
  const [pct, setPct] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    document.documentElement.classList.add("preloading");

    const counter = { value: 0 };
    // Climb toward 90% on a believable curve — real completion (window
    // "load", or the timeout safety net below) snaps it the rest of the
    // way. Keeps the bar moving even if the network is briefly idle.
    const climb = gsap.to(counter, {
      value: 90,
      duration: prefersReduced ? 0 : 3.2,
      ease: "power1.out",
      onUpdate: () => setPct(Math.round(counter.value)),
    });

    const finish = () => {
      climb.kill();
      gsap.to(counter, {
        value: 100,
        duration: prefersReduced ? 0 : 0.5,
        ease: "power2.out",
        onUpdate: () => setPct(Math.round(counter.value)),
        onComplete: () => setDone(true),
      });
    };

    if (document.readyState === "complete") {
      finish();
    } else {
      window.addEventListener("load", finish);
    }

    // Safety net: never let a slow/stalled resource strand the visitor
    // behind the loader indefinitely.
    const fallback = window.setTimeout(finish, 6000);

    return () => {
      window.removeEventListener("load", finish);
      window.clearTimeout(fallback);
      climb.kill();
    };
  }, []);

  useEffect(() => {
    if (!done) return;
    const overlay = overlayRef.current;
    if (!overlay) return;

    document.documentElement.classList.remove("preloading");

    gsap.to(overlay, {
      opacity: 0,
      duration: 0.6,
      delay: 0.15,
      ease: "power2.out",
      onComplete: () => {
        overlay.style.display = "none";
      },
    });
  }, [done]);

  return (
    <div
      ref={overlayRef}
      className="fixed inset-0 z-[500] bg-bg flex flex-col items-center justify-center gap-6"
      aria-hidden="true"
    >
      <span className="font-display text-[26px] text-ink">Patch</span>
      <div className="w-40 h-px bg-line relative overflow-hidden">
        <div
          className="absolute inset-y-0 left-0 bg-amber"
          style={{ width: `${pct}%` }}
        />
      </div>
      <span className="text-[12px] text-ink-faint tabular-nums">{pct}%</span>
    </div>
  );
}
