import { useEffect } from "react"
import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom"
import { Layout } from "./components/Layout"
import { ContactPage } from "./pages/ContactPage"
import { ThanksPage } from "./pages/ThanksPage"
import { Home } from "./pages/Home"
import { InventoryPage } from "./pages/InventoryPage"
import { NotFound } from "./pages/NotFound"
import { VehiclePage } from "./pages/VehiclePage"

function ScrollToTop() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (hash) {
      const id = decodeURIComponent(hash.slice(1))
      requestAnimationFrame(() => {
        document.getElementById(id)?.scrollIntoView({ block: "start" })
      })
      return
    }
    window.scrollTo(0, 0)
  }, [pathname, hash])
  return null
}

export function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="inventory" element={<InventoryPage />} />
          <Route path="inventory/:id" element={<VehiclePage />} />
          <Route path="contact" element={<ContactPage />} />
          <Route path="thanks" element={<ThanksPage />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
