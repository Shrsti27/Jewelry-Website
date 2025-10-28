"use client"

import { FileCheck, Truck, Gem, Shield } from "lucide-react"

const features = [
  {
    icon: FileCheck,
    title: "IGI/GIA CERTIFIED",
    description: "All diamonds certified",
  },
  {
    icon: Truck,
    title: "FREE & FAST WORLDWIDE SHIPPING",
    description: "Quick delivery",
  },
  {
    icon: Gem,
    title: "ETHICALLY SOURCED MATERIALS",
    description: "Responsible sourcing",
  },
  {
    icon: Shield,
    title: "LIFETIME WARRANTY AND SUPPORT",
    description: "Lifetime protection",
  },
]

export function FeaturesSection() {
  return (
    <section className="py-16 md:py-24 px-4 md:px-8 bg-muted border-t-2 border-b-2 border-accent">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <div key={index} className="text-center">
                <Icon size={40} className="mx-auto mb-4 text-accent" />
                <h3 className="font-bold mb-2 text-sm">{feature.title}</h3>
                <p className="text-xs text-muted-foreground">{feature.description}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
