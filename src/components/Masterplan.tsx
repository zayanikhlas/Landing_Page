"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import LeaderLine from "./LeaderLine";
import {
  MASTERPLAN_ASPECT,
  MASTERPLAN_HEIGHT,
  MASTERPLAN_WIDTH,
  neighbourhoodLabels,
  OVERLAY_IMAGES,
  type NeighbourhoodId,
} from "@/lib/masterplan";

function getContainerWidth(): number {
  if (typeof window === "undefined") return 1441;
  const sw = window.screen.width;
  if (sw <= 768) return 768;
  if (sw <= 1024) return 1024;
  if (sw <= 1280) return 1280;
  return Math.max(window.innerWidth, 1441);
}

export default function Masterplan() {
  const [containerWidth, setContainerWidth] = useState(1441);
  const [hovered, setHovered] = useState<NeighbourhoodId | "">("");
  const [activeTab, setActiveTab] = useState<"Neighborhoods" | "Amenities">(
    "Neighborhoods"
  );
  const [mounted, setMounted] = useState(false);

  const updateWidth = useCallback(() => {
    setContainerWidth(getContainerWidth());
    if (window.innerWidth >= 1024) {
      setActiveTab("Neighborhoods");
    }
  }, []);

  useEffect(() => {
    setMounted(true);
    updateWidth();
    window.addEventListener("resize", updateWidth);
    return () => window.removeEventListener("resize", updateWidth);
  }, [updateWidth]);

  const containerHeight = containerWidth * MASTERPLAN_ASPECT;
  const overlayUrl = hovered ? OVERLAY_IMAGES[hovered] : "";

  return (
    <section id="masterplan" className="relative bg-black pb-16">
      <div
        className="mp-container relative mx-auto flex max-h-[810px] items-center"
        style={{ height: `${containerHeight}px` }}
      >
        <div
          className="relative mx-auto h-full"
          style={{ width: `${containerWidth}px` }}
        >
          {/* Layer 1: Clean base image */}
          <Image
            src="/masterplan/masterplan.jpg"
            alt="Ghaf Woods masterplan"
            width={containerWidth}
            height={containerHeight}
            className="absolute left-0 top-0 h-full w-full object-cover brightness-[0.7]"
            priority
            draggable={false}
          />

          {/* Layer 2: Building-group highlight PNG */}
          <div
            className={`overlayCover pointer-events-none absolute left-0 top-0 z-[1] h-full w-full bg-contain bg-center bg-no-repeat transition-opacity duration-300 sm:bg-black/20 ${
              activeTab === "Neighborhoods" ? "block" : "hidden"
            }`}
            style={{
              backgroundImage: overlayUrl ? `url('${overlayUrl}')` : undefined,
              opacity: overlayUrl ? 1 : 0,
            }}
          />

          {/* Layer 3: HTML labels — always visible */}
          {activeTab === "Neighborhoods" && (
            <div className="pointer-events-none absolute inset-0 z-[2]">
              {neighbourhoodLabels.map((label) => (
                <div
                  key={label.id}
                  className="absolute z-[1] flex flex-col items-center"
                  style={{
                    top: label.top,
                    left: label.left,
                    width: label.width,
                  }}
                >
                  <h2
                    className="whitespace-nowrap text-center font-display text-3xl text-white md:text-4xl lg:text-5xl"
                    style={
                      label.h2Offset
                        ? {
                            marginLeft: label.h2Offset.marginLeft,
                            marginBottom: label.h2Offset.marginBottom,
                          }
                        : undefined
                    }
                  >
                    {label.name}
                  </h2>
                  <LeaderLine
                    direction={label.lineDirection}
                    length={label.lineLength}
                  />
                  <Link
                    href={label.href}
                    className={`pointer-events-auto font-display z-10 w-fit bg-[#314d2d] px-3 py-2 text-white transition-opacity md:text-xl ${
                      hovered === label.id ? "opacity-100" : "opacity-0"
                    }`}
                    style={{
                      marginTop: label.ctaOffset.marginTop,
                      marginLeft: label.ctaOffset.marginLeft,
                    }}
                  >
                    Learn More
                  </Link>
                </div>
              ))}

              {hovered === "capria" && (
                <>
                  <div
                    className="pointer-events-none absolute z-[1] rounded bg-[#C7D3C1] px-2 py-[5px] text-xs text-[#314D2D]"
                    style={{ left: "52%", top: "30%" }}
                  >
                    Capria East
                  </div>
                  <div
                    className="pointer-events-none absolute z-[1] rounded bg-[#C7D3C1] px-2 py-[5px] text-xs text-[#314D2D]"
                    style={{ left: "24%", top: "36%" }}
                  >
                    Capria West
                  </div>
                </>
              )}
            </div>
          )}

          {/* Layer 4: Polygon hit areas */}
          {mounted && activeTab === "Neighborhoods" && (
            <svg
              className="absolute left-0 top-0 z-[3] h-full w-full"
              viewBox={`0 0 ${MASTERPLAN_WIDTH} ${MASTERPLAN_HEIGHT}`}
              preserveAspectRatio="none"
              style={{ width: `${containerWidth}px`, height: "100%" }}
            >
              {neighbourhoodLabels.map((label) => (
                <polygon
                  key={label.id}
                  points={label.polygonPoints}
                  fill="rgba(0,0,0,0.01)"
                  stroke="transparent"
                  className="cursor-pointer"
                  onMouseEnter={() => setHovered(label.id)}
                  onMouseLeave={() => setHovered("")}
                />
              ))}
            </svg>
          )}
        </div>

        {/* Tab toggler */}
        <div
          className={`buttons-container toggler-masterplan absolute bottom-[-37.5px] left-0 right-0 z-10 mx-auto flex w-[363px] justify-center rounded-[40px] bg-[#314D2D] p-2 lg:w-[664px] lg:p-2.5 ${activeTab}`}
        >
          <div className="relative flex w-full justify-center">
            <button
              type="button"
              className={`z-10 flex w-1/2 flex-col items-center justify-center rounded-[40px] px-[35px] py-2.5 text-sm uppercase tracking-[1px] text-white transition-all lg:py-3 ${
                activeTab === "Neighborhoods" ? "active-master" : ""
              }`}
              onClick={() => setActiveTab("Neighborhoods")}
            >
              <span className="font-semibold">Neighbourhoods</span>
            </button>
            <button
              type="button"
              className={`z-10 flex w-1/2 flex-col items-center justify-center rounded-[40px] px-[35px] py-2.5 text-sm uppercase tracking-[1px] text-white transition-all lg:py-3 ${
                activeTab === "Amenities" ? "active-master" : ""
              }`}
              onClick={() => setActiveTab("Amenities")}
            >
              <span className="font-semibold">Amenities</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
