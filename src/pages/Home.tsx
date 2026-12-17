import { Link } from "react-router-dom"
import { Seo } from "../components/Seo"
import { VehicleCard } from "../components/VehicleCard"
import { VehicleImage } from "../components/Photos"
import { dealership } from "../data/dealership"
import { vehicles } from "../data/inventory"
import { vehicleTitle } from "../lib/vehicles"

export function Home() {
  const hero = vehicles.find((v) => v.stockNumber === dealership.heroStockNumber) ?? vehicles[0]
  const featured = vehicles.slice(0, 4)
  return (
    <>
      <Seo title={dealership.seo.title} description={dealership.seo.description} />
      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow">Bethany, Ontario · Since {dealership.founded}</p>
          <h1>A straight answer and a solid vehicle.</h1>
          <p className="lead">
            Gourley Automotive is a family shop on Highway 7A. We sell used vehicles and we service what people drive
            around here — all makes, without the runaround.
          </p>
          <div className="cta-row">
            <Link className="btn btn-primary" to="/inventory">
              Browse inventory
            </Link>
            <Link className="btn btn-white" to="/contact#test-drive">
              Book a test drive
            </Link>
            <a className="btn btn-ghost" href={`tel:${dealership.phones.mainTel}`}>
              Call us
            </a>
          </div>
          <p className="hero-place">
            {dealership.street}, {dealership.locality} · 15 minutes west of Peterborough
          </p>
        </div>
        {hero && (
          <figure className="hero-photo">
            <VehicleImage src={hero.images[0]} alt={vehicleTitle(hero)} eager />
            <figcaption>
              On the lot: {vehicleTitle(hero)}
              {hero.priceCad != null ? ` · $${hero.priceCad.toLocaleString("en-CA")}` : ""}
            </figcaption>
          </figure>
        )}
      </section>

      <section className="band">
        <div className="section-head">
          <h2>What we do</h2>
          <p>Please give us a call — we're happy to chat about your vehicle needs.</p>
        </div>
        <ul className="services">
          {dealership.services.map((service) => (
            <li key={service.title}>
              <h3>{service.title}</h3>
              <p>{service.text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="band band-paper">
        <div className="section-head">
          <h2>On the lot</h2>
          <p>
            <Link to="/inventory">Browse the full inventory</Link>.
          </p>
        </div>
        <ul className="vgrid">
          {featured.map((vehicle) => (
            <li key={vehicle.id}>
              <VehicleCard vehicle={vehicle} />
            </li>
          ))}
        </ul>
      </section>

      <section className="quote-band">
        <blockquote>
          <p>We are worth the drive.</p>
          <footer>15 minutes west of Peterborough on Highway 7A.</footer>
        </blockquote>
      </section>
    </>
  )
}
