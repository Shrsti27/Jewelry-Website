"use client"

import Image from "next/image";
import { useState } from "react"

const categories = [
  {
    id: "earrings-top",
    name: "EARRINGS",
    image:"/assets/1.jpg", // Update this
    position: "top-left"
  },
  {
    id: "rings",
    name: "RINGS",
    image:"/assets/2.png", // Update this
    position: "bottom-left"
  },
  {
    id: "earrings-center",
    name: "EARRINGS",
    image: "/assets/3.jpg", // Update this
    position: "center-tall"
  },
  {
    id: "bracelets",
    name: "BRACELET",
    image: "/assets/4.png", // Update this
    position: "top-right"
  },
  {
    id: "wedding",
    name: "WEDDING",
    image: "/assets/5.jpg", // Update this
    position: "bottom-right"
  }
]

export default function ShopByCategory() {
  const [hoveredId, setHoveredId] = useState<string | null>(null)

  return (
    <section className="py-12 md:py-20 px-4 md:px-6 lg:px-8 bg-white">
      <div className="max-w-[1400px] mx-auto">
        {/* Header */}
        <div className="text-center mb-10 md:mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-light tracking-[0.2em] mb-3 md:mb-4">
            SHOP BY CATEGORY
          </h2>
          <p className="text-sm md:text-base text-gray-600 font-light">
            Discover Jewelry Designed for Every Mood and Moment
          </p>
        </div>

        {/* Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 auto-rows-[280px] md:auto-rows-[320px] lg:auto-rows-[340px]">
          
          {/* Top Left - Earrings */}
          <div 
            className="relative overflow-hidden group cursor-pointer"
            onMouseEnter={() => setHoveredId("earrings-top")}
            onMouseLeave={() => setHoveredId(null)}
          >
            <Image
              src={categories[0].image}
              alt="Earrings"
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
            />
            <div className={`absolute inset-0 bg-black transition-opacity duration-300 ${hoveredId === "earrings-top" ? "bg-opacity-40" : "bg-opacity-20"}`}>
              <div className="absolute bottom-6 left-6 md:bottom-8 md:left-8">
                <h3 className="text-white text-xl md:text-2xl font-light tracking-[0.15em]">
                  EARRINGS
                </h3>
              </div>
            </div>
          </div>

          {/* Center Tall - Earrings/Necklaces */}
          <div 
            className="relative overflow-hidden group cursor-pointer md:row-span-2"
            onMouseEnter={() => setHoveredId("earrings-center")}
            onMouseLeave={() => setHoveredId(null)}
          >
            <Image
              src={categories[2].image}
              alt="Earrings"
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
            />
            <div className={`absolute inset-0 bg-black transition-opacity duration-300 ${hoveredId === "earrings-center" ? "bg-opacity-40" : "bg-opacity-20"}`}>
              <div className="absolute bottom-6 left-6 md:bottom-8 md:left-8">
                <h3 className="text-white text-xl md:text-2xl font-light tracking-[0.15em]">
                  EARRINGS
                </h3>
              </div>
            </div>
          </div>

          {/* Bottom Left - Rings */}
          <div 
            className="relative overflow-hidden group cursor-pointer"
            onMouseEnter={() => setHoveredId("rings")}
            onMouseLeave={() => setHoveredId(null)}
          >
            <Image
              src={categories[1].image}
              alt="Rings"
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
            />
            <div className={`absolute inset-0 bg-black transition-opacity duration-300 ${hoveredId === "rings" ? "bg-opacity-40" : "bg-opacity-20"}`}>
              <div className="absolute bottom-6 left-6 md:bottom-8 md:left-8">
                <h3 className="text-white text-xl md:text-2xl font-light tracking-[0.15em]">
                  RINGS
                </h3>
              </div>
            </div>
          </div>

          {/* Top Right - Bracelet */}
          <div 
            className="relative overflow-hidden group cursor-pointer"
            onMouseEnter={() => setHoveredId("bracelets")}
            onMouseLeave={() => setHoveredId(null)}
          >
            <Image
              src={categories[3].image}
              alt="Bracelet"
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
            />
            <div className={`absolute inset-0 bg-black transition-opacity duration-300 ${hoveredId === "bracelets" ? "bg-opacity-40" : "bg-opacity-20"}`}>
              <div className="absolute bottom-6 left-6 md:bottom-8 md:left-8">
                <h3 className="text-white text-xl md:text-2xl font-light tracking-[0.15em]">
                  BRACELET
                </h3>
              </div>
            </div>
          </div>

          {/* Bottom Right - Wedding */}
          <div 
            className="relative overflow-hidden group cursor-pointer"
            onMouseEnter={() => setHoveredId("wedding")}
            onMouseLeave={() => setHoveredId(null)}
          >
            <Image
              src={categories[4].image}
              alt="Wedding"
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
            />
            <div className={`absolute inset-0 bg-black transition-opacity duration-300 ${hoveredId === "wedding" ? "bg-opacity-40" : "bg-opacity-20"}`}>
              <div className="absolute bottom-6 left-6 md:bottom-8 md:left-8">
                <h3 className="text-white text-xl md:text-2xl font-light tracking-[0.15em]">
                  WEDDING
                </h3>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}