import { useState } from "react"
import { safeImageSrc } from "../lib/vehicles"

export function PhotosSoon({ label = "Photos coming soon" }: { label?: string }) {
  return (
    <div className="photos-soon" role="img" aria-label={label}>
      <svg viewBox="0 0 64 40" aria-hidden="true">
        <path
          d="M6 26h6l3-6h14l3 6h20a4 4 0 0 1 4 4v2H6v-2a4 4 0 0 1 0-4z"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
        />
        <circle cx="18" cy="32" r="3" fill="none" stroke="currentColor" strokeWidth="1.6" />
        <circle cx="46" cy="32" r="3" fill="none" stroke="currentColor" strokeWidth="1.6" />
        <path d="M29 20h8" stroke="currentColor" strokeWidth="1.6" />
      </svg>
      <p>{label}</p>
    </div>
  )
}

export function VehicleImage({
  src,
  alt,
  eager = false,
}: {
  src?: string
  alt: string
  eager?: boolean
}) {
  const safe = src ? safeImageSrc(src) : ""
  const [failed, setFailed] = useState(false)
  if (!safe || failed) return <PhotosSoon />
  return (
    <img
      src={safe}
      alt={alt}
      loading={eager ? "eager" : "lazy"}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
    />
  )
}
