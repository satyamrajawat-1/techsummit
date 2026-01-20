import { Routes, Route, useLocation } from "react-router-dom"
import { AnimatePresence } from "framer-motion"

import Sponsors from "./pages/Sponsors"
import EventsPage from "./pages/EventsPage"
import FestivalPassPage from "./pages/FestivalPassPage"
import Navbar from "./components/Navbar"
import PageWrapper from "./components/PageWrapper"

function App() {
  const location = useLocation()

  return (
    // Layer 1 → Static Scroll Container
    <div className="min-h-screen bg-black overflow-y-auto">

      {/* Layer 2 → Animated Pages */}
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          
          <Route
            path="/"
            element={
              <PageWrapper>
                <Navbar />
                <Sponsors />
              </PageWrapper>
            }
          />

          <Route
            path="/events"
            element={
              <PageWrapper>
                <Navbar />
                <EventsPage />
              </PageWrapper>
            }
          />

          <Route
            path="/passes"
            element={
              <PageWrapper>
                <Navbar />
                <FestivalPassPage />
              </PageWrapper>
            }
          />

        </Routes>
      </AnimatePresence>

    </div>
  )
}

export default App
