import { copyFileSync } from "node:fs"
import { defineConfig, type Plugin } from "vite"
import react from "@vitejs/plugin-react"
import { dealership, jsonLd } from "./src/data/dealership"

function esc(value: string) {
  return value.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;")
}

function seoPlugin(): Plugin {
  return {
    name: "gourley-seo",
    transformIndexHtml(html) {
      const json = JSON.stringify(jsonLd).replace(/</g, "\\u003c")
      return html
        .replaceAll("__TITLE__", esc(dealership.seo.title))
        .replaceAll("__DESCRIPTION__", esc(dealership.seo.description))
        .replace("__JSONLD__", json)
    },
    closeBundle() {
      copyFileSync("dist/index.html", "dist/404.html")
    },
  }
}

export default defineConfig({
  base: "/",
  server: { host: "127.0.0.1", port: 5173, strictPort: true },
  preview: { host: "127.0.0.1", port: 4173, strictPort: true },
  plugins: [react(), seoPlugin()],
})
