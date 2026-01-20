import EventCard from './EventCard'

/**
 * EventsGrid Component
 * Responsive grid layout for displaying event cards
 */
function EventsGrid({ events }) {
  if (events.length === 0) {
    return (
      <section className="py-12 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <p className="font-manrope text-gray-400 text-lg">
            No events found in this category.
          </p>
        </div>
      </section>
    )
  }

  return (
    <section className="py-12 md:py-16 lg:py-20 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Responsive Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10 lg:gap-12">
          {events.map((event) => (
            <EventCard key={event.id} event={event} />
          ))}
        </div>
      </div>
    </section>
  )
}

export default EventsGrid
