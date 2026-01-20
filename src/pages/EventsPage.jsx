import { useState, useMemo } from 'react'
import Navbar from '../components/Navbar'
import CategoryTabs from '../components/events/CategoryTabs'
import FilterSelect from '../components/events/FilterSelect'
import EventsGrid from '../components/events/EventsGrid'
import EventsFooter from '../components/events/EventsFooter'
import { eventsData } from '../data/eventsData'

/**
 * EventsPage Component
 * Main page that assembles all event components and handles filtering logic
 */
function EventsPage() {
  const [selectedCategory, setSelectedCategory] = useState('ALL')

  /**
   * Filter events based on selected category
   * Returns all events if category is 'ALL', otherwise filters by category
   */
  const filteredEvents = useMemo(() => {
    if (selectedCategory === 'ALL') {
      return eventsData
    }
    return eventsData.filter((event) => event.category === selectedCategory)
  }, [selectedCategory])

  /**
   * Handle category change from tabs
   */
  const handleCategoryChange = (category) => {
    setSelectedCategory(category)
  }

  return (
    <div className="min-h-screen text-white relative overflow-x-hidden">
      {/* Space/Galaxy Background with Stars */}
      <div className="fixed inset-0 bg-linear-to-b from-[#0a0a0f] via-[#0f0f1a] to-[#050505] -z-10"></div>
      <div className="fixed inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(59,130,246,0.1),transparent_50%)] -z-10"></div>
      <div className="fixed inset-0 stars-bg -z-10 opacity-30"></div>
      
      {/* Main Content */}
      <div className="relative z-0">
        <CategoryTabs
          activeCategory={selectedCategory}
          onCategoryChange={handleCategoryChange}
        />
        <FilterSelect
          selectedCategory={selectedCategory}
          onCategoryChange={handleCategoryChange}
        />
        <EventsGrid events={filteredEvents} />
        <EventsFooter />
      </div>
    </div>
  )
}

export default EventsPage

