/** Ontario HST on a dealer sale. Licensing is not part of this estimate. */
export const ONTARIO_HST = 0.13

export type EstimateInput = {
  price: number
  down: number
  trade: number
  annualRatePercent: number
  months: number
  includeHst: boolean
}

export type Estimate = {
  priceCents: number
  hstCents: number
  downCents: number
  tradeCents: number
  principalCents: number
  paymentCents: number
  totalPaymentsCents: number
  interestCents: number
}

function dollarsToCents(amount: number) {
  return Math.round(amount * 100)
}

export function estimatePayment(input: EstimateInput): Estimate {
  const priceCents = dollarsToCents(Math.max(0, input.price))
  const hstCents = input.includeHst ? Math.round((priceCents * 13) / 100) : 0
  const downCents = dollarsToCents(Math.max(0, input.down))
  const tradeCents = dollarsToCents(Math.max(0, input.trade))
  const principalCents = Math.max(0, priceCents + hstCents - downCents - tradeCents)
  const months = Math.max(0, Math.round(input.months))
  const monthlyRate = input.annualRatePercent / 100 / 12
  const principal = principalCents / 100
  let payment = 0
  if (principal > 0 && months > 0) {
    if (monthlyRate === 0) {
      payment = principal / months
    } else {
      const factor = (1 + monthlyRate) ** months
      payment = (principal * monthlyRate * factor) / (factor - 1)
    }
  }
  const paymentCents = Math.round(payment * 100)
  const totalPaymentsCents = paymentCents * months
  const interestCents = Math.max(0, totalPaymentsCents - principalCents)
  return {
    priceCents,
    hstCents,
    downCents,
    tradeCents,
    principalCents,
    paymentCents,
    totalPaymentsCents,
    interestCents,
  }
}
