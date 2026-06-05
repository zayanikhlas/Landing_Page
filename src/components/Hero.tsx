"use client";

import { useEffect, useState } from "react";
import { heroSubtitles } from "@/lib/data";

export default function Hero() {
  const [subtitleIndex, setSubtitleIndex] = useState(0);
  const [subtitleVisible, setSubtitleVisible] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setSubtitleVisible(false);
      setTimeout(() => {
        setSubtitleIndex((i) => (i + 1) % heroSubtitles.length);
        setSubtitleVisible(true);
      }, 500);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative flex min-h-screen items-end overflow-hidden">
      <video
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 h-full w-full object-cover"
        poster="https://d4.maf.ae/images/ghafwoodslibraries/default-album/heroimagedesktop.jpg"
      >
        <source
          src="https://www.ghafwoods.com/home.mp4"
          type="video/mp4"
        />
      </video>

      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-black/20" />

      <div className="relative z-10 mx-auto w-full max-w-site px-5 pb-32 pt-40 sm:px-[50px]">
        <h1 className="hero-text-animate max-w-4xl font-display text-[42px] leading-[1.05] text-white sm:text-[80px] lg:text-[120px]">
          Orchestrated by Nature.
        </h1>
        <p className="mt-4 max-w-2xl font-display text-xl text-white/90 sm:text-2xl lg:text-3xl">
          Ghaf Woods provide a front-row seat to nature&apos;s beauty
        </p>

        <p
          className={`mt-6 max-w-xl text-base text-white/80 transition-opacity duration-500 sm:text-lg ${
            subtitleVisible ? "opacity-100" : "opacity-0"
          }`}
        >
          {heroSubtitles[subtitleIndex]}
        </p>
      </div>

      <a
        href="#sanctuary"
        className="absolute bottom-8 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2 text-white/80"
      >
        <span className="text-xs uppercase tracking-[2px]">Scroll & Explore</span>
        <svg
          className="scroll-bounce h-6 w-6"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.5}
            d="M19 9l-7 7-7-7"
          />
        </svg>
      </a>
    </section>
  );
}
