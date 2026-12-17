import { useSearchParams } from "react-router-dom"
import { PaymentEstimator } from "../components/PaymentEstimator"
import { Seo } from "../components/Seo"
import { dealership } from "../data/dealership"
import { vehicles } from "../data/inventory"

export function FinancingPage() {
  const [params] = useSearchParams()
  return (
    <div className="page">
      <Seo
        title={`Financing and trade-ins | ${dealership.name}`}
        description="Estimate a monthly payment in Canadian dollars, with Ontario HST. Gourley Automotive in Bethany has not published an interest rate."
      />
      <header className="page-head">
        <h1>Financing and trade-ins</h1>
        <p>
          The price on each vehicle is the advertised price. {dealership.priceNote} Ontario HST is 13% on a sale from a
          dealer.
        </p>
      </header>
      <div className="prose-grid">
        <section>
          <h2>What the listings say</h2>
          <p>
            Where a vehicle has listing notes, those notes say the sale price does not include taxes or licensing, and
            that financing is on approved credit. Several of those notes also say there is no administration fee in the
            ad, and that a warranty is still to be decided. Ask which of that applies to the vehicle you want.
          </p>
          <p>We have not published an interest rate. The calculator uses a rate you type in.</p>
          <h2>A trade-in</h2>
          <p>
            Bring the vehicle to {dealership.street} and we will look at it with you. There is no online trade value.
            The allowance in the calculator is a number you enter so you can see how a payment might change.
          </p>
        </section>
        <section className="callout">
          <h2>Call the shop</h2>
          <p>
            <a href={`tel:${dealership.phones.mainTel}`}>{dealership.phones.mainDisplay}</a>
            <br />
            <a href={`mailto:${dealership.emails.sales}`}>{dealership.emails.sales}</a>
          </p>
        </section>
      </div>
      <h2>Payment estimator</h2>
      <PaymentEstimator vehicles={vehicles.filter((v) => !v.hidden)} initialId={params.get("vehicle") ?? ""} />
    </div>
  )
}
