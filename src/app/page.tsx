import { Hero, Destinations, AboutSection } from "@/components/sections";
import { Packages, Testimonials } from "@/components/tours";
export default function Home() {
  return (
    <>
      <Hero />
      <Destinations />
      <AboutSection />
      <Packages />
      <Testimonials />
    </>
  );
}
