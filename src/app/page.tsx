import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { FeaturedProjects } from "@/components/sections/FeaturedProjects";
import { Expertise } from "@/components/sections/Expertise";
import { WhyBrands } from "@/components/sections/WhyBrands";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { Team } from "@/components/sections/Team";

export default function HomePage() {
  return (
    <>
      <Hero />
      <About />
      <FeaturedProjects />
      <Expertise />
      <WhyBrands />
      <CtaBanner />
      <Team />
    </>
  );
}
