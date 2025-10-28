"use client"

import { useEffect } from "react"
import { useAppDispatch } from "@/lib/hooks"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { HeroSection } from "@/components/sections/hero-section"
import { FeaturedProducts } from "@/components/sections/featured-products"
import { ShopByShape } from "@/components/sections/shop-by-shape"
import { ShopByCategory } from "@/components/sections/shop-by-category"
import { CustomizeSection } from "@/components/sections/customize-section"
import { BrillanceSection } from "@/components/sections/brillance-section"
import { TestimonialsSection } from "@/components/sections/testimonials-section"
import { BlogSection } from "@/components/sections/blog-section"
import { FeaturesSection } from "@/components/sections/features-section"

export default function Home() {
  const dispatch = useAppDispatch()

  useEffect(() => {
    // Load cart and wishlist from localStorage
    const savedCart = localStorage.getItem("cart")
    const savedWishlist = localStorage.getItem("wishlist")

    if (savedCart) {
      try {
        const cartData = JSON.parse(savedCart)
        // dispatch(loadCart(cartData));
      } catch (e) {
        console.error("Failed to load cart:", e)
      }
    }

    if (savedWishlist) {
      try {
        const wishlistData = JSON.parse(savedWishlist)
        // dispatch(loadWishlist(wishlistData));
      } catch (e) {
        console.error("Failed to load wishlist:", e)
      }
    }
  }, [dispatch])

  return (
    <main className="min-h-screen bg-background">
      <Header />
      <HeroSection />
      <FeaturedProducts />
      <ShopByShape />
      <ShopByCategory />
      <CustomizeSection />
      <BrillanceSection />
      <TestimonialsSection />
      <BlogSection />
      <FeaturesSection />
      <Footer />
    </main>
  )
}
