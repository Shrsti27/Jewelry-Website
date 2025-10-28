"use client"

import { useState } from "react"
import { Heart } from "lucide-react"
import { Button } from "@/components/ui/button"

const products = [
  {
    id: "1",
    name: "Diamond Ring",
    price: 2750,
    image: "/diamond-ring-jewelry.jpg",
    category: "RINGS",
  },
  {
    id: "2",
    name: "Diamond Earrings",
    price: 1750,
    image: "/diamond-earrings-studs.jpg",
    category: "EARRINGS",
  },
  {
    id: "3",
    name: "Diamond Necklace",
    price: 2750,
    image: "/diamond-necklace-pendant.jpg",
    category: "NECKLACES",
  },
  {
    id: "4",
    name: "Diamond Bracelet",
    price: 2750,
    image: "/diamond-bracelet-tennis.jpg",
    category: "BRACELETS",
  },
  {
    id: "5",
    name: "Diamond Studs",
    price: 2750,
    image: "/diamond-stud-earrings.jpg",
    category: "EARRINGS",
  },
  {
    id: "6",
    name: "Diamond Pendant",
    price: 2750,
    image: "/diamond-pendant-necklace.jpg",
    category: "NECKLACES",
  },
]

export function FeaturedProducts() {
  const [activeTab, setActiveTab] = useState("new")
  const [wishlist, setWishlist] = useState<string[]>([])

  const toggleWishlist = (id: string) => {
    setWishlist((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]))
  }

  return (
    <section className="py-16 md:py-24 px-4 md:px-8 max-w-7xl mx-auto">
      {/* Tabs */}
      <div className="flex justify-center gap-8 mb-12">
        <button
          onClick={() => setActiveTab("new")}
          className={`text-sm font-medium pb-2 border-b-2 transition ${
            activeTab === "new"
              ? "border-accent text-accent"
              : "border-transparent text-muted-foreground hover:text-foreground"
          }`}
        >
          NEW ARRIVAL
        </button>
        <button
          onClick={() => setActiveTab("best")}
          className={`text-sm font-medium pb-2 border-b-2 transition ${
            activeTab === "best"
              ? "border-accent text-accent"
              : "border-transparent text-muted-foreground hover:text-foreground"
          }`}
        >
          BEST SELLER
        </button>
        <button
          onClick={() => setActiveTab("trending")}
          className={`text-sm font-medium pb-2 border-b-2 transition ${
            activeTab === "trending"
              ? "border-accent text-accent"
              : "border-transparent text-muted-foreground hover:text-foreground"
          }`}
        >
          TRENDING
        </button>
      </div>

      {/* Products Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
        {products.map((product) => (
          <div key={product.id} className="group">
            <div className="relative mb-4 bg-muted rounded-lg overflow-hidden aspect-square">
              <img
                src={product.image || "/placeholder.svg"}
                alt={product.name}
                className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
              />
              <button
                onClick={() => toggleWishlist(product.id)}
                className="absolute top-4 right-4 p-2 bg-white rounded-full shadow-md hover:shadow-lg transition"
              >
                <Heart
                  size={20}
                  className={wishlist.includes(product.id) ? "fill-accent text-accent" : "text-foreground"}
                />
              </button>
            </div>
            <h3 className="font-medium text-foreground mb-2">{product.name}</h3>
            <p className="text-sm text-muted-foreground mb-2">{product.category}</p>
            <p className="text-lg font-bold text-accent mb-4">${product.price}</p>
            <Button className="w-full bg-foreground hover:bg-foreground/90 text-background">ADD TO CART</Button>
          </div>
        ))}
      </div>

      {/* Customize Button */}
      <div className="text-center">
        <Button variant="outline" className="border-accent text-accent hover:bg-accent/10 bg-transparent">
          CUSTOMIZE
        </Button>
      </div>
    </section>
  )
}
