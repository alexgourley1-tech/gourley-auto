import { useMemo, useState } from "react"
import { Seo } from "../components/Seo"
import { VehicleCard } from "../components/VehicleCard"
import { dealership } from "../data/dealership"
import { vehicles } from "../data/inventory"
import { vehicleTitle } from "../lib/vehicles"

const bodyOrder = ["SUV", "Truck", "Car", "Wagon", "Van"]

function numberOrNull(value: string) {
  const cleaned = value.replace(/[$,\s]/g, "")
  if (!cleaned) return null
  const n = Number(cleaned)
  return Number.isFinite(n) ? n : null
}

export function InventoryPage() {
  const [query, setQuery] = useState("")
  const [make, setMake] = useState("all")
  const [body, setBody] = useState("all")
  const [minPrice, setMinPrice] = useState("")
  const [maxPrice, setMaxPrice] = useState("")

  const makes = useMemo(
    () => [...new Set(vehicles.map((v) => v.make).filter(Boolean))].sort((a, b) => a.localeCompare(b, "en-CA")),
    [],
  )
  const bodies = useMemo(() => {
    const present = new Set(vehicles.map((v) => v.bodyGroup).filter(Boolean))
    return [...bodyOrder.filter((g) => present.has(g)), ...[...present].filter((g) => !bodyOrder.includes(g))]
  }, [])

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    const min = numberOrNull(minPrice)
    const max = numberOrNull(maxPrice)
    return vehicles.filter((v) => {
      if (v.hidden) return false
      if (make !== "all" && v.make !== make) return false
      if (body !== "all" && v.bodyGroup !== body) return false
      if (min !== null && (v.priceCad === null || v.priceCad < min)) return false
      if (max !== null && (v.priceCad === null || v.priceCad > max)) return false
      if (!q) return true
      const hay = [v.year, v.make, v.model, v.trim, v.stockNumber, v.colour, v.vin, vehicleTitle(v)]
        .join(" ")
        .toLowerCase()
      return hay.includes(q)
    })
  }, [query, make, body, minPrice, maxPrice])

  const filtersOn = query || make !== "all" || body !== "all" || minPrice || maxPrice

  function clear() {
    setQuery("")
    setMake("all")
    setBody("all")
    setMinPrice("")
    setMaxPrice("")
  }

  return (
    <div className="page">
      <Seo
        title={`Used vehicles for sale in Bethany | ${dealership.name}`}
        description={`${vehicles.length} used vehicles at Gourley Automotive, 1450 Highway 7A, Bethany, Ontario. Prices in Canadian dollars.`}
      />
      <header className="page-head">
        <h1>Vehicles for sale</h1>
        <p>
          {vehicles.length} {vehicles.length === 1 ? "vehicle" : "vehicles"} at the shop in {dealership.locality}.{" "}
          {dealership.priceNote}
        </p>
      </header>
      <form className="filters" onSubmit={(e) => e.preventDefault()}>
        <label>
          Search
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Make, model, or stock number"
          />
        </label>
        <label>
          Make
          <select value={make} onChange={(e) => setMake(e.target.value)}>
            <option value="all">Any make</option>
            {makes.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </label>
        <label>
          Body type
          <select value={body} onChange={(e) => setBody(e.target.value)}>
            <option value="all">Any body type</option>
            {bodies.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </label>
        <label>
          Min price
          <input inputMode="numeric" value={minPrice} onChange={(e) => setMinPrice(e.target.value)} placeholder="Any" />
        </label>
        <label>
          Max price
          <input
            inputMode="numeric"
            value={maxPrice}
            onChange={(e) => setMaxPrice(e.target.value)}
            placeholder="Any"
          />
        </label>
      </form>
      <p className="result-count">
        Showing {filtered.length} of {vehicles.length}
        {filtersOn && (
          <>
            {" "}
            <button type="button" className="text-btn" onClick={clear}>
              Clear filters
            </button>
          </>
        )}
      </p>
      {filtered.length === 0 ? (
        <p className="empty">Nothing matches those filters.</p>
      ) : (
        <ul className="vgrid">
          {filtered.map((vehicle) => (
            <li key={vehicle.id}>
              <VehicleCard vehicle={vehicle} />
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
