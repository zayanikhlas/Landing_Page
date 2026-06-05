import Image from "next/image";
import { CDN } from "@/lib/data";
import ScrollReveal from "./ScrollReveal";

export default function ExperiencePavilion() {
  return (
    <section className="relative min-h-[100vh] overflow-hidden">
      <Image
        src={`${CDN}/2560x1440.jpg`}
        alt="The Experience Pavilion"
        fill
        className="object-cover"
        sizes="100vw"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-transparent" />

      <div className="absolute -right-10 top-20 h-[300px] w-[300px] rounded-full bg-forest-sage/10 blur-3xl" />

      <div className="relative z-10 mx-auto flex min-h-[100vh] max-w-site items-center px-5 py-24 sm:px-[50px]">
        <ScrollReveal className="max-w-lg">
          <p className="text-sm uppercase tracking-[3px] text-forest-sage">
            The Experience Pavilion
          </p>
          <h2 className="mt-4 font-display text-4xl text-white sm:text-6xl lg:text-7xl">
            Visit Our Experience Centre
          </h2>
          <p className="mt-6 text-base leading-relaxed text-white/80 sm:text-lg">
            Step into the Ghaf Woods Experience Centre — featuring immersive VR
            tours, a detailed masterplan model, and the Materials Café where
            you can explore finishes and textures firsthand.
          </p>
          <a href="#register" className="btn-pill-filled mt-10 border-0">
            Book a Visit
          </a>
        </ScrollReveal>

        <div className="absolute bottom-12 right-12 hidden h-32 w-32 overflow-hidden rounded-full border-2 border-white/30 sm:block lg:h-40 lg:w-40">
          <Image
            src={`${CDN}/small-img.jpeg`}
            alt="Experience centre detail"
            fill
            className="object-cover"
            sizes="160px"
          />
        </div>
      </div>
    </section>
  );
}
