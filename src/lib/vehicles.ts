import type { Vehicle, VehicleStatus } from "../data/types"

export function vehicleHeading(vehicle: Vehicle) {
  return [vehicle.year, vehicle.make, vehicle.model]
    .filter((part) => part !== null && String(part).trim() !== "")
    .join(" ")
}

export function vehicleTitle(vehicle: Vehicle) {
  return [vehicleHeading(vehicle), vehicle.trim].filter(Boolean).join(" ")
}

export function statusLabel(status: VehicleStatus) {
  if (status === "pending") return "Sale pending"
  if (status === "sold") return "Sold"
  return "In stock"
}

export function safeImageSrc(src: string) {
  try {
    const url = new URL(src)
    return url.protocol === "https:" ? url.href : ""
  } catch {
    return ""
  }
}
