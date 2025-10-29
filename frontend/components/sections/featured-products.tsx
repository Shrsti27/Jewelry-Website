"use client"

import { useState } from "react"
import { Heart } from "lucide-react"
import { Button } from "@/components/ui/button"

const productData = {
  new: [
    {
      id: "1",
      name: "Diamond Band Ring",
      price: 725,
      image: "/assets/13.jpg",
      hoverImage: "/assets/3.jpg",
      brand: "PEARLS BY THE YARD",
    },
    {
      id: "2",
      name: "Diamond Solitaire Studs",
      price: 725,
      image: "/assets/14.jpg",
      hoverImage: "/assets/3.jpg",
      brand: "PEARLS BY THE YARD",
    },
    {
      id: "3",
      name: "Diamond Journey Necklace",
      price: 725,
      image: "/assets/15.jpg",
      hoverImage: "/assets/3.jpg",
      brand: "PEARLS BY THE YARD",
    },
    {
      id: "4",
      name: "Diamond Bangle Bracelet",
      price: 725,
      image: "/assets/16.jpg",
      hoverImage: "/assets/3.jpg",
      brand: "PEARLS BY THE YARD",
    },
    {
      id: "5",
      name: "Diamond Flower Studs",
      price: 725,
      image: "/assets/17.jpg",
      hoverImage: "/assets/3.jpg",
      brand: "PEARLS BY THE YARD",
    },
    {
      id: "6",
      name: "Diamond Geometric Pendant",
      price: 725,
      image: "/assets/18.jpg",
      hoverImage: "/assets/3.jpg",
      brand: "PEARLS BY THE YARD",
    },
  ],
  best: [
    {
      id: "7",
      name: "Classic Diamond Ring",
      price: 850,
      image: "/assets/13.jpg",
      hoverImage: "/assets/3.jpg",
      brand: "PEARLS BY THE YARD",
    },
    {
      id: "8",
      name: "Pearl Drop Earrings",
      price: 650,
      image: "/assets/15.jpg",
      hoverImage: "/assets/3.jpg",
      brand: "PEARLS BY THE YARD",
    },
    {
      id: "9",
      name: "Tennis Bracelet",
      price: 1200,
      image: "/assets/17.jpg",
      hoverImage: "/assets/3.jpg",
      brand: "PEARLS BY THE YARD",
    },
    {
      id: "10",
      name: "Eternity Band",
      price: 950,
      image: "/assets/18.jpg",
      hoverImage: "/assets/3.jpg",
      brand: "PEARLS BY THE YARD",
    },
    {
      id: "11",
      name: "Pearl Necklace",
      price: 780,
      image: "/assets/14.jpg",
      hoverImage: "/assets/3.jpg",
      brand: "PEARLS BY THE YARD",
    },
    {
      id: "12",
      name: "Diamond Halo Ring",
      price: 1150,
      image: "/assets/16.jpg",
      hoverImage: "/assets/3.jpg",
      brand: "PEARLS BY THE YARD",
    },
  ],
  trending: [
    {
      id: "13",
      name: "Layered Chain Necklace",
      price: 580,
      image: "/assets/15.jpg",
      hoverImage: "/assets/3.jpg",
      brand: "PEARLS BY THE YARD",
    },
    {
      id: "14",
      name: "Charm Bracelet",
      price: 490,
      image: "/assets/14.jpg",
      hoverImage: "/assets/3.jpg",
      brand: "PEARLS BY THE YARD",
    },
    {
      id: "15",
      name: "Statement Ring",
      price: 890,
      image: "/assets/13.jpg",
      hoverImage: "/assets/3.jpg",
      brand: "PEARLS BY THE YARD",
    },
    {
      id: "16",
      name: "Hoop Earrings",
      price: 420,
      image: "/assets/18.jpg",
      hoverImage: "/assets/3.jpg",
      brand: "PEARLS BY THE YARD",
    },
    {
      id: "17",
      name: "Cuff Bangle",
      price: 680,
      image: "/assets/17.jpg",
      hoverImage: "/assets/3.jpg",
      brand: "PEARLS BY THE YARD",
    },
    {
      id: "18",
      name: "Lariat Necklace",
      price: 750,
      image: "/assets/16.jpg",
      hoverImage: "/assets/3.jpg",
      brand: "PEARLS BY THE YARD",
    },
  ],
}

export default function JewelryProducts() {
  const [activeTab, setActiveTab] = useState("new")
  const [wishlist, setWishlist] = useState<string[]>([])
  const [hoveredProduct, setHoveredProduct] = useState<string | null>(null)

  const toggleWishlist = (id: string) => {
    setWishlist((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]))
  }

  const currentProducts = productData[activeTab as keyof typeof productData]

  return (
    <section className="py-12 md:py-16 px-4 md:px-8 max-w-7xl mx-auto">
      {/* Tabs */}
      <div className="flex justify-center gap-8 mb-12">
        <button
          onClick={() => setActiveTab("new")}
          className={`text-xs md:text-sm font-medium tracking-wider pb-2 border-b-2 transition ${
            activeTab === "new"
              ? "border-pink-500 text-pink-500"
              : "border-transparent text-gray-400 hover:text-gray-600"
          }`}
        >
          NEW ARRIVAL
        </button>
        <button
          onClick={() => setActiveTab("best")}
          className={`text-xs md:text-sm font-medium tracking-wider pb-2 border-b-2 transition ${
            activeTab === "best"
              ? "border-pink-500 text-pink-500"
              : "border-transparent text-gray-400 hover:text-gray-600"
          }`}
        >
          BEST SELLER
        </button>
        <button
          onClick={() => setActiveTab("trending")}
          className={`text-xs md:text-sm font-medium tracking-wider pb-2 border-b-2 transition ${
            activeTab === "trending"
              ? "border-pink-500 text-pink-500"
              : "border-transparent text-gray-400 hover:text-gray-600"
          }`}
        >
          TRENDING
        </button>
      </div>

      {/* Products Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
        {currentProducts.map((product) => (
          <div 
            key={product.id} 
            className="group cursor-pointer"
            onMouseEnter={() => setHoveredProduct(product.id)}
            onMouseLeave={() => setHoveredProduct(null)}
          >
            <div className="relative mb-4  overflow-hidden aspect-square border ">
              <img
                src={hoveredProduct === product.id ? product.hoverImage : product.image}
                alt={product.name}
                className="w-full h-full object-contain  transition-opacity duration-300"
              />
              <button
                onClick={() => toggleWishlist(product.id)}
                className="absolute top-4 right-4 p-2 bg-white/80 rounded-full hover:bg-white transition"
              >
                <Heart
                  size={18}
                  className={wishlist.includes(product.id) ? "fill-pink-500 text-pink-500" : "text-gray-400"}
                />
              </button>

              <div className="text-left absolute bottom-1.5 px-10 ">
              <p className="text-pink-500 font-bold text-lg mb-1">${product.price}</p>
              <p className="text-gray-400 text-xs tracking-wider uppercase">{product.brand}</p>
            </div>
            </div>
            
          </div>
        ))}
      </div>

      {/* Customize Button */}
      <div className="text-center">
        <Button 
          variant="outline" 
          className="border-pink-500 text-pink-500 hover:bg-pink-50 bg-transparent px-12 py-2 text-sm tracking-wider"
        >
          CUSTOMIZE
        </Button>
      </div>
    </section>
  )
}