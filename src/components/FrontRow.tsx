import Image from "next/image";
import { CDN } from "@/lib/data";
import ScrollReveal from "./ScrollReveal";

export default function FrontRow() {
  return (
    <section className="relative overflow-hidden bg-white py-24 sm:py-28">
      <div className="absolute -right-20 top-0 h-[400px] w-[400px] rounded-full bg-forest/5 blur-3xl" />

      <div className="mx-auto max-w-site px-5 sm:px-[50px]">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <ScrollReveal direction="left">
            <h2 className="section-heading">
              Front-Row Seat To Nature&apos;s Beauty
            </h2>
            <p className="mt-6 text-base leading-relaxed text-ink/80 sm:text-lg">
              At Ghaf Woods, nature and luxury exist in perfect harmony. Every
              residence is designed to frame the forest — offering panoramic
              views, fresh air, and a lifestyle that celebrates the outdoors.
            </p>
            <a href="#register" className="btn-pill mt-10">
              Register Interest
            </a>
          </ScrollReveal>

          <ScrollReveal direction="right" delay={0.2}>
            <div className="relative aspect-[4/5] overflow-hidden">
              <Image
                src={`${CDN}/enchanted-forest.jpg`}
                alt="Enchanted forest at Ghaf Woods"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>
          </ScrollReveal>
        </div>

        <ScrollReveal className="mt-24 text-center">
          <h3 className="section-subheading mx-auto max-w-text">
            Ghaf Woods is a vivid tapestry of 11 unique clusters, each with its
            own character — united by a shared vision of communal living.
          </h3>
        </ScrollReveal>
      </div>
    </section>
  );
}
