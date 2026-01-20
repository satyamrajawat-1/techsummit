/**
 * Hero Section Component
 * Centered heading with neon-purple glow effect and description
 */
function Hero() {
  return (
    <section className="py-16 md:py-24 px-4 bg-black">
      <div className="max-w-4xl mx-auto text-center">
        
        {/* Main Heading → Valorant */}
        <h1 className="font-valorant text-5xl md:text-7xl font-bold mb-6">
          <span className="
            text-transparent bg-clip-text 
            bg-gradient-to-r from-purple-400 via-fuchsia-500 to-pink-500
            drop-shadow-[0_0_35px_rgba(168,85,247,0.95),0_0_70px_rgba(236,72,153,0.6)]
          ">
            OUR SPONSORS
          </span>
        </h1>

        {/* Description → Manrope */}
        <p className="font-manrope text-gray-400 text-base md:text-lg max-w-2xl mx-auto leading-relaxed">
          We extend our heartfelt gratitude to our sponsors who make this
          festival possible. Your support drives innovation and excellence.
        </p>

      </div>
    </section>
  )
}

export default Hero
