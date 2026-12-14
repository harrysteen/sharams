import type { Metadata } from "next";
import banner from "@/assets/img/cameraman-filming-music-video-CD7JKUM.jpg";
import { PageBanner } from "@/components/sections/PageBanner";
import { Expertise } from "@/components/sections/Expertise";
import { CtaBanner } from "@/components/sections/CtaBanner";

export const metadata: Metadata = { title: "Services – sharmasthfilms.in" };

export default function ServicesPage() {
  return (
    <>
      <PageBanner title="OUR SERVICES" crumb="Services" image={banner} whiteCrumb />
      <Expertise className="expertise--tall" buttonClass="btn btn-bright" />
      <CtaBanner className="cta--framed" />
      <div className="section-spacer" aria-hidden="true" />
    </>
  );
}
