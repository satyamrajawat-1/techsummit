import { useState } from 'react'
import Navbar from '../components/Navbar'
import PassGrid from '../components/passes/PassGrid'
import CartBox from '../components/passes/CartBox'
import NoticeBox from '../components/passes/NoticeBox'
import ContactSection from '../components/passes/ContactSection'
import TermsAccordion from '../components/passes/TermsAccordion'
import EventsFooter from '../components/events/EventsFooter'
import { passesData } from '../data/passesData'

function FestivalPassPage() {
  const [cart, setCart] = useState([])

  const handleAddToCart = (pass) => {
    setCart((prevCart) => {
      const existingItem = prevCart.find((item) => item.id === pass.id)
      if (existingItem) {
        return prevCart.map((item) =>
          item.id === pass.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      } else {
        return [
          ...prevCart,
          { id: pass.id, name: pass.name, price: pass.price, quantity: 1 },
        ]
      }
    })
  }

  const handleRemoveFromCart = (passId, amount) => {
    setCart((prevCart) => {
      const existingItem = prevCart.find((item) => item.id === passId)
      if (!existingItem) return prevCart

      if (amount === 0 || existingItem.quantity === 1) {
        return prevCart.filter((item) => item.id !== passId)
      } else {
        return prevCart.map((item) =>
          item.id === passId
            ? { ...item, quantity: item.quantity - amount }
            : item
        )
      }
    })
  }

  return (
    // 👇 Default text font = Manrope
    <div className="min-h-screen text-white font-manrope relative overflow-x-hidden bg-black">

      {/* Purple Galaxy Background */}
      <div className="fixed inset-0 bg-gradient-to-b from-[#0a0014] via-[#12001f] to-[#050008] -z-10"></div>
      <div className="fixed inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(168,85,247,0.15),transparent_55%)] -z-10"></div>
      <div className="fixed inset-0 stars-bg -z-10 opacity-30"></div>

      <div className="relative z-0">

        {/* Page Header */}
        <section className="py-16 md:py-24 px-4">
          <div className="max-w-4xl mx-auto text-center">

            {/* Heading → Valorant */}
            <h1 className="font-valorant text-5xl md:text-7xl font-black mb-6">
              <span className="
                text-transparent bg-clip-text 
                bg-gradient-to-r from-purple-400 via-fuchsia-500 to-pink-500
                
              ">
                FESTIVAL PASSES
              </span>
            </h1>

            {/* Description → Manrope (inherited) */}
            <p className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
              Choose your pass and join us for an unforgettable tech festival
              experience. Multiple options available for every need.
            </p>

          </div>
        </section>

        <PassGrid
          passes={passesData}
          cart={cart}
          onAddToCart={handleAddToCart}
          onRemoveFromCart={handleRemoveFromCart}
        />

        <CartBox
          cart={cart}
          passes={passesData}
          onAddToCart={handleAddToCart}
          onRemoveFromCart={handleRemoveFromCart}
        />

        <NoticeBox />
        <ContactSection />
        <TermsAccordion />
        <EventsFooter />
      </div>
    </div>
  )
}

export default FestivalPassPage
