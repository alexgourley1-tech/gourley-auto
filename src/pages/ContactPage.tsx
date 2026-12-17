import { FormEvent, useEffect, useMemo, useState } from "react"
import { useSearchParams } from "react-router-dom"
import { Seo } from "../components/Seo"
import { dealership } from "../data/dealership"
import { vehicles } from "../data/inventory"
import { SALES_FORM_ACTION, thanksUrl, validEmail } from "../lib/forms"
import type { Vehicle } from "../data/types"
import { vehicleTitle } from "../lib/vehicles"

const topics = ["Question", "Trade-in", "Financing", "Service", "Something else"]

function vehicleSummary(vehicle: Vehicle) {
  return `${vehicleTitle(vehicle)} (stock ${vehicle.stockNumber})`
}

function Honey() {
  return (
    <input
      className="honey"
      type="text"
      name="_honey"
      tabIndex={-1}
      autoComplete="off"
      aria-hidden="true"
      defaultValue=""
    />
  )
}

function useReplyTo() {
  const [email, setEmail] = useState("")
  return { email, setEmail }
}

export function ContactPage() {
  const [params] = useSearchParams()
  const presetId = vehicles.some((v) => v.id === params.get("vehicle")) ? params.get("vehicle")! : ""
  const [vehicleId, setVehicleId] = useState(presetId)
  useEffect(() => {
    if (presetId) setVehicleId(presetId)
  }, [presetId])
  const [driveError, setDriveError] = useState("")
  const [contactError, setContactError] = useState("")
  const driveReply = useReplyTo()
  const contactReply = useReplyTo()
  const chosen = vehicles.find((v) => v.id === vehicleId)
  const mapSrc = useMemo(
    () => `https://maps.google.com/maps?q=${encodeURIComponent(dealership.mapQuery)}&z=14&output=embed`,
    [],
  )

  function reject(event: FormEvent<HTMLFormElement>, setError: (message: string) => void) {
    const data = new FormData(event.currentTarget)
    if (String(data.get("_honey") || "").trim()) {
      event.preventDefault()
      window.location.assign(String(data.get("_next") || "/thanks"))
      return true
    }
    const name = String(data.get("Name") || "").trim()
    const phone = String(data.get("Phone") || "").trim()
    const email = String(data.get("email") || "").trim()
    if (!name || !phone || !email) {
      event.preventDefault()
      setError("Add your name, phone number, and email.")
      return true
    }
    if (!validEmail(email)) {
      event.preventDefault()
      setError("Enter an email address we can reply to.")
      return true
    }
    setError("")
    return false
  }

  return (
    <div className="page">
      <Seo
        title={`Contact and test drives | ${dealership.name}`}
        description={`Call ${dealership.phones.mainDisplay} or send a message to Gourley Automotive at ${dealership.street}, ${dealership.locality}, Ontario.`}
      />
      <header className="page-head">
        <h1>Contact</h1>
      </header>
      <div className="contact-grid">
        <section>
          <h2>Shop</h2>
          <p>
            {dealership.street}
            <br />
            {dealership.locality}, {dealership.region} {dealership.postalCode}
          </p>
          <p>
            <a href={`tel:${dealership.phones.mainTel}`}>{dealership.phones.mainDisplay}</a>
            <br />
            Service, ext. {dealership.phones.serviceExtension}
            <br />
            Sales, ext. {dealership.phones.salesExtension}
          </p>
          <p>
            <a href={`mailto:${dealership.emails.sales}`}>{dealership.emails.sales}</a>
            <br />
            <a href={`mailto:${dealership.emails.service}`}>{dealership.emails.service}</a>
          </p>
          <h2>Hours</h2>
          <ul className="hours">
            {dealership.hours.map((row) => (
              <li key={row.day}>
                <span>{row.day}</span>
                <span>{row.label}</span>
              </li>
            ))}
          </ul>
        </section>
        <div className="form-stack">
          <form
            id="test-drive"
            className="request"
            action={SALES_FORM_ACTION}
            method="POST"
            onSubmit={(event) => {
              if (reject(event, setDriveError)) return
              if (!chosen) {
                event.preventDefault()
                setDriveError("Choose the vehicle you want to drive.")
              }
            }}
          >
            <h2>Book a test drive</h2>
            <p className="hint">Sent to {dealership.emails.sales}. Include the vehicle, a date, and a time if you have one.</p>
            <input type="hidden" name="_subject" value={chosen ? `Test-drive request: ${vehicleSummary(chosen)}` : "Test-drive request"} />
            <input type="hidden" name="_template" value="table" />
            <input type="hidden" name="_next" value={thanksUrl("test-drive")} />
            <input type="hidden" name="_replyto" value={driveReply.email.trim()} />
            <input type="hidden" name="Vehicle" value={chosen ? vehicleSummary(chosen) : ""} />
            <input type="hidden" name="Stock number" value={chosen?.stockNumber ?? ""} />
            <input type="hidden" name="Year" value={chosen?.year ? String(chosen.year) : ""} />
            <input type="hidden" name="Make" value={chosen?.make ?? ""} />
            <input type="hidden" name="Model" value={chosen?.model ?? ""} />
            <input type="hidden" name="Trim" value={chosen?.trim ?? ""} />
            <Honey />
            <label>
              Name
              <input name="Name" autoComplete="name" required />
            </label>
            <label>
              Phone
              <input name="Phone" autoComplete="tel" inputMode="tel" required />
            </label>
            <label>
              Email
              <input
                name="email"
                type="email"
                autoComplete="email"
                inputMode="email"
                required
                value={driveReply.email}
                onChange={(event) => driveReply.setEmail(event.target.value)}
              />
            </label>
            <label>
              Vehicle
              <select required value={vehicleId} onChange={(event) => setVehicleId(event.target.value)}>
                <option value="">Choose a vehicle</option>
                {vehicles.map((item) => (
                  <option key={item.id} value={item.id}>
                    {vehicleSummary(item)}
                  </option>
                ))}
              </select>
            </label>
            <label>
              Preferred date
              <input name="Preferred date" type="date" />
            </label>
            <label>
              Preferred time
              <input name="Preferred time" type="time" />
            </label>
            <label>
              Message
              <textarea name="Message" rows={4} />
            </label>
            {driveError && (
              <p className="form-error" role="alert">
                {driveError}
              </p>
            )}
            <button className="btn btn-primary" type="submit">
              Send test-drive request
            </button>
          </form>

          <form
            id="ask"
            className="request"
            action={SALES_FORM_ACTION}
            method="POST"
            onSubmit={(event) => {
              reject(event, setContactError)
            }}
          >
            <h2>Send a message</h2>
            <p className="hint">Questions, trade-ins, financing, and service notes also go to {dealership.emails.sales}.</p>
            <input type="hidden" name="_subject" value="Website contact" />
            <input type="hidden" name="_template" value="table" />
            <input type="hidden" name="_next" value={thanksUrl("contact")} />
            <input type="hidden" name="_replyto" value={contactReply.email.trim()} />
            <Honey />
            <label>
              Name
              <input name="Name" autoComplete="name" required />
            </label>
            <label>
              Phone
              <input name="Phone" autoComplete="tel" inputMode="tel" required />
            </label>
            <label>
              Email
              <input
                name="email"
                type="email"
                autoComplete="email"
                inputMode="email"
                required
                value={contactReply.email}
                onChange={(event) => contactReply.setEmail(event.target.value)}
              />
            </label>
            <label>
              Topic
              <select name="Topic" defaultValue="Question">
                {topics.map((topic) => (
                  <option key={topic} value={topic}>
                    {topic}
                  </option>
                ))}
              </select>
            </label>
            <label>
              Message
              <textarea name="Message" rows={5} required />
            </label>
            {contactError && (
              <p className="form-error" role="alert">
                {contactError}
              </p>
            )}
            <button className="btn btn-primary" type="submit">
              Send message
            </button>
          </form>
        </div>
      </div>
      <div className="map-wrap">
        <iframe title={`Map of ${dealership.name} at ${dealership.mapQuery}`} src={mapSrc} loading="eager" />
        <p>
          <a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(dealership.mapQuery)}`}>
            Open in Google Maps
          </a>
        </p>
      </div>
    </div>
  )
}
