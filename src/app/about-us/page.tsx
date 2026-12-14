import type { Metadata } from "next";
import banner from "@/assets/img/young-black-woman-singing-while-being-with-her-fri-BTKH8T6.jpg";
import { PageBanner } from "@/components/sections/PageBanner";
import { AboutIntro } from "@/components/sections/AboutIntro";
import { Stats } from "@/components/sections/Stats";
import { WhyBrands } from "@/components/sections/WhyBrands";
import { Team } from "@/components/sections/Team";
import { Expertise } from "@/components/sections/Expertise";
import { CtaBanner } from "@/components/sections/CtaBanner";

export const metadata: Metadata = { title: "About Us – sharmasthfilms.in" };

/** The About page lists four services (no Film Editing) with its own offsets. */
const ABOUT_SERVICES = [
  { title: "FILM PRODUCTION", indent: 350 },
  { title: "SCRIPT WRITING", indent: 450 },
  { title: "Motion Graphics", indent: 250 },
  { title: "Sound Design", indent: 70 },
];

export default function AboutPage() {
  return (
    <>
      <PageBanner title="ABOUT US" crumb="About Us" image={banner} />
      <AboutIntro />
      <Stats />
      <WhyBrands
        className="why--panel"
        buttonLabel="LET'S Discover"
        buttonClass="btn btn-bright"
        counterTitle="Projects Completed"
        counterText="Across film, ads, and branded content. Lorem ipsum dolor sit amet, consec."
      />
      <Team
        className="team--about"
        heading="Meet the Creative Minds Behind the Lens"
        text="Our team is a collective of visionary directors, cinematographers, editors, and storytellers who turn concepts into cinematic experiences."
        buttonLabel="VIEW ALL TEAM"
        buttonClass="btn btn-bright"
        focusTop={["Altaf hassan"]}
      />
      <Expertise services={ABOUT_SERVICES} className="expertise--tall" />
      <CtaBanner className="cta--framed" />
    </>
  );
}
