"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function SmoothScroll({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReduced) return;

    // A page loaded directly with a hash (refresh, external link) causes
    // the browser to jump there natively before Lenis/ScrollTrigger exist.
    // Cancel that so the eventual lenis.scrollTo below is the only jump.
    if (window.location.hash) {
      window.scrollTo(0, 0);
    }

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => 1 - Math.pow(1 - t, 3),
      smoothWheel: true,
    });

    lenis.on("scroll", ScrollTrigger.update);

    gsap.ticker.add((time) => {
      lenis.raf(time * 1000);
    });
    gsap.ticker.lagSmoothing(0);

    // Anchor links (nav, footer, hero) default to a native instant hash
    // jump, which fights Lenis and can leave a GSAP ScrollTrigger pin
    // (e.g. the assembly section) stuck mid-transition. Route them
    // through Lenis instead so the pin state stays in sync.
    const onClick = (e: MouseEvent) => {
      const anchor = (e.target as HTMLElement)?.closest?.(
        "a[href^='#']"
      ) as HTMLAnchorElement | null;
      if (!anchor) return;

      const hash = anchor.getAttribute("href");
      if (!hash || hash === "#") return;

      const target = document.querySelector(hash);
      if (!target) return;

      e.preventDefault();
      lenis.scrollTo(target as HTMLElement, { offset: 0 });
      history.pushState(null, "", hash);
    };

    document.addEventListener("click", onClick);

    if (window.location.hash) {
      const target = document.querySelector(window.location.hash);
      if (target) {
        // Let layout (fonts, images) settle before measuring scroll targets.
        requestAnimationFrame(() => {
          ScrollTrigger.refresh();
          lenis.scrollTo(target as HTMLElement, { offset: 0, immediate: true });
        });
      }
    }

    return () => {
      document.removeEventListener("click", onClick);
      lenis.destroy();
      gsap.ticker.remove((time) => {
        lenis.raf(time * 1000);
      });
    };
  }, []);

  return <>{children}</>;
}
