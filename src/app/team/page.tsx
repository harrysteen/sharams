import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import { TalentDirectory } from "@/components/sections/TalentDirectory";

export const metadata: Metadata = { title: "Team – sharmasthfilms.in" };

// The live Team page is the only one set in Poppins.
const poppins = Poppins({ weight: ["400", "500", "600", "700"], subsets: ["latin"], variable: "--font-poppins", display: "swap" });

export default function TeamPage() {
  return (
    <div className="talent-page">
      {/* WordPress page title: hidden under the directory on desktop, visible on tablet/mobile. */}
      <h1 className="talent-page-title">Team</h1>
      <TalentDirectory fontClass={poppins.variable} />
    </div>
  );
}
