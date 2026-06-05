"use client";

import Image from "next/image";
import { useState } from "react";
import { amenities } from "@/lib/data";
import ScrollReveal from "./ScrollReveal";

export default function Amenities() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section className="bg-white py-24 sm:py-28">
      <div className="mx-auto max-w-site px-5 sm:px-[50px]">
        <ScrollReveal className="mb-16">
          <h2 className="section-heading">Our Amenities</h2>
          <p className="mt-6 max-w-text text-base text-ink/80 sm:text-lg">
            From fitness and cuisines to spaces designed for resident wellbeing,
            Ghaf Woods offers amenities that enrich every aspect of forest
            living.
          </p>
        </ScrollReveal>

        <div className="hidden gap-12 lg:grid lg:grid-cols-2">
          <div>
            {amenities.map((item, i) => (
              <button
                key={item.name}
                id={`accordion-header-${i}`}
                aria-expanded={activeIndex === i}
                aria-controls={`accordion-panel-${i}`}
                className={`w-full border-t border-forest py-6 text-left transition-colors ${
                  activeIndex === i ? "text-forest" : "text-ink/60"
                }`}
                onClick={() => setActiveIndex(i)}
              >
                <h3 className="font-display text-2xl sm:text-3xl">
                  {item.name}
                </h3>
                {activeIndex === i && (
                  <p
                    id={`accordion-panel-${i}`}
                    className="mt-3 text-base text-ink/70"
                  >
                    {item.description}
                  </p>
                )}
              </button>
            ))}
            <div className="border-t border-forest" />
          </div>

          <div className="relative aspect-[4/3] overflow-hidden">
            <Image
              src={amenities[activeIndex].image}
              alt={amenities[activeIndex].name}
              fill
              className="object-cover transition-opacity duration-500"
              sizes="50vw"
            />
          </div>
        </div>

        {/* Mobile accordion */}
        <div className="space-y-4 lg:hidden">
          {amenities.map((item, i) => (
            <div key={item.name} className="border-t border-forest">
              <button
                className="w-full py-4 text-left"
                onClick={() => setActiveIndex(i)}
              >
                <h3 className="font-display text-xl">{item.name}</h3>
              </button>
              {activeIndex === i && (
                <div className="pb-6">
                  <p className="text-sm text-ink/70">{item.description}</p>
                  <div className="relative mt-4 aspect-[16/10] overflow-hidden">
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      className="object-cover"
                      sizes="100vw"
                    />
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
