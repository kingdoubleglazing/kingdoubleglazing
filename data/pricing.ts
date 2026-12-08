export type OptionKey = string

export const SECOND_STOREY_SURCHARGE = 150 // flat per window, used as fallback default

// Optional acoustic PVB laminate upgrade for glass that doesn't already include it.
// Adds this percentage to the option's price per m² (not to the second-storey surcharge).
export const ACOUSTIC_UPGRADE_PCT = 35

export function ratePerSqm(pricePerSqm: number, acousticUpgrade: boolean): number {
  return acousticUpgrade ? Math.round(pricePerSqm * (1 + ACOUSTIC_UPGRADE_PCT / 100)) : pricePerSqm
}

export interface WindowRow {
  heightMm: number
  widthMm: number
  quantity: number
  secondStorey: boolean
}

export function calculateQuote(pricePerSqm: number, rows: WindowRow[], secondStoreySurcharge = SECOND_STOREY_SURCHARGE): number {
  return rows.reduce((total, row) => {
    const sqm = (row.heightMm / 1000) * (row.widthMm / 1000)
    const rowBase = sqm * pricePerSqm * row.quantity
    const surcharge = row.secondStorey ? secondStoreySurcharge * row.quantity : 0
    return total + rowBase + surcharge
  }, 0)
}
