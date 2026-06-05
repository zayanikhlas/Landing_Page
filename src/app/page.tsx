import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Sanctuary from "@/components/Sanctuary";
import Ecosystem from "@/components/Ecosystem";
import Developer from "@/components/Developer";
import FrontRow from "@/components/FrontRow";
import Masterplan from "@/components/Masterplan";
import MasterplanHeading from "@/components/MasterplanHeading";
import NeighbourhoodCarousel from "@/components/NeighbourhoodCarousel";
import InteriorCarousel from "@/components/InteriorCarousel";
import Amenities from "@/components/Amenities";
import ExperiencePavilion from "@/components/ExperiencePavilion";
import BrochureMap from "@/components/BrochureMap";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <MasterplanHeading />
        <Masterplan />
        <Sanctuary />
        <Ecosystem />
        <Developer />
        <FrontRow />
        <NeighbourhoodCarousel />
        <InteriorCarousel />
        <Amenities />
        <ExperiencePavilion />
        <BrochureMap />
      </main>
      <Footer />
    </>
  );
}
