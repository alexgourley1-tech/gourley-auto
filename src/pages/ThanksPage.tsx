import { Link, useSearchParams } from "react-router-dom"
import { Seo } from "../components/Seo"
import { dealership } from "../data/dealership"

export function ThanksPage() {
  const [params] = useSearchParams()
  const testDrive = params.get("form") === "test-drive"
  return (
    <div className="page">
      <Seo
        title={`${testDrive ? "Test drive requested" : "Message sent"} | ${dealership.name}`}
        description="Your message was sent to Gourley Automotive in Bethany."
      />
      <header className="page-head">
        <h1>{testDrive ? "Test drive requested" : "Message sent"}</h1>
        <p>
          {testDrive
            ? "Your test-drive request is on its way to the sales desk. We'll reply to the email address you entered."
            : "Your message is on its way to the sales desk. We'll reply to the email address you entered."}
        </p>
      </header>
      <p>
        If you do not hear back on a business day, call{" "}
        <a href={`tel:${dealership.phones.mainTel}`}>{dealership.phones.mainDisplay}</a>.
      </p>
      <div className="cta-row">
        <Link className="btn btn-primary" to="/inventory">
          Back to inventory
        </Link>
        <Link className="btn btn-line" to="/contact">
          Send another message
        </Link>
      </div>
    </div>
  )
}
