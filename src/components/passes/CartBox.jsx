import QuantityCounter from './QuantityCounter'

function CartBox({ cart, passes, onAddToCart, onRemoveFromCart }) {
  const grandTotal = cart.reduce((total, item) => {
    return total + item.price * item.quantity
  }, 0)

  return (
    <section className="py-12 md:py-16 px-4">
      <div className="max-w-4xl mx-auto">
        
        {/* Cart Container */}
        <div className="bg-[#050008]/80 backdrop-blur-md 
        border-2 border-purple-500/40 rounded-lg p-6 md:p-8 
        shadow-[0_0_35px_rgba(168,85,247,0.25)]">

          {/* Cart Header */}
          <div className="flex items-center space-x-3 mb-6">
            <svg
              className="w-8 h-8 text-purple-400"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
            <h2 className="text-3xl font-black text-white">Your Cart</h2>
          </div>

          {/* Empty State */}
          {cart.length === 0 ? (
            <div className="text-center py-12">
              <svg
                className="w-24 h-24 mx-auto text-gray-600 mb-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                  d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
              </svg>
              <p className="text-gray-400 text-lg font-medium">
                Your cart is empty
              </p>
            </div>
          ) : (
            <div className="space-y-6 mb-8">
              {cart.map((item) => (
                <div
                  key={item.id}
                  className="bg-black/60 border border-purple-500/20 
                  rounded-lg p-4 md:p-6 hover:shadow-[0_0_20px_rgba(168,85,247,0.35)]
                  transition-all duration-300"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-white mb-2">
                        {item.name}
                      </h3>
                      <p className="text-purple-400 font-semibold text-lg">
                        ₹{item.price} per unit
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <span className="text-gray-400 text-sm font-medium">
                        Qty:
                      </span>
                      <QuantityCounter
                        quantity={item.quantity}
                        onIncrease={() => {
                          const fullPass = passes.find((p) => p.id === item.id)
                          if (fullPass) onAddToCart(fullPass)
                        }}
                        onDecrease={() => {
                          if (item.quantity > 1) onRemoveFromCart(item.id, 1)
                          else onRemoveFromCart(item.id, 0)
                        }}
                      />
                    </div>

                    {/* Item Total */}
                    <div className="text-right">
                      <span className="text-gray-400 text-sm font-medium block mb-1">
                        Total:
                      </span>
                      <span className="text-pink-400 font-black text-2xl">
                        ₹{item.price * item.quantity}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Footer */}
          {cart.length > 0 && (
            <div className="border-t border-purple-500/20 pt-6">
              <div className="flex items-center justify-between mb-6">
                <span className="text-2xl font-bold text-white">Grand Total:</span>
                <span className="text-purple-400 font-black text-3xl md:text-4xl">
                  ₹{grandTotal}
                </span>
              </div>

              <button
                className="
                  w-full px-6 py-4 rounded-lg
                  bg-gradient-to-r from-purple-500 via-fuchsia-500 to-pink-500
                  text-white font-black uppercase tracking-wider text-lg
                  hover:from-purple-400 hover:via-fuchsia-400 hover:to-pink-400
                  transition-all duration-300
                  transform hover:scale-105
                  disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100
                "
              >
                Proceed to Payment
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}

export default CartBox
