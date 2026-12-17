import { useEffect, useState } from "react"
import { NavLink, Outlet, useLocation } from "react-router-dom"
import { dealership } from "../data/dealership"

const links = [
  { to: "/", label: "Home", end: true },
  { to: "/inventory", label: "Inventory", end: false },
  { to: "/contact", label: "Contact", end: false },
]

export function Layout() {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()
  useEffect(() => setOpen(false), [pathname])

  return (
    <>
      <a className="skip" href="#content">
        Skip to content
      </a>
      <header className="site-header">
        <div className="header-inner">
          <NavLink to="/" className="brand" end>
            <span className="mark" aria-hidden="true">
              G
            </span>
            <span>
              <strong>Gourley</strong>
              <small>Auto &amp; Sales · Bethany</small>
            </span>
          </NavLink>
          <button
            type="button"
            className="menu-btn"
            aria-expanded={open}
            aria-controls="site-nav"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? "Close" : "Menu"}
          </button>
          <nav id="site-nav" className={open ? "open" : ""}>
            {links.map((link) => (
              <NavLink key={link.to} to={link.to} end={link.end}>
                {link.label}
              </NavLink>
            ))}
          </nav>
          <a className="header-call" href={`tel:${dealership.phones.mainTel}`}>
            <span className="call-long">Call {dealership.phones.mainDisplay}</span>
            <span className="call-short">Call</span>
          </a>
        </div>
      </header>
      <main id="content">
        <Outlet />
      </main>
      <footer className="site-footer">
        <div className="footer-grid">
          <div>
            <p className="footer-name">{dealership.legalName}</p>
            <p>
              {dealership.street}
              <br />
              {dealership.locality}, {dealership.region} {dealership.postalCode}
            </p>
            <p>
              <a href={`tel:${dealership.phones.mainTel}`}>{dealership.phones.mainDisplay}</a>
              <br />
              <a href={`mailto:${dealership.emails.sales}`}>{dealership.emails.sales}</a>
            </p>
          </div>
          <div>
            <p className="footer-label">Hours</p>
            <ul className="hours">
              {dealership.hours.map((row) => (
                <li key={row.day}>
                  <span>{row.day}</span>
                  <span>{row.label}</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="footer-label">Visit</p>
            <p>
              <a href={dealership.website}>gourleyauto.com</a>
              <br />
              <a href={dealership.facebook}>Facebook</a>
            </p>
          </div>
        </div>
        <p className="legal">© {new Date().getFullYear()} {dealership.legalName}. Family owned since {dealership.founded}.</p>
      </footer>
    </>
  )
}
