/**
 * FilterSelect Component
 * Dropdown select for filtering events by category
 */
function FilterSelect({ selectedCategory, onCategoryChange }) {
  const categories = [
    { value: 'ALL', label: 'All Events' },
    { value: 'FLAGSHIP', label: 'Flagship' },
    { value: 'COMPETITION', label: 'Competition' },
    { value: 'WORKSHOP', label: 'Workshop' },
    { value: 'FUN', label: 'Fun' },
  ]

  return (
    <section className="py-6 md:py-8 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-center">
          <div className="w-full max-w-md">

            {/* Label → Valorant */}
            <label
              htmlFor="category-filter"
              className="font-valorant block text-sm font-bold text-fuchsia-500 mb-3 text-center uppercase tracking-wider"
            >
              Filter Events
            </label>

            {/* Select → Manrope */}
            <select
              id="category-filter"
              value={selectedCategory}
              onChange={(e) => onCategoryChange(e.target.value)}
              className="
  font-manrope
  w-full px-5 py-3.5
  bg-[#0B0E13] border-2 border-purple-500/40
  text-white font-semibold
  focus:outline-none focus:ring-2 focus:ring-purple-400/50 focus:border-purple-400/80
  transition-all duration-300
  hover:border-purple-400/70
  shadow-[0_0_18px_rgba(168,85,247,0.4)]
  hover:shadow-[0_0_28px_rgba(236,72,153,0.8)]
  cursor-pointer
  futuristic-button
"

            >
              {categories.map((category) => (
                <option key={category.value} value={category.value}>
                  {category.label}
                </option>
              ))}
            </select>

          </div>
        </div>
      </div>
    </section>
  )
}

export default FilterSelect
