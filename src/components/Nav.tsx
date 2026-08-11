"use client";

import { useEffect, useState } from "react";

const LINKS = [
  { href: "#features", label: "Features" },
  { href: "#patch-link", label: "PatchLink" },
  { href: "#specs", label: "Specs" },
  { href: "#buy", label: "Buy" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-colors duration-500 ${
        scrolled ? "bg-bg/80 backdrop-blur-md border-b border-line" : ""
      }`}
    >
      <nav className="max-w-[1400px] mx-auto flex items-center justify-between px-6 md:px-10 h-16 md:h-20">
        <a href="#top" className="flex items-center gap-2 group">
          <span className="font-display text-[19px] tracking-[0.02em] text-ink">
            Patch
          </span>
          <span className="text-[9px] text-amber tracking-widest align-super">®</span>
        </a>

        <ul className="hidden md:flex items-center gap-9">
          {LINKS.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="font-mono-label text-[11px] text-ink-dim hover:text-ink transition-colors duration-300"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <a
          href="#buy"
          className="font-mono-label text-[11px] px-5 py-2.5 rounded-full border border-line text-ink hover:border-amber hover:text-amber transition-colors duration-300"
        >
          Pre-order
        </a>
      </nav>
    </header>
  );
}
