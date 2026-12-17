/**
 * Turns a DealerPull inventory export into the site's inventory files.
 *
 * Input (DealerPull shape, extra keys ignored):
 *   data/dealerpull.json      { vehicles: [ ... ] }   drop a fresh export here
 *   data/manual-vehicles.json { vehicles: [ ... ] }   optional one-off vehicles
 *   data/hidden-stock.json    { stockNumbers: ["1738", ...] }
 *
 * Output:
 *   data/inventory.json       every vehicle in the site schema, including hidden
 *   src/data/inventory.ts     vehicles with hidden: false only (this is what the site loads)
 *
 * Ignored on purpose and never written to the output:
 *   id, detail_url, feed_flags, currency, description_html is converted to text
 *   only when description_text is empty. HTML is not copied through.
 *
 * Usage: npm run import-inventory
 */
import { readFileSync, writeFileSync, mkdirSync } from "node:fs"
import { dirname, resolve } from "node:path"
import { fileURLToPath } from "node:url"

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..")

function readJson(path) {
  return JSON.parse(readFileSync(path, "utf8"))
}

function collapse(value) {
  if (value === null || value === undefined) return ""
  return String(value).replace(/\u00a0/g, " ").replace(/\s+/g, " ").trim()
}

export function cleanDescription(value) {
  let s = String(value || "").replace(/\u00a0/g, " ")
  s = s.replace(/\s*or email\s*\[secure value:[^\]]*\]/gi, "")
  s = s.replace(/\[secure value:[^\]]*\]/gi, "")
  s = s.replace(/https?:\/\/app\.dealerpull\.com\S*/gi, "")
  s = s.replace(/[ \t]*or email[ \t]*(?=\n|$)/gi, "")
  s = s.replace(/[ \t]+\n/g, "\n")
  s = s.replace(/\n{3,}/g, "\n\n")
  return s.trim()
}

function htmlToText(html) {
  return String(html || "")
    .replace(/<br\s*\/?>/gi, "\n")
    .replace(/<\/p>/gi, "\n")
    .replace(/<[^>]+>/g, "")
    .replace(/&nbsp;/gi, " ")
    .replace(/&amp;/gi, "&")
    .replace(/&lt;/gi, "<")
    .replace(/&gt;/gi, ">")
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'")
}

function descriptionFrom(raw) {
  const text = String(raw.description_text || "").trim()
  if (text) return cleanDescription(text)
  const html = String(raw.description_html || "").trim()
  if (html) return cleanDescription(htmlToText(html))
  return ""
}

function numOrNull(value) {
  if (value === null || value === undefined) return null
  if (typeof value === "string" && value.trim() === "") return null
  const n = typeof value === "number" ? value : Number(String(value).replace(/[$,\s]/g, ""))
  if (!Number.isFinite(n)) return null
  return n
}

/**
 * Filter group only. Raw body_type is stored separately and shown as exported.
 * If body_type says van but vehicle_type is Truck, group as Truck.
 * DealerPull stock 1739 (Ram 1500) is that case: body_type "Cargo Minivan", vehicle_type "Truck".
 */
export function bodyGroup(bodyType, vehicleType) {
  const body = bodyType.toLowerCase()
  const type = vehicleType.toLowerCase()
  if (type === "truck" && body.includes("van")) return "Truck"
  if (body.includes("suv") || body.includes("sport utility")) return "SUV"
  if (body.includes("pickup") || body.includes("truck")) return "Truck"
  if (body.includes("van")) return "Van"
  if (body.includes("wagon")) return "Wagon"
  if (/(sedan|coupe|hatchback|convertible)/.test(body)) return "Car"
  if (type === "suv") return "SUV"
  if (type === "truck") return "Truck"
  if (type === "car") return "Car"
  if (type === "van") return "Van"
  return ""
}

function cleanDrivetrain(value) {
  const s = collapse(value)
  if (!s) return ""
  if (/^drive type$/i.test(s)) return ""
  return s
}

function mapStatus(status, stock) {
  const s = collapse(status).toLowerCase()
  if (s === "in stock") return "available"
  if (s === "deal pending") return "pending"
  if (s === "sold") return "sold"
  throw new Error(`Stock ${stock}: unknown status "${status}". Expected In Stock, Deal Pending, or Sold.`)
}

function photosOf(list) {
  if (!Array.isArray(list)) return []
  return list
    .filter((url) => typeof url === "string" && /^https:\/\//i.test(url.trim()))
    .map((url) => url.trim())
}

function mapVehicle(raw, hiddenSet) {
  const stockNumber = collapse(raw.stock_number)
  if (!stockNumber) throw new Error("A vehicle is missing stock_number.")
  const bodyType = collapse(raw.body_type)
  const vehicleType = collapse(raw.vehicle_type)
  const sale = numOrNull(raw.sale_price)
  const list = numOrNull(raw.price_cad_list)
  const unit = collapse(raw.odometer_unit).toLowerCase()
  const km = numOrNull(raw.odometer)
  if (km !== null && unit && !["km", "kms", "kilometre", "kilometres"].includes(unit)) {
    throw new Error(`Stock ${stockNumber}: odometer unit "${raw.odometer_unit}" is not kilometres. Left unconverted.`)
  }
  return {
    id: stockNumber,
    stockNumber,
    year: numOrNull(raw.year),
    make: collapse(raw.make),
    model: collapse(raw.model),
    trim: collapse(raw.trim),
    priceCad: sale !== null ? sale : list,
    listPriceCad: sale !== null ? list : null,
    km,
    bodyType,
    vehicleType,
    bodyGroup: bodyGroup(bodyType, vehicleType),
    colour: collapse(raw.exterior_colour),
    interiorColour: collapse(raw.interior_colour),
    transmission: collapse(raw.transmission),
    fuel: collapse(raw.fuel_type),
    drivetrain: cleanDrivetrain(raw.drivetrain),
    engine: collapse(raw.engine),
    vin: collapse(raw.vin),
    description: descriptionFrom(raw),
    images: photosOf(raw.photos),
    status: mapStatus(raw.status, stockNumber),
    condition: collapse(raw.certified_or_asis),
    hidden: hiddenSet.has(stockNumber),
  }
}

function vehiclesFrom(filePath) {
  const data = readJson(filePath)
  const list = Array.isArray(data) ? data : data.vehicles
  if (!Array.isArray(list)) throw new Error(`${filePath} has no vehicles array.`)
  return list
}

function hiddenSetFrom(filePath) {
  const data = readJson(filePath)
  const list = Array.isArray(data) ? data : data.stockNumbers
  if (!Array.isArray(list)) throw new Error(`${filePath} has no stockNumbers array.`)
  return new Set(list.map((n) => collapse(n)).filter(Boolean))
}

function assertClean(label, text) {
  const checks = [
    [/dealerpull\.com/i, "dealerpull.com"],
    [/feed_flags/, "feed_flags"],
    [/secure value/i, "secure value"],
    [/vault_/i, "vault_"],
    [/detail_url/, "detail_url"],
  ]
  for (const [pattern, name] of checks) {
    if (pattern.test(text)) throw new Error(`${label} still contains ${name}`)
  }
}

function selfTest() {
  if (bodyGroup("Cargo Minivan", "Truck") !== "Truck") throw new Error("body group truck/van")
  if (bodyGroup("Wagon", "Car") !== "Wagon") throw new Error("body group wagon")
  if (bodyGroup("4 Door SUV", "SUV") !== "SUV") throw new Error("body group suv")
  if (bodyGroup("", "") !== "") throw new Error("body group empty")
  const cleaned = cleanDescription("Call 705-277-2661 X-225 or email [secure value: vault_12030410_username]\n")
  if (/vault_|secure value|or email/i.test(cleaned)) throw new Error("description cleaner failed: " + cleaned)
  if (cleanDrivetrain("Drive Type") !== "") throw new Error("drivetrain placeholder")
}

function main() {
  selfTest()
  const hidden = hiddenSetFrom(resolve(root, "data/hidden-stock.json"))
  const exported = vehiclesFrom(resolve(root, "data/dealerpull.json"))
  const manual = vehiclesFrom(resolve(root, "data/manual-vehicles.json"))
  const seen = new Set()
  const all = []
  for (const raw of exported) {
    const vehicle = mapVehicle(raw, hidden)
    if (seen.has(vehicle.stockNumber)) throw new Error(`Duplicate stock number ${vehicle.stockNumber}`)
    seen.add(vehicle.stockNumber)
    all.push(vehicle)
  }
  for (const raw of manual) {
    const vehicle = mapVehicle(raw, hidden)
    if (seen.has(vehicle.stockNumber)) {
      console.log(`Skipping manual stock ${vehicle.stockNumber}; the DealerPull export already has it.`)
      continue
    }
    seen.add(vehicle.stockNumber)
    all.push(vehicle)
  }
  for (const stock of hidden) {
    if (!seen.has(stock)) console.warn(`Hidden stock ${stock} is not in this export.`)
  }

  const publicVehicles = all.filter((v) => !v.hidden)
  const inventoryPath = resolve(root, "data/inventory.json")
  const tsPath = resolve(root, "src/data/inventory.ts")
  mkdirSync(dirname(tsPath), { recursive: true })

  const inventoryJson = JSON.stringify({ vehicles: all }, null, 2) + "\n"
  assertClean("data/inventory.json", inventoryJson)
  writeFileSync(inventoryPath, inventoryJson)

  const ts = `/* Generated by scripts/import-inventory.mjs. Do not edit by hand.
   Replace data/dealerpull.json and run: npm run import-inventory
   This file lists only vehicles that are not hidden.
   Hidden vehicles stay in data/inventory.json with hidden: true.
*/
import type { Vehicle } from "./types"

export const vehicles = ${JSON.stringify(publicVehicles, null, 2)} as Vehicle[]
`
  assertClean("src/data/inventory.ts", ts)
  if (publicVehicles.some((v) => v.hidden)) throw new Error("Public inventory includes a hidden vehicle.")
  writeFileSync(tsPath, ts)

  console.log(`Imported ${all.length} vehicles.`)
  console.log(`Visible (${publicVehicles.length}): ${publicVehicles.map((v) => v.stockNumber).join(", ")}`)
  console.log(`Hidden (${all.length - publicVehicles.length}): ${all.filter((v) => v.hidden).map((v) => v.stockNumber).join(", ")}`)
}

main()
