"use client"

import { useState } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"

const testimonials = [
  {
    id: "1",
    quote: "Can you guess which one has natural vs lab-grown?",
    author: "Natural VS Lab-grown",
    image: "/placeholder.svg?height=500&width=300",
  },
  {
    id: "2",
    quote: "Your go-to diamond earrings every single day",
    author: "Customer Review",
    image: "/placeholder.svg?height=500&width=300",
  },
  {
    id: "3",
    quote: "I am so happy with my ring!",
    author: "Happy Customer",
    image: "/placeholder.svg?height=500&width=300",
  },
]

export function TestimonialsSection() {
  const [current, setCurrent] = useState(0)

  const next = () => setCurrent((current + 1) % testimonials.length)
  const prev = () => setCurrent((current - 1 + testimonials.length) % testimonials.length)

  return (
    <section className="py-16 md:py-24 px-4 md:px-8 bg-muted">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">WHAT OUR CUSTOMERS SAY</h2>

        <div className="relative flex items-center justify-center gap-4">
          <button
            onClick={prev}
            className="absolute left-0 z-10 p-2 bg-white rounded-full shadow-md hover:shadow-lg transition"
          >
            <ChevronLeft size={24} />
          </button>

          <div className="flex-1 max-w-2xl">
            <div className="relative">
              <img
                src={testimonials[current].image || "/placeholder.svg"}
                alt={testimonials[current].author}
                className="w-full rounded-lg"
              />
              <div className="absolute inset-0 bg-black/20 rounded-lg flex items-center justify-center">
                <div className="text-center text-white">
                  <p className="text-xl font-semibold mb-2">{testimonials[current].quote}</p>
                  <p className="text-sm">{testimonials[current].author}</p>
                </div>
              </div>
            </div>
          </div>

          <button
            onClick={next}
            className="absolute right-0 z-10 p-2 bg-white rounded-full shadow-md hover:shadow-lg transition"
          >
            <ChevronRight size={24} />
          </button>
        </div>
      </div>
    </section>
  )
}
