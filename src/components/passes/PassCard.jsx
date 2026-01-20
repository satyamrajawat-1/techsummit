import QuantityCounter from './QuantityCounter'

function PassCard({ pass, inCart, quantity, onAddToCart, onRemoveFromCart }) {
  const handleAddToCart = () => onAddToCart(pass)

  return (
    <div
      className="
        relative bg-[#050008] rounded-lg overflow-hidden
        border-2 border-transparent
        hover:border-purple-400/60 hover:shadow-[0_0_35px_rgba(168,85,247,0.45)]
        transition-all duration-500 hover:-translate-y-2
        group
      "
    >
      {/* Popular Badge */}
      {pass.isPopular && (
        <div className="absolute top-4 left-4 z-10 
        bg-gradient-to-r from-pink-500 to-purple-500
        text-white px-4 py-1.5 text-xs font-black uppercase tracking-wider  rounded">
          POPULAR
        </div>
      )}

      {/* Image Banner */}
      <div className="relative h-48 overflow-hidden bg-black">
        <img
          src={pass.image}
          alt={pass.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#050008] via-transparent to-transparent"></div>
      </div>

      {/* Content */}
      <div className="p-6">
        <h3 className="text-2xl md:text-3xl text-center font-black 
        text-white mb-2 group-hover:text-purple-400 transition-colors duration-500">
          {pass.name}
        </h3>

        <p className="text-gray-400 text-center text-sm mb-4 leading-relaxed">
          {pass.description}
        </p>

        {/* Price */}
        <div className="mb-6 text-center">
          <span className="text-purple-400 font-black text-2xl md:text-3xl ">
            ₹{pass.price}
          </span>
        </div>

        {/* Features */}
        <div className="space-y-2 mb-6">
          {pass.features.map((feature, index) => (
            <div key={index} className="flex items-start space-x-2">
              <svg
                className="w-4 h-4 text-purple-400 flex-shrink-0 mt-0.5"
                fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"
              >
                <path d="M21.801 10A10 10 0 1 1 17 3.335"></path>
                <path d="m9 11 3 3L22 4"></path>
              </svg>
              <span className="text-gray-300 text-sm">{feature}</span>
            </div>
          ))}
        </div>

        {/* CTA */}
        {!inCart ? (
          <button
            onClick={handleAddToCart}
            className="
              w-full px-6 py-3 rounded-lg
              bg-gradient-to-r from-purple-500 via-fuchsia-500 to-pink-500
              text-white font-black uppercase tracking-wider text-sm
              hover:from-purple-400 hover:via-fuchsia-400 hover:to-pink-400
              transition-all duration-300
              transform hover:scale-105
            "
          >
            Add to Cart
          </button>
        ) : (
          <div className="space-y-3">
            <div className="text-center py-2 px-4 
            bg-purple-400/20 border border-purple-400/50 rounded-lg">
              <span className="text-purple-300 font-bold text-sm">In Cart</span>
            </div>
            <QuantityCounter
              quantity={quantity}
              onIncrease={() => onAddToCart(pass)}
              onDecrease={() => {
                if (quantity > 1) onRemoveFromCart(pass.id, 1)
                else onRemoveFromCart(pass.id, 0)
              }}
            />
          </div>
        )}
      </div>

      {/* Hover Glow Overlay */}
      <div className="absolute inset-0 rounded-lg opacity-0 
      group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
        <div className="absolute inset-0 rounded-lg 
        bg-gradient-to-r from-purple-400/10 via-fuchsia-400/10 to-pink-400/10 blur-xl">
        </div>
      </div>
    </div>
  )
}

export default PassCard
