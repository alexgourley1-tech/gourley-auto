import { useMemo, useState } from "react"
import type { Vehicle } from "../data/types"
import { formatCents } from "../lib/format"
import { estimatePayment } from "../lib/payments"
import { vehicleHeading } from "../lib/vehicles"

const TERMS = [24, 36, 48, 60, 72, 84]

function moneyInput(value: string) {
  const cleaned = value.replace(/[$,\s]/g, "")
  if (!cleaned) return 0
  const n = Number(cleaned)
  return Number.isFinite(n) ? Math.max(0, n) : 0
}

export function PaymentEstimator({
  vehicles,
  initialId = "",
}: {
  vehicles: Vehicle[]
  initialId?: string
}) {
  const starting = vehicles.find((v) => v.id === initialId)
  const [vehicleId, setVehicleId] = useState(starting?.id ?? "")
  const [price, setPrice] = useState(starting?.priceCad != null ? String(starting.priceCad) : "")
  const [down, setDown] = useState("0")
  const [trade, setTrade] = useState("0")
  const [term, setTerm] = useState(60)
  const [rate, setRate] = useState("")
  const [includeHst, setIncludeHst] = useState(true)

  const rateNumber = rate.trim() === "" ? null : Number(rate)
  const rateValid = rateNumber !== null && Number.isFinite(rateNumber) && rateNumber >= 0 && rateNumber <= 40

  const estimate = useMemo(() => {
    if (!rateValid || rateNumber === null) return null
    return estimatePayment({
      price: moneyInput(price),
      down: moneyInput(down),
      trade: moneyInput(trade),
      annualRatePercent: rateNumber,
      months: term,
      includeHst,
    })
  }, [price, down, trade, term, rateNumber, rateValid, includeHst])

  function onVehicle(id: string) {
    setVehicleId(id)
    const vehicle = vehicles.find((v) => v.id === id)
    if (vehicle?.priceCad != null) setPrice(String(vehicle.priceCad))
  }

  return (
    <div className="estimator">
      <div className="estimator-form">
        <label>
          Use a vehicle's advertised price
          <select value={vehicleId} onChange={(e) => onVehicle(e.target.value)}>
            <option value="">Type a price instead</option>
            {vehicles.map((v) => (
              <option key={v.id} value={v.id}>
                {vehicleHeading(v)}
                {v.priceCad != null ? ` — ${v.priceCad.toLocaleString("en-CA")}` : ""}
              </option>
            ))}
          </select>
        </label>
        <label>
          Advertised price (CAD)
          <input inputMode="decimal" value={price} onChange={(e) => setPrice(e.target.value)} />
        </label>
        <label>
          Down payment (CAD)
          <input inputMode="decimal" value={down} onChange={(e) => setDown(e.target.value)} />
        </label>
        <label>
          Trade-in allowance (CAD)
          <input inputMode="decimal" value={trade} onChange={(e) => setTrade(e.target.value)} />
        </label>
        <label>
          Term
          <select value={term} onChange={(e) => setTerm(Number(e.target.value))}>
            {TERMS.map((months) => (
              <option key={months} value={months}>
                {months} months
              </option>
            ))}
          </select>
        </label>
        <label>
          Interest rate (% per year)
          <input
            inputMode="decimal"
            placeholder="Type a rate"
            value={rate}
            onChange={(e) => setRate(e.target.value)}
            aria-describedby="rate-hint"
          />
        </label>
        <p id="rate-hint" className="hint">
          Example only. Type a rate you were quoted. Gourley Automotive has not published a rate.
        </p>
        <label className="check">
          <input type="checkbox" checked={includeHst} onChange={(e) => setIncludeHst(e.target.checked)} />
          <span>Add Ontario HST (13%) to the advertised price</span>
        </label>
      </div>
      <div className="estimator-result" aria-live="polite">
        {rate.trim() === "" && <p className="result-empty">Enter a yearly interest rate to see a monthly estimate.</p>}
        {rate.trim() !== "" && !rateValid && (
          <p className="result-empty">Enter a rate from 0 to 40, such as 8.99.</p>
        )}
        {estimate && (
          <>
            <p className="monthly">{formatCents(estimate.paymentCents)}</p>
            <p className="monthly-label">estimated per month, for {term} months</p>
            <dl className="breakdown">
              <div>
                <dt>Advertised price</dt>
                <dd>{formatCents(estimate.priceCents)}</dd>
              </div>
              <div>
                <dt>{includeHst ? "Ontario HST (13%)" : "Ontario HST"}</dt>
                <dd>{includeHst ? formatCents(estimate.hstCents) : "Not included"}</dd>
              </div>
              <div>
                <dt>Down payment</dt>
                <dd>{formatCents(estimate.downCents)}</dd>
              </div>
              <div>
                <dt>Trade-in allowance</dt>
                <dd>{formatCents(estimate.tradeCents)}</dd>
              </div>
              <div>
                <dt>Amount financed</dt>
                <dd>{formatCents(estimate.principalCents)}</dd>
              </div>
              <div>
                <dt>Total of payments</dt>
                <dd>{formatCents(estimate.totalPaymentsCents)}</dd>
              </div>
              <div>
                <dt>Interest</dt>
                <dd>{formatCents(estimate.interestCents)}</dd>
              </div>
            </dl>
          </>
        )}
        <p className="fine">
          Ontario HST is 13%. This adds it to the advertised price when the box is checked, then subtracts the down
          payment and trade allowance. Licensing is not included. A lender may treat a trade-in differently. This is
          not a credit offer.
        </p>
      </div>
    </div>
  )
}
