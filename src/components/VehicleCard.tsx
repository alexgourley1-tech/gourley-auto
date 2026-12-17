import { Link } from "react-router-dom"
import type { Vehicle } from "../data/types"
import { dealership } from "../data/dealership"
import { formatCad, formatKm } from "../lib/format"
import { statusLabel, vehicleHeading, vehicleTitle } from "../lib/vehicles"
import { VehicleImage } from "./Photos"

export function VehicleCard({ vehicle }: { vehicle: Vehicle }) {
  const heading = vehicleHeading(vehicle)
  const title = vehicleTitle(vehicle)
  return (
    <Link to={`/inventory/${vehicle.id}`} className="vcard" data-stock={vehicle.stockNumber}>
      <div className="vcard-media">
        <VehicleImage src={vehicle.images[0]} alt={title ? `Photo of ${title}` : "Vehicle photo"} />
        <div className="badges">
          {vehicle.status !== "available" && (
            <span className={`badge ${vehicle.status}`}>{statusLabel(vehicle.status)}</span>
          )}
          {vehicle.condition && <span className="badge condition">{vehicle.condition}</span>}
        </div>
      </div>
      <div className="vcard-body">
        <h2>{heading || "Vehicle"}</h2>
        {vehicle.trim ? <p className="trim">{vehicle.trim}</p> : null}
        <p className="price">
          {vehicle.priceCad === null ? "Call for price" : formatCad(vehicle.priceCad)}
        </p>
        <p className="price-note">{dealership.priceNote}</p>
        <ul className="meta">
          {vehicle.km !== null && <li>{formatKm(vehicle.km)}</li>}
          {vehicle.bodyGroup && <li>{vehicle.bodyGroup}</li>}
          {vehicle.transmission && <li>{vehicle.transmission}</li>}
        </ul>
        <p className="stock">Stock {vehicle.stockNumber}</p>
      </div>
    </Link>
  )
}
