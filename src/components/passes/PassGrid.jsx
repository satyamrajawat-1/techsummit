import PassCard from './PassCard'

function PassGrid({ passes, cart, onAddToCart, onRemoveFromCart }) {
  return (
    <section className="py-12 md:py-16 lg:py-20 px-4 bg-black">
      <div className="max-w-7xl mx-auto">

        {/* Grid Wrapper with subtle ambient glow */}
        <div className="relative">
          <div className="absolute inset-0 
            bg-[radial-gradient(circle_at_50%_20%,rgba(168,85,247,0.08),transparent_60%)]
            pointer-events-none">
          </div>

          {/* Responsive Grid */}
          <div className="relative grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10 lg:gap-12">
            {passes.map((pass) => {
              const cartItem = cart.find((item) => item.id === pass.id)
              const inCart = !!cartItem
              const quantity = cartItem?.quantity || 0

              return (
                <PassCard
                  key={pass.id}
                  pass={pass}
                  inCart={inCart}
                  quantity={quantity}
                  onAddToCart={onAddToCart}
                  onRemoveFromCart={onRemoveFromCart}
                />
              )
            })}
          </div>
        </div>

      </div>
    </section>
  )
}

export default PassGrid

