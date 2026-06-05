import Image from "next/image";
import { CDN } from "@/lib/data";
import ScrollReveal from "./ScrollReveal";

export default function Developer() {
  return (
    <section className="relative overflow-hidden bg-white py-24 sm:py-28">
      <div className="mx-auto max-w-site px-5 sm:px-[50px]">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <ScrollReveal direction="left">
            <p className="text-sm uppercase tracking-[3px] text-forest-sage">
              The Developer
            </p>
            <h2 className="section-subheading mt-4">
              Greenspiration by Majid Al Futtaim
            </h2>
            <p className="mt-6 text-base leading-relaxed text-ink/80 sm:text-lg">
              For over two decades, Majid Al Futtaim has been creating
              destinations that enrich lives across the UAE, Oman, and Lebanon.
              With more than 2,500 families already calling our communities
              home, we bring a legacy of placemaking to Ghaf Woods — where
              nature and luxury exist in perfect harmony.
            </p>
          </ScrollReveal>

          <ScrollReveal direction="right" delay={0.2}>
            <div className="relative">
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={`${CDN}/maindes.jpg`}
                  alt="Majid Al Futtaim developer"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>
              <div className="absolute -bottom-8 -left-8 hidden h-48 w-48 overflow-hidden shadow-2xl sm:block lg:h-56 lg:w-56">
                <Image
                  src={`${CDN}/the-developer---small.png`}
                  alt="Developer detail"
                  fill
                  className="object-cover"
                  sizes="224px"
                />
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
