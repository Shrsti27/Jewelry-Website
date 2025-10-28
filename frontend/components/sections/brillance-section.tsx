"use client"

import { Button } from "@/components/ui/button"

export function BrillanceSection() {
  return (
    <section className="py-16 md:py-24 px-4 md:px-8">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
        <div>
          <img src="/placeholder.svg?height=400&width=500" alt="Lab grown diamonds" className="w-full rounded-lg" />
        </div>
        <div>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">BRILLIANCE OF LAB GROWN DIAMONDS</h2>
          <p className="text-lg text-foreground/80 mb-6 leading-relaxed">
            Design jewelry that tells your story. From gemstone choices to engravings, make it yours crafted with care,
            just for you.
          </p>
          <Button variant="outline" className="border-accent text-accent hover:bg-accent/10 bg-transparent">
            CUSTOMIZE
          </Button>
        </div>
      </div>
    </section>
  )
}
