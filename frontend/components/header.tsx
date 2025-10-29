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
