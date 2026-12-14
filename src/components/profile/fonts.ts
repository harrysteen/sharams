import { Montserrat, Nuosu_SIL, Poppins } from "next/font/google";

// Fonts used only by the talent profile pages (as on the live site).
export const nuosu = Nuosu_SIL({ weight: "400", subsets: ["latin"], variable: "--font-nuosu", display: "swap" });
export const montserrat = Montserrat({ weight: ["400", "700"], subsets: ["latin"], variable: "--font-montserrat", display: "swap" });
export const poppins = Poppins({ weight: ["400", "700"], subsets: ["latin"], variable: "--font-poppins", display: "swap" });
