const whole = new Intl.NumberFormat("en-CA", {
  style: "currency",
  currency: "CAD",
  maximumFractionDigits: 0,
})

const cents = new Intl.NumberFormat("en-CA", {
  style: "currency",
  currency: "CAD",
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
})

const km = new Intl.NumberFormat("en-CA")

export function formatCad(amount: number) {
  return Number.isInteger(amount) ? whole.format(amount) : cents.format(amount)
}

export function formatCents(amountCents: number) {
  return cents.format(amountCents / 100)
}

export function formatKm(kilometres: number) {
  return `${km.format(kilometres)} km`
}
