"use client";

import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import { interiorImages, interiorTypes } from "@/lib/data";
import ScrollReveal from "./ScrollReveal";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

export default function InteriorCarousel() {
  return (
    <section id="carousel-main" className="bg-white pb-24 pt-32">
      <div className="mx-auto max-w-site px-5 sm:px-[50px]">
        <ScrollReveal className="mb-12 text-center">
          <h2 className="section-heading">Interior Finishes</h2>
          <p className="mt-4 text-base text-ink/70">
            Six curated interior palettes inspired by nature
          </p>
        </ScrollReveal>
      </div>

      <Swiper
        modules={[Navigation, Pagination]}
        navigation
        pagination={{ clickable: true }}
        slidesPerView={1}
        breakpoints={{
          768: { slidesPerView: 2, spaceBetween: 20 },
          1024: { slidesPerView: 3, spaceBetween: 30 },
        }}
        className="px-5 sm:px-[50px]"
      >
        {interiorImages.map((img, i) => (
          <SwiperSlide key={i}>
            <div className="group relative aspect-[3/4] overflow-hidden">
              <Image
                src={img}
                alt={interiorTypes[i] || `Interior ${i + 1}`}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
                sizes="(max-width: 768px) 100vw, 33vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              <div className="absolute bottom-6 left-6">
                <span className="font-display text-2xl text-white sm:text-3xl">
                  {interiorTypes[i]}
                </span>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}
