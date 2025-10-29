"use client"

import { useState, useRef, useEffect } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"

const shapes = [
  { id: "round-1", name: "ROUND", image: "/assets/6.png" },
  { id: "heart", name: "HEART", image: "/assets/7.png" },
  { id: "radiant", name: "RADIANT", image: "/assets/8.png" },
  { id: "princess", name: "PRINCESS", image: "/assets/9.png" },
  { id: "pear", name: "PEAR", image: "/assets/10.png" },
  { id: "oval", name: "OVAL", image: "/assets/11.png" },
  { id: "round-2", name: "ROUND", image: "/assets/6.png" },
]

export default function ShopByShape() {
  const containerRef = useRef<HTMLDivElement>(null)
  const [canScrollLeft, setCanScrollLeft] = useState(false)
  const [canScrollRight, setCanScrollRight] = useState(true)
  
  // Duplicate shapes array for infinite loop effect (repeat 3 times for smooth scrolling)
  const repeatedShapes = [...shapes, ...shapes, ...shapes]

  const checkScrollButtons = () => {
    if (containerRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = containerRef.current
      // Always enable both buttons for infinite scroll effect
      setCanScrollLeft(true)
      setCanScrollRight(true)
    }
  }

  useEffect(() => {
    checkScrollButtons()
    
    // Start at middle section for infinite scroll
    if (containerRef.current) {
      const cardWidth = 256 + 24 // card width + gap
      containerRef.current.scrollLeft = shapes.length * cardWidth
    }
    
    window.addEventListener('resize', checkScrollButtons)
    return () => window.removeEventListener('resize', checkScrollButtons)
  }, [])

  const scroll = (direction: "left" | "right") => {
    if (containerRef.current) {
      const cardWidth = 256 + 24 // Card width + gap
      const scrollAmount = cardWidth
      const container = containerRef.current
      
      if (direction === "left") {
        container.scrollLeft -= scrollAmount
        
        // Loop back to end when reaching start
        setTimeout(() => {
          if (container.scrollLeft <= cardWidth) {
            container.style.scrollBehavior = 'auto'
            container.scrollLeft = shapes.length * cardWidth + container.scrollLeft
            setTimeout(() => {
              container.style.scrollBehavior = 'smooth'
            }, 50)
          }
        }, 300)
      } else {
        container.scrollLeft += scrollAmount
        
        // Loop back to start when reaching end
        setTimeout(() => {
          if (container.scrollLeft >= shapes.length * cardWidth * 2) {
            container.style.scrollBehavior = 'auto'
            container.scrollLeft = shapes.length * cardWidth + (container.scrollLeft % (shapes.length * cardWidth))
            setTimeout(() => {
              container.style.scrollBehavior = 'smooth'
            }, 50)
          }
        }, 300)
      }

      setTimeout(checkScrollButtons, 300)
    }
  }

  return (
    <section className="py-12 md:py-20 px-4 md:px-6 lg:px-8 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-10 md:mb-14">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-light tracking-[0.2em] mb-3 md:mb-4">
            SHOP BY SHAPE
          </h2>
          <p className="text-sm md:text-base text-gray-600 font-light">
            Every Diamond Tells a Story So Find Yours
          </p>
        </div>

        {/* Carousel */}
        <div className="relative px-8 md:px-12">
          {/* Left Arrow */}
          <button
            onClick={() => scroll("left")}
            className="absolute left-0 top-1/2 -translate-y-1/2 z-10 p-3 rounded-full  hover:shadow-xl transition-all duration-300 hover:scale-110"
            aria-label="Scroll left"
          >
            <ChevronLeft className="w-5 h-5 md:w-6 md:h-6 text-gray-700" />
          </button>

          {/* Scrollable Container */}
          <div
            ref={containerRef}
            onScroll={checkScrollButtons}
            className="flex gap-6 overflow-x-auto scroll-smooth scrollbar-hide"
            style={{ 
              scrollbarWidth: 'none',
              msOverflowStyle: 'none',
            }}
          >
            {repeatedShapes.map((shape, index) => (
              <div 
                key={`${shape.id}-${index}`} 
                className="flex-shrink-0 w-48 md:w-56 text-center cursor-pointer group"
              >
                <div className="mb-4 rounded-xl p-6  group-hover:shadow-2xl transition-all duration-300 group-hover:-translate-y-2">
                  <div className="w-full h-32 md:h-40 flex items-center justify-center">
                    <img
                      src={shape.image || "/placeholder.svg"}
                      alt={shape.name}
                      className="max-w-full max-h-full object-contain transition-transform duration-300 group-hover:scale-110"
                    />
                  </div>
                </div>
                <p className="font-light text-sm md:text-base tracking-wider text-gray-700 group-hover:text-gray-900 transition-colors">
                  {shape.name}
                </p>
              </div>
            ))}
          </div>

          {/* Right Arrow */}
          <button
            onClick={() => scroll("right")}
            className="absolute right-0 top-1/2 -translate-y-1/2 z-10 p-3 = rounded-full  hover:shadow-xl transition-all duration-300 hover:scale-110"
            aria-label="Scroll right"
          >
            <ChevronRight className="w-5 h-5 md:w-6 md:h-6 text-gray-700" />
          </button>
        </div>
      </div>

      <style jsx>{`
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </section>
  )
}