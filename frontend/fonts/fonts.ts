// fonts/fonts.ts
import { Hanken_Grotesk, Gothic_A1, Lato } from "next/font/google";

export const hankenGrotesk = Hanken_Grotesk({
  subsets: ["latin"],
  variable: "--font-hanken-grotesk",
  weight: ["300", "400", "500", "600", "700"],
});

export const gothicA1 = Gothic_A1({
  subsets: ["latin"],
  variable: "--font-gothic-a1",
  weight: ["300", "400", "500", "600", "700"],
});

export const lato = Lato({
  subsets: ["latin"],
  variable: "--font-lato",
  weight: ["300", "400", "700"],
});
