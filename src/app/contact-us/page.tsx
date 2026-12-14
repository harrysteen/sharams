import type { Metadata } from "next";
import banner from "@/assets/img/woman-operating-video-camera-in-neon-lights-NNLG5VA.jpg";
import { PageBanner } from "@/components/sections/PageBanner";
import { ContactDetails } from "@/components/sections/ContactDetails";
import { ContactMap } from "@/components/sections/ContactMap";

export const metadata: Metadata = { title: "Contact Us – sharmasthfilms.in" };

export default function ContactPage() {
  return (
    <>
      <PageBanner title="Contact Us" crumb="Contact Us" image={banner} whiteCrumb />
      <ContactDetails />
      <ContactMap />
    </>
  );
}
