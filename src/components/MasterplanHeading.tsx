import Image from "next/image";

export default function MasterplanHeading() {
  return (
    <section
      className="under-hero-text flex h-[65vh] flex-col items-center justify-center bg-cover bg-top bg-no-repeat pt-[20vh] sm:h-[90vh] sm:pt-[40vh] lg:h-[80vh]"
      style={{ backgroundImage: "url('/masterplan/hero-bg.svg')" }}
    >
      <Image
        src="/masterplan/homePageSvg1.svg"
        alt=""
        width={100}
        height={100}
        className="mb-[50px] w-[70px] lg:w-[100px]"
      />
      <p className="font-display text-center text-[32px] text-forest sm:text-[45px]">
        Explore our Masterplan below.
      </p>
    </section>
  );
}
