/**
 * Site inventory schema. scripts/import-inventory.mjs writes this shape.
 * The website loads src/data/inventory.ts (hidden vehicles omitted).
 * data/inventory.json keeps every vehicle, including hidden: true.
 *
 * Leave a string field "" when the export had no value. The pages hide empty fields.
 * Do not invent a price, odometer, VIN, colour, fuel type, or description.
 */
export type VehicleStatus = "available" | "pending" | "sold"

export interface Vehicle {
  /** Public URL id. The stock number, never the DealerPull record id. */
  id: string
  stockNumber: string
  year: number | null
  make: string
  model: string
  trim: string
  /** Advertised price in CAD. sale_price when that is non-empty, otherwise price_cad_list. */
  priceCad: number | null
  /** price_cad_list when a sale price replaced it. Otherwise null. */
  listPriceCad: number | null
  /** Odometer in kilometres. Null when the export left it blank. */
  km: number | null
  /** DealerPull body_type, unchanged aside from whitespace. */
  bodyType: string
  /** DealerPull vehicle_type. Empty when the export left it blank. */
  vehicleType: string
  /** Filter bucket derived from body_type. Empty when there is nothing to group. */
  bodyGroup: string
  /** Exterior colour. */
  colour: string
  interiorColour: string
  transmission: string
  /** fuel_type. Empty when the export left it blank. */
  fuel: string
  drivetrain: string
  engine: string
  /** Optional. Empty string when unknown. */
  vin: string
  /** Plain text. Empty when the export had no description. */
  description: string
  /** https image URLs in DealerPull photo order. Empty array when there are no photos. */
  images: string[]
  /** available = In Stock, pending = Deal Pending, sold = Sold. */
  status: VehicleStatus
  /** certified_or_asis, usually "Certified" or "As-Is". Empty when blank. */
  condition: string
  /** true keeps the vehicle in data/inventory.json and off the public site. */
  hidden: boolean
}
