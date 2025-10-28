import type React from "react"
import { Geist, Geist_Mono } from "next/font/google"
import "./globals.css"
import { RootLayoutContent } from "./RootLayoutContent"
import { Provider } from "react-redux"
import { store } from "@/lib/store"
import { Providers } from "./providers"
import { hankenGrotesk, gothicA1, lato } from "@/fonts/fonts";


export const metadata = {
  title: "NIORA - Luxury Lab-Grown Diamonds",
  description: "Discover exquisite lab-grown diamond jewelry crafted with care",
  generator: "v0.app",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${hankenGrotesk.variable} ${gothicA1.variable} ${lato.variable}`}>
      <body>
        <Providers>
        <RootLayoutContent>{children}</RootLayoutContent>
        </Providers>
      </body>
    </html>
  )
}
