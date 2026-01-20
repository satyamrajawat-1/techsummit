/**
 * QuantityCounter Component
 * Counter with + and - buttons for managing cart quantities
 */
function QuantityCounter({ quantity, onIncrease, onDecrease }) {
  return (
    <div className="flex items-center justify-center space-x-4">

      {/* Decrease Button */}
      <button
        onClick={onDecrease}
        className="
          w-10 h-10
          bg-[#120014] hover:bg-[#1a0024]
          border border-purple-500/40
          text-purple-300 font-bold text-lg
          rounded-lg
          transition-all duration-300
          hover:shadow-[0_0_15px_rgba(168,85,247,0.6)]
          transform hover:scale-110
          flex items-center justify-center
        "
        aria-label="Decrease quantity"
      >
        −
      </button>

      {/* Quantity Display */}
      <span className="text-white font-black text-xl min-w-[3rem] text-center
        drop-shadow-[0_0_10px_rgba(168,85,247,0.5)]">
        {quantity}
      </span>

      {/* Increase Button */}
      <button
        onClick={onIncrease}
        className="
          w-10 h-10
          bg-gradient-to-r from-purple-500 via-fuchsia-500 to-pink-500
          text-white font-bold text-lg
          rounded-lg
          transition-all duration-300
          transform hover:scale-110
          flex items-center justify-center
        "
        aria-label="Increase quantity"
      >
        +
      </button>
    </div>
  )
}

export default QuantityCounter

