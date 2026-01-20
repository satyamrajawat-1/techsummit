import cardFrame from '../../assets/card-front.8131199a.svg'

function EventCard({ event }) {
  return (
    <div
      className="
  relative w-full max-w-85 sm:max-w-95 md:max-w-105 mx-auto
  transition-all duration-500 hover:-translate-y-3
  group
"

    >
      <div className="relative w-full">
        <div className="relative w-full" style={{ aspectRatio: '325/549' }}>

          {/* === EVENT IMAGE BLOCK === */}
          <div className="
            absolute top-[3.5%] left-[4%]
            w-[92%] h-[51%] sm:h-[54%] md:h-[59%]
            bg-gray-900 rounded 
            z-0 overflow-hidden
          ">
            <img
              src={event.image}
              alt={event.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-linear-to-t from-black/80 via-transparent to-transparent"></div>
          </div>

          {/* === SVG FRAME === */}
          <img
            src={cardFrame}
            alt="Card Frame"
            className="absolute inset-0 w-full h-full object-cover z-10 pointer-events-none"
          />

          {/* === CONTENT === */}
          <div className="
            absolute top-[55%] sm:top-[57%] md:top-[60%]
            w-full flex flex-col items-center
            z-20 gap-2 sm:gap-3
          ">

            {/* Title → Valorant */}
            <h3 className="
              font-valorant
              text-sm sm:text-base md:text-lg font-black bg-white bg-clip-text text-transparent
              group-hover:bg-gradient-to-r from-purple-400 via-fuchsia-500 to-pink-500 transition-colors duration-500
              leading-tight line-clamp-2 text-center px-4
            ">
              {event.title}
            </h3>

            {/* Info Grid */}
            <div className="
              grid grid-cols-2 grid-rows-2
              gap-x-3 gap-y-3 w-[85%] text-center
            ">

              {/* Prize Pool */}
              <div className="flex flex-col items-center">
                <span className="font-manrope text-gray-400 text-[10px] sm:text-xs font-medium">
                  Prize Pool
                </span>
                <span className="font-valorant bg-clip-text text-transparent
              bg-gradient-to-r from-purple-400 via-fuchsia-500 to-pink-500 font-black text-sm sm:text-base">
                  {event.prizePool}
                </span>
              </div>

              {/* Date */}
              <div className="flex flex-col items-center gap-1">
                <div className="flex items-center gap-1">
                  <svg className="w-3 h-3 sm:w-4 sm:h-4 text-fuchsia-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                      d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/>
                  </svg>
                  <span className="font-manrope text-gray-400 text-[10px] sm:text-xs font-medium">
                    Date
                  </span>
                </div>
                <span className="font-manrope text-gray-300 text-[11px] sm:text-sm font-medium">
                  {event.date}
                </span>
              </div>

              {/* Buttons */}
              <div className="flex flex-col gap-2">
                <button
  className="
    font-manrope
    px-2 py-1 sm:px-3 sm:py-2
    bg-gradient-to-r from-purple-500 via-fuchsia-500 to-pink-500
    text-white font-bold uppercase tracking-wider
    text-[10px] sm:text-xs
    hover:from-purple-400 hover:via-fuchsia-400 hover:to-pink-400
    transition-all duration-300
    shadow-[0_0_20px_rgba(168,85,247,0.6)]
    hover:shadow-[0_0_35px_rgba(236,72,153,0.9)]
    rounded
  "
>
  EXPLORE
</button>


                <button
                  disabled={!event.isRegistrationOpen}
                  className={`
                    font-manrope
                    px-2 py-1 sm:px-3 sm:py-2
                    font-bold uppercase tracking-wider
                    text-[10px] sm:text-xs rounded
                    transition-all duration-300
                    ${
                      event.isRegistrationOpen
                        ? 'bg-gray-700 text-white hover:bg-gray-600'
                        : 'bg-gray-800 text-gray-500 cursor-not-allowed'
                    }
                  `}
                >
                  {event.isRegistrationOpen ? 'REGISTER' : 'CLOSED'}
                </button>
              </div>

              {/* Venue */}
              <div className="flex flex-col items-center gap-1">
                <div className="flex items-center gap-1">
                  <svg className="w-3 h-3 sm:w-4 sm:h-4 text-fuchsia-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                      d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/>
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                      d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/>
                  </svg>
                  <span className="font-manrope text-gray-400 text-[10px] sm:text-xs font-medium">
                    Venue
                  </span>
                </div>
                <span className="font-manrope text-gray-300 text-[11px] sm:text-sm truncate px-2">
                  {event.venue}
                </span>
              </div>

            </div>
          </div>

          {/* Registration Ribbon → Valorant */}
          {!event.isRegistrationOpen && (
            <div className="
              font-valorant
              absolute top-3 right-3 sm:top-5 sm:right-5 z-30
              bg-red-600 text-white px-3 py-1 sm:px-5 sm:py-2
              text-[10px] sm:text-xs font-black uppercase tracking-wider
              shadow-[0_0_15px_rgba(220,38,38,0.8)] rotate-12
            ">
              REGISTRATION CLOSED
            </div>
          )}

        </div>
      </div>
    </div>
  )
}

export default EventCard
