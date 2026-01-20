/**
 * CategoryTabs Component
 * Large heading-style tabs with neon cyan/purple gradient underline
 */
function CategoryTabs({ activeCategory, onCategoryChange }) {
  const categories = ['FLAGSHIP', 'COMPETITION', 'WORKSHOP', 'FUN']

  return (
    <section className="py-12 md:py-16 px-4">
      <div className="max-w-7xl mx-auto">
        
        {/* Tabs Container */}
        <div className="flex overflow-x-auto scrollbar-hide space-x-6 md:space-x-12 lg:space-x-16 justify-center md:justify-start pb-4">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => onCategoryChange(category)}
              className={`
                font-valorant
                relative px-2 py-4 md:py-6
                text-2xl md:text-3xl lg:text-4xl font-black uppercase
                tracking-[0.2em] md:tracking-[0.3em]
                transition-all duration-500 whitespace-nowrap
                ${
                  activeCategory === category
                    ? 'text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-fuchsia-500 to-pink-500'
                    : 'text-gray-500 hover:text-gray-400'
                }
              `}
            >
              {category}

              {/* Active Neon Underline */}
              {activeCategory === category && (
                <span className="absolute bottom-0 left-0 right-0 h-1 md:h-1.5 
                bg-gradient-to-r from-purple-400 via-fuchsia-500 to-pink-500
                shadow-[0_0_10px_rgba(59,130,246,0.8),0_0_20px_rgba(168,85,247,0.6)] 
                animate-pulse"></span>
              )}

              {/* Hover Glow */}
              {activeCategory === category && (
                <span className="absolute inset-0 blur-xl opacity-30 
                bg-gradient-to-r from-cyan-400/50 via-purple-400/50 to-cyan-400/50 
                -z-10"></span>
              )}
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}

export default CategoryTabs
