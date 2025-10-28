"use client"
import { Button } from "@/components/ui/button"
import heroimage from "@/public/assets/hero.jpg"

export function HeroSection() {
  return (
    <section className="relative w-full h-screen flex items-center justify-start">

      {/* BG Image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: `url(${heroimage.src})`,
        }}
      />

      {/* Dark gradient overlay (optional like reference) */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/40 to-transparent" />

      {/* Content */}
      <div className="relative top-52 z-10 px-10 md:px-20 max-w-xl ">
        <h1 className="text-5xl font-thin tracking-widest mb-6">
          GIFT THE GLOW
        </h1>

        <p className="text-lg md:text-xl mb-8  tracking-wide  capitalize">
          fresh designs that sparkle as<br></br> bright as you do.
        </p>

        <div className="flex gap-4 flex-wrap">
          <Button className="bg-[#d50032] hover:bg-[#c1002d] px-10 py-6">
            SHOP NOW
          </Button>
          <Button variant="outline" className="border-[#D50032] bg-transparent text-[#D50032] hover:bg-white/20 px-10 py-6">
            CUSTOMIZE
          </Button>
        </div>
      </div>
    </section>
  )
}
