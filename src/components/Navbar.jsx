import { useState } from 'react'
import { Link } from "react-router-dom"

function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen)

  return (
    <nav className="sticky top-0 z-50 bg-black/95 backdrop-blur-sm border-b border-purple-500/30 shadow-[0_0_25px_rgba(168,85,247,0.25)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20 md:h-24">

          {/* Logo */}
          <div className="shrink-0">
            <h1 className="
              font-valorant
              text-2xl md:text-3xl font-bold tracking-wider 
              bg-clip-text text-transparent 
              bg-gradient-to-r from-purple-400 via-fuchsia-500 to-pink-500
            ">
              technowizard
            </h1>
          </div>

          {/* Desktop Links */}
          <div className="hidden md:flex md:items-center md:space-x-6 lg:space-x-8">
            {[
              { name: "Sponsors", path: "/" },
              { name: "Events", path: "/events" },
              { name: "Festival Pass", path: "/passes" },
            ].map((item) => (
              <Link
                key={item.name}
                to={item.path}
                className="
                  font-valorant
                  text-gray-300 hover:text-purple-400 
                  transition-all duration-300 font-medium 
                  relative group
                "
              >
                {item.name}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 
                  bg-gradient-to-r from-purple-400 to-pink-500
                  group-hover:w-full transition-all duration-300">
                </span>
              </Link>
            ))}

            {/* Login Button */}
            <button className="
              font-manrope
              px-4 py-2 rounded-lg bg-white/5 backdrop-blur-md 
              border border-purple-400/40 text-purple-300 
              hover:bg-purple-500/20 hover:border-purple-400/70
              hover:shadow-[0_0_18px_rgba(168,85,247,0.8)]
              transition-all duration-300 font-medium
            ">
              Login
            </button>
          </div>

          {/* Mobile Hamburger */}
          <div className="md:hidden">
            <button onClick={toggleMenu} className="text-gray-300 hover:text-purple-400">
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {isMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                    d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden pb-6 pt-4">
            <div className="flex flex-col space-y-4">
              {[
                { name: "Sponsors", path: "/" },
                { name: "Events", path: "/events" },
                { name: "Festival Pass", path: "/passes" },
              ].map((item) => (
                <Link
                  key={item.name}
                  to={item.path}
                  onClick={() => setIsMenuOpen(false)}
                  className="
                    font-manrope
                    text-gray-300 hover:text-purple-400 
                    transition-colors duration-200 px-3 py-2 font-medium
                  "
                >
                  {item.name}
                </Link>
              ))}

              <button
                className="
                  font-manrope
                  px-4 py-2 rounded-lg bg-white/5 border border-purple-400/40 
                  text-purple-300 hover:bg-purple-500/20 
                  transition-all duration-300 font-medium text-center
                "
                onClick={() => setIsMenuOpen(false)}
              >
                Login
              </button>
            </div>
          </div>
        )}

      </div>
    </nav>
  )
}

export default Navbar
