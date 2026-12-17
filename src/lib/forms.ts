import { dealership } from "../data/dealership"

/**
 * Both public forms POST straight to FormSubmit, which emails
 * dealership.emails.sales. There is no mail server in this project and no API key.
 *
 * The address is in the form action until FormSubmit's one-time confirmation
 * email arrives at that inbox. That email includes a random alias. To hide the
 * address in the page source, replace the path below with
 * https://formsubmit.co/<that alias>.
 *
 * Do not point these forms at any other address.
 */
export const SALES_FORM_ACTION = `https://formsubmit.co/${dealership.emails.sales}`

export function thanksUrl(kind: "contact" | "test-drive") {
  const origin = typeof window === "undefined" ? "https://gourley-auto.apps.grok.bot" : window.location.origin
  return `${origin}/thanks?form=${kind}`
}

export function validEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim())
}
