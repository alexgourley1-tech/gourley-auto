import { Link } from "react-router-dom"
import { Seo } from "../components/Seo"
import { dealership } from "../data/dealership"

export function NotFound() {
  return (
    <div className="page">
      <Seo title={`Page not found | ${dealership.name}`} />
      <h1>Page not found</h1>
      <p>That address is not on this site.</p>
      <Link className="btn btn-primary" to="/">
        Back to the home page
      </Link>
    </div>
  )
}
