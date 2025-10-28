"use client"

import { useState } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"

const shapes = [
  { id: "round", name: "ROUND", image: "/round-diamond-shape.jpg" },
  { id: "heart", name: "HEART", image: "/heart-diamond-shape.jpg" },
  { id: "radiant", name: "RADIANT", image: "/radiant-diamond-shape.jpg" },
  { id: "princess", name: "PRINCESS", image: "/princess-diamond-shape.jpg" },
  { id: "pear", name: "PEAR", image: "/pear-diamond-shape.jpg" },
  { id: "oval", name: "OVAL", image: "/oval-diamond-shape.jpg" },
]

export function ShopByShape() {
  const [scrollPosition, setScrollPosition] = useState(0)

  const scroll = (direction: "left" | "right") => {
    const container = document.getElementById("shapes-container")
    if (container) {
      const scrollAmount = 300
      const newPosition =
        direction === "left" ? Math.max(0, scrollPosition - scrollAmount) : scrollPosition + scrollAmount
      container.scrollLeft = newPosition
      setScrollPosition(newPosition)
    }
  }

  return (
    <section className="py-16 md:py-24 px-4 md:px-8 bg-muted">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-2">SHOP BY SHAPE</h2>
        <p className="text-center text-muted-foreground mb-12">Every Diamond Tells a Story So Find Yours</p>

        {/* Carousel */}
        <div className="relative">
          <button
            onClick={() => scroll("left")}
            className="absolute left-0 top-1/2 -translate-y-1/2 z-10 p-2 bg-white rounded-full shadow-md hover:shadow-lg transition"
          >
            <ChevronLeft size={24} />
          </button>

          <div
            id="shapes-container"
            className="flex gap-6 overflow-x-auto scroll-smooth pb-4"
            style={{ scrollBehavior: "smooth" }}
          >
            {shapes.map((shape) => (
              <div key={shape.id} className="flex-shrink-0 w-40 text-center cursor-pointer group">
                <div className="mb-4 bg-white rounded-lg p-4 group-hover:shadow-lg transition">
                  <img
                    src={shape.image || "/placeholder.svg"}
                    alt={shape.name}
                    className="w-full h-40 object-cover rounded"
                  />
                </div>
                <p className="font-medium text-foreground group-hover:text-accent transition">{shape.name}</p>
              </div>
            ))}
          </div>

          <button
            onClick={() => scroll("right")}
            className="absolute right-0 top-1/2 -translate-y-1/2 z-10 p-2 bg-white rounded-full shadow-md hover:shadow-lg transition"
          >
            <ChevronRight size={24} />
          </button>
        </div>
      </div>
    </section>
  )
}
