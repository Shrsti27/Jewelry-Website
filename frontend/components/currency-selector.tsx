"use client"

import { useAppDispatch, useAppSelector } from "@/lib/hooks"
import { setCurrency } from "@/lib/slices/currencySlice"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Globe } from "lucide-react"

const currencies = [
  { code: "USD", symbol: "$", rate: 1, country: "US" },
  { code: "EUR", symbol: "€", rate: 0.92, country: "EU" },
  { code: "GBP", symbol: "£", rate: 0.79, country: "UK" },
  { code: "INR", symbol: "₹", rate: 83.12, country: "IN" },
  { code: "AUD", symbol: "A$", rate: 1.53, country: "AU" },
  { code: "CAD", symbol: "C$", rate: 1.36, country: "CA" },
]

export function CurrencySelector() {
  const dispatch = useAppDispatch()
  const currentCurrency = useAppSelector((state) => state.currency)

  const handleCurrencyChange = (code: string) => {
    const selected = currencies.find((c) => c.code === code)
    if (selected) {
      dispatch(setCurrency(selected))
      localStorage.setItem("selectedCurrency", code)
    }
  }

  return (
    <Select value={currentCurrency.code} onValueChange={handleCurrencyChange} >
      <SelectTrigger className="w-24 border-none text-white [&>span]:text-white [&>svg]:text-white">
        <SelectValue  />
      </SelectTrigger>
      <SelectContent  >
      
        {currencies.map((currency) => (
          
          <SelectItem key={currency.code} value={currency.code} className="text-white"  >
             <Globe className="text-white"/> {currency.code}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  )
}
