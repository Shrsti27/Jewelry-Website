"use client"

import Link from "next/link"

const categories = [
  {
    id: "earrings",
    name: "EARRINGS",
    image: "/diamond-earrings-jewelry.jpg",
  },
  {
    id: "rings",
    name: "RINGS",
    image: "/diamond-rings-jewelry.jpg",
  },
  {
    id: "bracelets",
    name: "BRACELETS",
    image: "/diamond-bracelets-jewelry.jpg",
  },
  {
    id: "necklaces",
    name: "NECKLACES",
    image: "/placeholder.svg?height=400&width=400",
  },
  {
    id: "wedding",
    name: "WEDDING",
    image: "/placeholder.svg?height=400&width=400",
  },
  {
    id: "sets",
    name: "SETS",
    image: "/placeholder.svg?height=400&width=400",
  },
]

export function ShopByCategory() {
  return (
    <section className="py-16 md:py-24 px-4 md:px-8">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-2">SHOP BY CATEGORY</h2>
        <p className="text-center text-muted-foreground mb-12">Discover Jewelry Designed for Every Mood and Moment</p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((category) => (
            <Link
              key={category.id}
              href={`/shop/${category.id}`}
              className="relative group overflow-hidden rounded-lg aspect-square cursor-pointer"
            >
              <img
                src={category.image || "/placeholder.svg"}
                alt={category.name}
                className="w-full h-full object-cover group-hover:scale-110 transition duration-300"
              />
              <div className="absolute inset-0 bg-black/30 group-hover:bg-black/40 transition flex items-center justify-center">
                <h3 className="text-white text-2xl font-bold text-center">{category.name}</h3>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
