"use client"
import { Button } from "@/components/ui/button"

export function CustomizeSection() {
  return (
    <section className="py-16 md:py-24 px-4 md:px-8 bg-gradient-to-r from-amber-50 to-amber-100">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
        <div>
          <img src="/placeholder.svg?height=500&width=500" alt="Customize jewelry" className="w-full rounded-lg" />
        </div>
        <div>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">MAKE YOUR OWN</h2>
          <p className="text-lg text-foreground/80 mb-6 leading-relaxed">
            Design a piece that's truly yours, personalized, engraved, and crafted to reflect your unique style.
          </p>
          <Button className="bg-accent hover:bg-accent/90 text-accent-foreground px-8 py-6 text-base">CUSTOMIZE</Button>
        </div>
      </div>
    </section>
  )
}
