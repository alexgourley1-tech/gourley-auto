import { Link } from "react-router-dom"
import { Seo } from "../components/Seo"
import { dealership } from "../data/dealership"

export function AboutPage() {
  return (
    <div className="page">
      <Seo
        title={`About ${dealership.name} | ${dealership.locality}, ON`}
        description="Family-owned Gourley Automotive in Bethany, Ontario. Tim and Laura Gourley have run the shop since 2010."
      />
      <header className="page-head">
        <h1>About the dealership</h1>
        <p>A family shop on Highway 7A, serving Bethany and the towns around it.</p>
      </header>
      <div className="about-grid">
        <div className="prose">
          {dealership.about.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          <h2>The people</h2>
          <ul className="people">
            <li>
              <strong>{dealership.owners}</strong>
              <span>Owners since {dealership.founded}</span>
            </li>
          </ul>
          <p>
            <Link to="/contact#test-drive">Book a test drive</Link> or call{" "}
            <a href={`tel:${dealership.phones.mainTel}`}>{dealership.phones.mainDisplay}</a>.
          </p>
        </div>
        <figure className="about-photo">
          <img
            src="/about/tim-laura-march-2010.jpg"
            alt="Tim and Laura Gourley standing outside the shop in March 2010"
            width={1240}
            height={620}
          />
          <figcaption>Tim and Laura Gourley, March 2010. Photo from gourleyauto.com.</figcaption>
        </figure>
      </div>
      <figure className="shop-photo">
        <img
          src="/about/shop-highway-7a.jpg"
          alt="The Gourley Auto Sales garage on Highway 7A, with the shop sign above the door"
          width={1440}
          height={1080}
        />
        <figcaption>The sales garage on Highway 7A. The truck in this photo is not a current listing.</figcaption>
      </figure>
      <h2>Towns we see</h2>
      <ul className="area-pills">
        {dealership.areas.map((area) => (
          <li key={area}>{area}</li>
        ))}
      </ul>
    </div>
  )
}
