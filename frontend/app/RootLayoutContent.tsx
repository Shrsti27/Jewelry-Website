"use client"

import type React from "react"

import { useEffect } from "react"
import { Analytics } from "@vercel/analytics/next"
import { useAppDispatch } from "@/lib/hooks"
import { setCurrency } from "@/lib/slices/currencySlice"

export function RootLayoutContent({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  const dispatch = useAppDispatch()

  useEffect(() => {
    // Load saved currency from localStorage
    const savedCurrency = localStorage.getItem("selectedCurrency")
    if (savedCurrency) {
      const currencies: any = {
        USD: { code: "USD", symbol: "$", rate: 1, country: "US" },
        EUR: { code: "EUR", symbol: "€", rate: 0.92, country: "EU" },
        GBP: { code: "GBP", symbol: "£", rate: 0.79, country: "UK" },
        INR: { code: "INR", symbol: "₹", rate: 83.12, country: "IN" },
        AUD: { code: "AUD", symbol: "A$", rate: 1.53, country: "AU" },
        CAD: { code: "CAD", symbol: "C$", rate: 1.36, country: "CA" },
      }
      if (currencies[savedCurrency]) {
        dispatch(setCurrency(currencies[savedCurrency]))
      }
    }
  }, [dispatch])

  return (
    <>
      {children}
      <Analytics />
    </>
  )
}
