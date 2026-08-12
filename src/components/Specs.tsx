"use client";

import Image from "./ProductImage";
import { useReveal } from "./useReveal";

const SPECS: [string, string][] = [
  ["Panel", "Brushed aluminum, dark walnut base"],
  ["Switches", "8 programmable toggles + 1 master kill"],
  ["Display", "24×12 monochrome pixel-matrix"],
  ["Ports", "2× patch jacks (A/B routing), USB-C"],
  ["Connectivity", "Wi-Fi, Bluetooth, USB Virtual LAN, MQTT"],
  ["Smart home", "Matter, Home Assistant"],
  ["Firmware", "Open-source, GPLv2, self-hostable"],
  ["Modularity", "2 / 4 / 8-switch panel blocks"],
  ["Power", "USB-C, 10-hour internal battery"],
];

export default function Specs() {
  const headRef = useReveal<HTMLDivElement>({ y: 24 });
  const imgRef = useReveal<HTMLDivElement>({ y: 30, delay: 0.1 });
  const gridRef = useReveal<HTMLDivElement>({ y: 20, delay: 0.15 });

  return (
    <section
      id="specs"
      className="theme-light relative py-24 md:py-32 border-t border-line bg-bg"
    >
      <div className="max-w-[1400px] mx-auto px-6 md:px-10">
        <div
          ref={headRef}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14"
        >
          <div>
            <span className="eyebrow mb-6">Tech specs</span>
            <h2 className="font-display text-[10vw] md:text-[3.6vw] leading-[1.05] text-ink text-balance max-w-xl">
              Built to last on a desk, not in a drawer.
            </h2>
          </div>
        </div>

        <div
          ref={imgRef}
          className="rounded-2xl overflow-hidden border border-line mb-14 md:mb-20"
        >
          <Image
            src="/media/product/top-down.jpg"
            alt="PATCH switchboard, top-down view"
            width={1536}
            height={1024}
            className="w-full h-auto"
            sizes="100vw"
          />
        </div>

        <div
          ref={gridRef}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-line rounded-2xl overflow-hidden border border-line"
        >
          {SPECS.map(([label, value]) => (
            <div key={label} className="bg-bg p-6 md:p-7">
              <p className="font-mono-label text-[10px] text-ink-faint mb-3">
                {label}
              </p>
              <p className="text-[15px] text-ink leading-snug">{value}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
