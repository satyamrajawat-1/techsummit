import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import SponsorsGrid from '../components/SponsorsGrid'
import ContactSection from '../components/ContactSection'
import Footer from '../components/Footer'

/**
 * Sponsors Page
 * Main page component that assembles all sections
 */
function Sponsors() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-[#050505] to-[#0B0E13] text-white">
      <Hero />
      <SponsorsGrid />
      <ContactSection />
      <Footer />
    </div>
  )
}

export default Sponsors

