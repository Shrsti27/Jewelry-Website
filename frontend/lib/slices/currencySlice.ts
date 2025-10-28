import { createSlice, type PayloadAction } from "@reduxjs/toolkit"

interface CurrencyState {
  code: string
  symbol: string
  rate: number
  country: string
}

const initialState: CurrencyState = {
  code: "USD",
  symbol: "$",
  rate: 1,
  country: "US",
}

const currencySlice = createSlice({
  name: "currency",
  initialState,
  reducers: {
    setCurrency: (state, action: PayloadAction<CurrencyState>) => {
      state.code = action.payload.code
      state.symbol = action.payload.symbol
      state.rate = action.payload.rate
      state.country = action.payload.country
    },
  },
})

export const { setCurrency } = currencySlice.actions
export default currencySlice.reducer
