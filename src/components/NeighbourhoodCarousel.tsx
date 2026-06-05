"use client";

import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay, EffectFade } from "swiper/modules";
import { neighbourhoods } from "@/lib/data";

import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/effect-fade";

export default function NeighbourhoodCarousel() {
  return (
    <section className="relative bg-black">
      <Swiper
        modules={[Pagination, Autoplay, EffectFade]}
        effect="fade"
        pagination={{ clickable: true }}
        autoplay={{ delay: 5000, disableOnInteraction: false }}
        loop
        className="h-[80vh] min-h-[500px] sm:h-[90vh]"
      >
        {neighbourhoods.map((n) => (
          <SwiperSlide key={n.slug}>
            <div className="relative h-full w-full">
              <Image
                src={n.image}
                alt={n.name}
                fill
                className="object-cover"
                sizes="100vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />

              <div className="absolute bottom-0 left-0 right-0 px-5 pb-16 sm:px-[50px] sm:pb-24">
                <div className="mx-auto max-w-site">
                  <h2
                    id={n.slug}
                    className="font-display text-[60px] leading-none text-white sm:text-[120px] lg:text-[200px]"
                  >
                    {n.name}
                  </h2>
                  <p className="mt-4 max-w-lg text-base text-white/80 sm:text-lg">
                    {n.description}
                  </p>
                  <a
                    href={`#${n.slug}`}
                    className="mt-8 inline-block text-sm uppercase tracking-[2px] text-white underline underline-offset-8 transition-opacity hover:opacity-70"
                  >
                    View Neighbourhood
                  </a>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}
