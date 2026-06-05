import ScrollReveal from "./ScrollReveal";

export default function Sanctuary() {
  return (
    <section
      id="sanctuary"
      className="relative z-10 -mt-[120px] bg-white px-5 pb-24 pt-[200px] sm:px-[50px] sm:pt-[280px]"
    >
      <div className="mx-auto max-w-text">
        <ScrollReveal>
          <h1 className="section-heading">
            Ghaf Woods is a sanctuary for ambition and purpose. Unlike any other
            community, it responds to contemporary passions for every lifestyle
          </h1>
        </ScrollReveal>

        <ScrollReveal delay={0.2}>
          <a href="#register" className="btn-pill mt-12">
            Register Your Interest
          </a>
        </ScrollReveal>
      </div>
    </section>
  );
}
