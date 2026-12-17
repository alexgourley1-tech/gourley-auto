/**
 * Dealership facts for the public site.
 * Inventory is NOT in this file. Edit data/dealerpull.json and data/hidden-stock.json,
 * then run npm run import-inventory.
 *
 * Sources are noted beside fields that did not come from a single page.
 * Do not add a phone number, email, or hour that is not listed here.
 */

export const dealership = {
  name: "Gourley Automotive",
  legalName: "Gourley Auto & Sales",
  tagline: "Used vehicles and honest service, on Highway 7A.",
  founded: "March 2010",
  owners: "Tim and Laura Gourley",
  street: "1450 Highway 7A",
  locality: "Bethany",
  region: "ON",
  /** Listed for this address on Loc8NearMe. The current gourleyauto.com homepage omits it. */
  postalCode: "L0A 1A0",
  country: "Canada",
  countryCode: "CA",
  /**
   * Monday–Friday 8:00 a.m.–5:00 p.m., closed Saturday and Sunday.
   * Published on the earlier gourleyauto.com homepage and on Loc8NearMe.
   * The current single-page gourleyauto.com does not print hours.
   */
  hours: [
    { day: "Monday", label: "8:00 a.m. – 5:00 p.m." },
    { day: "Tuesday", label: "8:00 a.m. – 5:00 p.m." },
    { day: "Wednesday", label: "8:00 a.m. – 5:00 p.m." },
    { day: "Thursday", label: "8:00 a.m. – 5:00 p.m." },
    { day: "Friday", label: "8:00 a.m. – 5:00 p.m." },
    { day: "Saturday", label: "Closed" },
    { day: "Sunday", label: "Closed" },
  ],
  phones: {
    /** Main line on gourleyauto.com, the shop sign, and the DealerPull listings. */
    mainDisplay: "705-277-2661",
    mainTel: "+17052772661",
    /** Service extension shown under the shop phone. */
    serviceExtension: "221",
    /** Sales extension in the DealerPull listing text: 705-277-2661 X-225. */
    salesExtension: "225",
  },
  emails: {
    /** On the Gourley Auto Sales sign in the shop photo, and the former sales page. */
    sales: "sales@gourleyauto.com",
    /** On the dealership Facebook page. */
    service: "service@gourleyauto.com",
  },
  website: "https://gourleyauto.com",
  facebook: "https://www.facebook.com/GourleyAuto",
  /** First photo of this stock number is the home hero. Must be a visible vehicle. */
  heroStockNumber: "1745",
  /**
   * Price line used across the site. Matches gourleyauto.com ("plus tax and licensing")
   * and the DealerPull ads ("Sale price does not include taxes or licensing.").
   */
  priceNote: "Canadian dollars, before HST and licensing.",
  /**
   * Areas named for this site. Peterborough, Lindsay, and Kawartha Lakes are on
   * gourleyauto.com. Port Perry was asked for on this site.
   */
  areas: ["Bethany", "Peterborough", "Lindsay", "Port Perry", "the Kawarthas"],
  mapQuery: "1450 Highway 7A, Bethany, Ontario",
  seo: {
    title: "Gourley Automotive | Used vehicles and service in Bethany, ON",
    description:
      "Used vehicles and auto service at 1450 Highway 7A, Bethany, Ontario. Family owned since 2010. Serving Peterborough, Lindsay, Port Perry and the Kawarthas.",
  },
  about: [
    "Gourley Automotive is a family shop in Bethany. Tim and Laura Gourley have run it since March 2010, the way the dealership tells it on gourleyauto.com.",
    "The shop works on all makes and years, from routine maintenance to engine repairs, and sells used vehicles from the same place. It sits on Highway 7A, about 15 minutes west of Peterborough and 20 minutes south of Lindsay.",
  ],
  services: [
    {
      title: "Engine work and diagnostics",
      text: "Check-engine lights, drivability, leaks, overheating, and no-start problems.",
    },
    {
      title: "Brakes and safety",
      text: "Pads, rotors, lines, steering, and suspension.",
    },
    {
      title: "Routine maintenance",
      text: "Oil, fluids, filters, belts, batteries, and seasonal check-ups.",
    },
    {
      title: "Tires and wheels",
      text: "Seasonal changeovers, rotation, and flat repairs.",
    },
    {
      title: "Electrical and starting",
      text: "Batteries, starters, alternators, and charging-system tests.",
    },
    {
      title: "Vehicle sales",
      text: "Used cars, SUVs, and trucks on the lot. Call and ask what has just come in.",
    },
  ],
}

export const jsonLd = {
  "@context": "https://schema.org",
  "@type": ["AutoDealer", "AutoRepair"],
  name: dealership.name,
  alternateName: dealership.legalName,
  url: dealership.website,
  telephone: dealership.phones.mainTel,
  email: dealership.emails.sales,
  currenciesAccepted: "CAD",
  address: {
    "@type": "PostalAddress",
    streetAddress: dealership.street,
    addressLocality: dealership.locality,
    addressRegion: dealership.region,
    postalCode: dealership.postalCode,
    addressCountry: dealership.countryCode,
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "08:00",
      closes: "17:00",
    },
  ],
  areaServed: dealership.areas.map((name) => ({ "@type": "Place", name })),
  sameAs: [dealership.facebook],
}
