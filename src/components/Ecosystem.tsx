"use client";

import { useState } from "react";
import { ecosystemHotspots } from "@/lib/data";
import ScrollReveal from "./ScrollReveal";

export default function Ecosystem() {
  const [activeId, setActiveId] = useState<number | null>(1);
  const active = ecosystemHotspots.find((h) => h.id === activeId);

  return (
    <section
      id="residents-section"
      className="relative overflow-hidden bg-forest-dark py-24 sm:py-28"
    >
      <div className="absolute inset-0 opacity-20">
        <div className="absolute -left-20 top-0 h-[600px] w-[600px] rounded-full bg-forest-sage/30 blur-3xl" />
        <div className="absolute -right-20 bottom-0 h-[500px] w-[500px] rounded-full bg-forest/40 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-site px-5 sm:px-[50px]">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <ScrollReveal direction="left">
            <h2 className="font-display text-[60px] leading-[0.95] text-white sm:text-[100px] lg:text-[140px]">
              MORE
              <br />
              TREES
              <br />
              THAN
              <br />
              RESIDENTS
            </h2>
            <p className="mt-8 max-w-md text-lg text-white/80">
              Ghaf Woods is rich in its greenery where residents play a small
              part in a big ecosystem.
            </p>
          </ScrollReveal>

          <ScrollReveal direction="right" delay={0.2}>
            <div className="relative mx-auto aspect-square w-full max-w-[500px]">
              {/* Animated blobs */}
              <div className="blob blob-1 absolute left-[15%] top-[20%] h-32 w-32 rounded-full bg-forest-sage/40 sm:h-40 sm:w-40" />
              <div className="blob blob-2 absolute right-[10%] top-[35%] h-28 w-28 rounded-full bg-forest/50 sm:h-36 sm:w-36" />
              <div className="blob blob-3 absolute bottom-[25%] left-[25%] h-24 w-24 rounded-full bg-forest-sage/30 sm:h-32 sm:w-32" />
              <div className="blob blob-4 absolute bottom-[15%] right-[20%] h-36 w-36 rounded-full bg-forest/40 sm:h-44 sm:w-44" />

              {/* Hotspot pins */}
              {ecosystemHotspots.map((spot) => (
                <button
                  key={spot.id}
                  className="group absolute -translate-x-1/2 -translate-y-1/2"
                  style={{ left: `${spot.x}%`, top: `${spot.y}%` }}
                  onClick={() => setActiveId(spot.id)}
                  onMouseEnter={() => setActiveId(spot.id)}
                >
                  <div
                    className={`h-3 w-3 rounded-full border-2 transition-all duration-300 sm:h-4 sm:w-4 ${
                      activeId === spot.id
                        ? "scale-150 border-forest-sage bg-forest-sage"
                        : "border-white/60 bg-white/20 group-hover:border-forest-sage"
                    }`}
                  />
                </button>
              ))}
            </div>

            {active && (
              <div className="mt-8 border-t border-white/20 pt-6 transition-all">
                <h3 className="text-sm font-medium uppercase tracking-[2px] text-forest-sage">
                  {active.label}
                </h3>
                <p className="mt-3 text-base text-white/80">
                  {active.description}
                </p>
              </div>
            )}
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
