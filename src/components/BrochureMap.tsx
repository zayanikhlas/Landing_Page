import Image from "next/image";
import { CDN } from "@/lib/data";
import ScrollReveal from "./ScrollReveal";

export default function BrochureMap() {
  return (
    <section id="brochure" className="bg-white py-24 sm:py-28">
      <div className="mx-auto max-w-site px-5 sm:px-[50px]">
        <ScrollReveal className="text-center">
          <p className="max-w-text mx-auto text-base text-ink/80 sm:text-lg">
            To discover more of the finer details of Ghaf Woods, download our
            brochure and explore the community at your own pace.
          </p>
          <a
            href="https://d4.maf.ae/docs/ghafwoodslibraries/contact-us/gw-lacina-brochure"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-pill mt-10"
          >
            Download Brochure
          </a>
        </ScrollReveal>

        <ScrollReveal delay={0.2} className="relative mt-16">
          <div
            data-testid="map"
            className="relative h-[400px] w-full overflow-hidden bg-forest/10 sm:h-[500px] lg:h-[600px]"
          >
            <iframe
              title="Ghaf Woods Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14432.5!2d55.2708!3d25.0657!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjXCsDAzJzU2LjUiTiA1NcKwMTYnMTQuOSJF!5e0!3m2!1sen!2sae!4v1"
              className="h-full w-full border-0 grayscale"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>

          <div className="absolute -bottom-8 -right-4 hidden h-40 w-40 overflow-hidden sm:block">
            <Image
              src={`${CDN}/1-.png`}
              alt="Decorative element"
              fill
              className="object-contain"
              sizes="160px"
            />
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
