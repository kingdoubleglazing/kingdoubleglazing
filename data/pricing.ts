export type OptionKey = string

export const SECOND_STOREY_SURCHARGE = 150 // flat per window, used as fallback default

// Optional acoustic PVB laminate upgrade for glass that doesn't already include it.
// Adds 30 to 40% to the option's price per m² (not to the second-storey surcharge), so the
// quote is shown as a range. The low end is what the form submits and the server re-checks.
export const ACOUSTIC_UPGRADE_PCT_LOW = 30
export const ACOUSTIC_UPGRADE_PCT_HIGH = 40

export function ratePerSqm(pricePerSqm: number, upgradePct: number): number {
  return Math.round(pricePerSqm * (1 + upgradePct / 100))
}

/** [low, high] price per m². Without the upgrade both ends are the plain price. */
export function rateRange(pricePerSqm: number, acousticUpgrade: boolean): [number, number] {
  return acousticUpgrade
    ? [ratePerSqm(pricePerSqm, ACOUSTIC_UPGRADE_PCT_LOW), ratePerSqm(pricePerSqm, ACOUSTIC_UPGRADE_PCT_HIGH)]
    : [pricePerSqm, pricePerSqm]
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
