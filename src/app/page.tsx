import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Services } from "@/components/Services";
import { Gallery } from "@/components/Gallery";
import { Branding } from "@/components/Branding";
import { Testimonials } from "@/components/Testimonials";
import { FAQ } from "@/components/FAQ";
import { BookingSimulation } from "@/components/BookingSimulation";
import { SecondaryCTA } from "@/components/SecondaryCTA";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Services />
        <Gallery />
        <Branding />
        <Testimonials />
        <FAQ />
        <BookingSimulation />
        <SecondaryCTA />
      </main>
      <Footer />
    </>
  );
}
