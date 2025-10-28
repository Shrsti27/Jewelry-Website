// "use client"

// import { useState, useEffect } from "react"
// import Link from "next/link"
// import { useAppSelector } from "@/lib/hooks"
// import { Search, Heart, ShoppingBag, User, Menu, X, Facebook, Instagram, Youtube, Twitter, FacebookIcon, ChevronRight, ChevronLeft } from "lucide-react"
// import { CurrencySelector } from "./currency-selector"
// import Image from "next/image"
// const contacticon = require("@/assets/Vector.png")

// export function Header() {
//   const [isMenuOpen, setIsMenuOpen] = useState(false)
//   const [isScrolled, setIsScrolled] = useState(false)
//   const cartItems = useAppSelector((state) => state.cart.items)
//   const wishlistItems = useAppSelector((state) => state.wishlist.items)
//   const isAuthenticated = useAppSelector((state) => state.auth.isAuthenticated)

//   useEffect(() => {
//     const handleScroll = () => {
//       setIsScrolled(window.scrollY > 0)
//     }
//     window.addEventListener("scroll", handleScroll)
//     return () => window.removeEventListener("scroll", handleScroll)
//   }, [])

//   return (
//     <header
//       className={`sticky top-0 z-50 w-full transition-all duration-300 ${
//         isScrolled ? "bg-transparent shadow-md" : "bg-transparent"
//       }`}
//     >
//       {/* Top banner */}
//       <div className="bg-accent text-accent-foreground py-2 px-4 text-center text-sm flex items-center justify-between gap-4">
//         <div className="flex items-center justify-center gap-2">
//           <FacebookIcon className="h-5 w-5"/>
//           <Instagram className="h-5 w-5"/>
//           <Youtube className="h-5 w-5"/>
//           <Twitter className="h-5 w-5"/>
//         </div>
//         <div className="flex items-center justify-between gap-20">
//        <ChevronLeft/>  SIGNUP AND GET 10% OFF <ChevronRight/> </div>
//         <CurrencySelector />
//       </div>

//       {/* Main header */}
//       <nav className="flex flex-col justify-center items-center ">

//         {/* Logo, contact, icons */}
//       <div className="flex items-center justify-between px-4 md:px-8 py-4">
//         <Link href="/"><Image src={contacticon} alt="conatct" height={5} width={5}></Image>Contact</Link>
//         {/* Logo */}
//         <Link href="/" className="text-2xl font-bold tracking-wider text-foreground">
//           NIORA
//         </Link>

//           {/* Right icons */}
//         <div className="flex items-center gap-4">
//           <Link href="/search" className="p-2 hover:bg-muted rounded-lg transition">
//             <Search size={20} />
//           </Link>
//           <Link href="/wishlist" className="relative p-2 hover:bg-muted rounded-lg transition">
//             <Heart size={20} />
//             {wishlistItems.length > 0 && (
//               <span className="absolute top-0 right-0 bg-accent text-accent-foreground text-xs rounded-full w-5 h-5 flex items-center justify-center">
//                 {wishlistItems.length}
//               </span>
//             )}
//           </Link>
//           <Link href="/cart" className="relative p-2 hover:bg-muted rounded-lg transition">
//             <ShoppingBag size={20} />
//             {cartItems.length > 0 && (
//               <span className="absolute top-0 right-0 bg-accent text-accent-foreground text-xs rounded-full w-5 h-5 flex items-center justify-center">
//                 {cartItems.length}
//               </span>
//             )}
//           </Link>
//           <Link href={isAuthenticated ? "/account" : "/login"} className="p-2 hover:bg-muted rounded-lg transition">
//             <User size={20} />
//           </Link>

//           {/* Mobile menu button */}
//           <button
//             className="md:hidden p-2 hover:bg-muted rounded-lg transition"
//             onClick={() => setIsMenuOpen(!isMenuOpen)}
//           >
//             {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
//           </button>
//         </div>

       

      
//       </div>

//       <div>
//          {/* Desktop Navigation */}
//         <div className="hidden md:flex items-center gap-8">
//           <Link href="/new-arrival" className="text-sm font-medium hover:text-accent transition">
//             NEW ARRIVAL
//           </Link>
//           <Link href="/custom" className="text-sm font-medium hover:text-accent transition">
//             CUSTOM JEWELRY
//           </Link>
//           <Link href="/try-at-home" className="text-sm font-medium hover:text-accent transition">
//             TRY AT HOME
//           </Link>
//           <Link href="/education" className="text-sm font-medium hover:text-accent transition">
//             EDUCATION HUB
//           </Link>
//           <Link href="/about" className="text-sm font-medium hover:text-accent transition">
//             ABOUT US
//           </Link>
//         </div>
//       </div>
//       </nav>

//       {/* Mobile Navigation */}
//       {isMenuOpen && (
//         <div className="md:hidden border-t border-border">
//           <div className="flex flex-col gap-4 px-4 py-4">
//             <Link href="/new-arrival" className="text-sm font-medium hover:text-accent transition">
//               NEW ARRIVAL
//             </Link>
//             <Link href="/custom" className="text-sm font-medium hover:text-accent transition">
//               CUSTOM JEWELRY
//             </Link>
//             <Link href="/try-at-home" className="text-sm font-medium hover:text-accent transition">
//               TRY AT HOME
//             </Link>
//             <Link href="/education" className="text-sm font-medium hover:text-accent transition">
//               EDUCATION HUB
//             </Link>
//             <Link href="/about" className="text-sm font-medium hover:text-accent transition">
//               ABOUT US
//             </Link>
//           </div>
//         </div>
//       )}
//     </header>
//   )
// }

"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Facebook,
  Instagram,
  Youtube,
  Twitter,
  ChevronLeft,
  ChevronRight,
  Search,
  Heart,
  ShoppingBag,
  User,
  Menu,
  X,
} from "lucide-react";
import { useAppSelector } from "@/lib/hooks";
import { CurrencySelector } from "./currency-selector";
import contacticon from "@/public/assets/Vector.png"
import Image from "next/image";

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const cartItems = useAppSelector((state) => state.cart.items);
  const wishlistItems = useAppSelector((state) => state.wishlist.items);
  const isAuthenticated = useAppSelector((state) => state.auth.isAuthenticated);

  return (
    <header className="absolute top-0 left-0 w-full text-white z-50">

      {/* Top Announcement Bar */}
      <div className="bg-[#d50032] flex items-center justify-between px-4 py-2 text-xs md:text-sm">

        {/* Social */}
        <div className="flex gap-2 opacity-90">
          <Facebook className="w-4 h-4" />
          <Instagram className="w-4 h-4" />
          <Youtube className="w-4 h-4" />
          <Twitter className="w-4 h-4" />
        </div>

        {/* Promo */}
        <div className="hidden md:flex items-center gap-2 tracking-wide">
          <ChevronLeft size={16} />
          SIGNUP AND GET 10% OFF
          <ChevronRight size={16} />
        </div>

        {/* Currency Selector */}
        <div className="flex items-center">
          <CurrencySelector />
        </div>
      </div>

      {/* Middle Section */}
      <div className="flex items-center justify-between py-4 px-40">

        {/* Contact */}
        <Link href="/" className="flex items-center gap-2 text-sm">
          <Image src={contacticon} alt="contact" width={25} height={25}/>
          CONTACT
        </Link>

        {/* Logo */}
        <Link href="/" className="text-4xl font-normal tracking-[6px]">
          NIORA
        </Link>

        {/* Icons */}
        <div className="hidden md:flex items-center gap-5">

          <Link href="/search">
            <Search className="w-5 h-5" />
          </Link>

          <Link href="/wishlist" className="relative">
            <Heart className="w-5 h-5" />
            {!!wishlistItems.length && (
              <span className="absolute -top-2 -right-2 bg-[#d50032] text-white text-xs rounded-full px-1">
                {wishlistItems.length}
              </span>
            )}
          </Link>
<Link href={isAuthenticated ? "/account" : "/login"}>
            <User className="w-5 h-5" />
          </Link>
          <Link href="/cart" className="relative">
            <ShoppingBag className="w-5 h-5" />
            {!!cartItems.length && (
              <span className="absolute -top-2 -right-2 bg-[#d50032] text-white text-xs rounded-full px-1">
                {cartItems.length}
              </span>
            )}
          </Link>

          
        </div>

        {/* Mobile Menu Icon */}
        <button
          className="md:hidden"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Navigation Links */}
      <div className="hidden md:flex justify-center gap-40 pb-3 text-sm tracking-wide font-hanken">
        <Link href="/new-arrival">NEW ARRIVAL</Link>
        <Link href="/custom">CUSTOM JEWELLERY</Link>
        <Link href="/try-at-home">TRY AT HOME</Link>
        <Link href="/education">EDUCATION HUB</Link>
        <Link href="/about">ABOUT US</Link>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-black/80 text-white border-t py-3 px-6 flex flex-col gap-4">
          <Link href="/new-arrival">NEW ARRIVAL</Link>
          <Link href="/custom">CUSTOM JEWELLERY</Link>
          <Link href="/try-at-home">TRY AT HOME</Link>
          <Link href="/education">EDUCATION HUB</Link>
          <Link href="/about">ABOUT US</Link>
        </div>
      )}
    </header>
  );
}
