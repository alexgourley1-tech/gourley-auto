import { useState } from "react"
import { Link, useParams } from "react-router-dom"
import { PhotosSoon, VehicleImage } from "../components/Photos"
import { Seo } from "../components/Seo"
import { dealership } from "../data/dealership"
import { vehicles } from "../data/inventory"
import { formatCad, formatKm } from "../lib/format"
import { statusLabel, vehicleHeading, vehicleTitle } from "../lib/vehicles"

export function VehiclePage() {
  const { id } = useParams()
  const vehicle = vehicles.find((v) => v.id === id && !v.hidden)
  const [photo, setPhoto] = useState(0)

  if (!vehicle) {
    return (
      <div className="page">
        <Seo title={`Vehicle not listed | ${dealership.name}`} />
        <h1>That vehicle is not listed</h1>
        <p>It may have been sold or taken off the site.</p>
        <Link className="btn btn-primary" to="/inventory">
          Back to inventory
        </Link>
      </div>
    )
  }

  const title = vehicleTitle(vehicle)
  const index = Math.min(photo, Math.max(0, vehicle.images.length - 1))
  const rows = [
    { label: "Stock number", value: vehicle.stockNumber },
    { label: "Status", value: statusLabel(vehicle.status) },
    { label: "Condition", value: vehicle.condition },
    { label: "Year", value: vehicle.year ? String(vehicle.year) : "" },
    { label: "Make", value: vehicle.make },
    { label: "Model", value: vehicle.model },
    { label: "Trim", value: vehicle.trim },
    { label: "Kilometres", value: vehicle.km === null ? "" : formatKm(vehicle.km) },
    { label: "Body", value: vehicle.bodyType },
    { label: "Type", value: vehicle.vehicleType },
    { label: "Colour", value: vehicle.colour },
    { label: "Interior", value: vehicle.interiorColour },
    { label: "Transmission", value: vehicle.transmission },
    { label: "Fuel", value: vehicle.fuel },
    { label: "Drivetrain", value: vehicle.drivetrain },
    { label: "Engine", value: vehicle.engine },
    { label: "VIN", value: vehicle.vin },
  ].filter((row) => row.value.trim())

  return (
    <div className="page">
      <Seo
        title={`${title} | ${dealership.name}`}
        description={`${title} at Gourley Automotive in Bethany, Ontario. Stock ${vehicle.stockNumber}.`}
      />
      <p className="crumb">
        <Link to="/inventory">Inventory</Link>
      </p>
      <div className="detail">
        <div className="gallery">
          {vehicle.images.length === 0 ? (
            <PhotosSoon />
          ) : (
            <>
              <VehicleImage src={vehicle.images[index]} alt={`${title}, photo ${index + 1} of ${vehicle.images.length}`} eager />
              {vehicle.images.length > 1 && (
                <div className="thumbs" role="list">
                  {vehicle.images.map((src, i) => (
                    <button
                      key={src}
                      type="button"
                      role="listitem"
                      className={i === index ? "on" : ""}
                      aria-label={`Photo ${i + 1} of ${vehicle.images.length}`}
                      aria-current={i === index}
                      onClick={() => setPhoto(i)}
                    >
                      <VehicleImage src={src} alt="" />
                    </button>
                  ))}
                </div>
              )}
            </>
          )}
        </div>
        <div className="detail-copy">
          <div className="badges inline">
            {vehicle.status !== "available" && (
              <span className={`badge ${vehicle.status}`}>{statusLabel(vehicle.status)}</span>
            )}
            {vehicle.condition && <span className="badge condition">{vehicle.condition}</span>}
          </div>
          <h1>{vehicleHeading(vehicle)}</h1>
          {vehicle.trim ? <p className="trim">{vehicle.trim}</p> : null}
          <p className="price detail-price">
            {vehicle.priceCad === null ? "Call for price" : formatCad(vehicle.priceCad)}
          </p>
          {vehicle.listPriceCad != null && vehicle.priceCad != null && vehicle.listPriceCad !== vehicle.priceCad && (
            <p className="was">List price {formatCad(vehicle.listPriceCad)}</p>
          )}
          <p className="price-note">{dealership.priceNote}</p>
          <div className="cta-row">
            <a className="btn btn-primary" href={`tel:${dealership.phones.mainTel}`}>
              Call {dealership.phones.mainDisplay}
            </a>
            <Link className="btn btn-line" to={`/contact?vehicle=${vehicle.id}#test-drive`}>
              Book a test drive
            </Link>
          </div>
          <dl className="specs">
            {rows.map((row) => (
              <div key={row.label}>
                <dt>{row.label}</dt>
                <dd>{row.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
      {vehicle.description && (
        <section className="listing-notes">
          <h2>Listing notes</h2>
          <p className="notes">{vehicle.description}</p>
        </section>
      )}
    </div>
  )
}
