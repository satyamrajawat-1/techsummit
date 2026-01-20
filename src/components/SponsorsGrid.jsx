/**
 * SponsorsGrid Component
 * Responsive grid layout with sponsor cards
 */

const sponsors = [
  {
    id: 1,
    name: 'TechCorp',
    label: 'Platinum Partner',
    logo: 'https://via.placeholder.com/200x100/ffffff/000000?text=TechCorp',
  },
  {
    id: 2,
    name: 'InnovateLabs',
    label: 'Gold Partner',
    logo: 'https://via.placeholder.com/200x100/ffffff/000000?text=InnovateLabs',
  },
  {
    id: 3,
    name: 'FutureTech',
    label: 'Silver Partner',
    logo: 'https://via.placeholder.com/200x100/ffffff/000000?text=FutureTech',
  },
  {
    id: 4,
    name: 'CloudSystems',
    label: 'Associate Partner',
    logo: 'https://via.placeholder.com/200x100/ffffff/000000?text=CloudSystems',
  },
  {
    id: 5,
    name: 'DataVault',
    label: 'Associate Partner',
    logo: 'https://via.placeholder.com/200x100/ffffff/000000?text=DataVault',
  },
  {
    id: 6,
    name: 'CodeForge',
    label: 'Associate Partner',
    logo: 'https://via.placeholder.com/200x100/ffffff/000000?text=CodeForge',
  },
  {
    id: 7,
    name: 'DevHub',
    label: 'Associate Partner',
    logo: 'https://via.placeholder.com/200x100/ffffff/000000?text=DevHub',
  },
  {
    id: 8,
    name: 'StartupX',
    label: 'Associate Partner',
    logo: 'https://via.placeholder.com/200x100/ffffff/000000?text=StartupX',
  },
]

function SponsorsGrid() {
  return (
    <section className="py-12 md:py-16 px-4" id="sponsors">
      <div className="max-w-7xl mx-auto">

        {/* Grid Container */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 gap-6 md:gap-8">
          {sponsors.map((sponsor) => (
            <div
              key={sponsor.id}
              className="bg-white rounded-lg shadow-lg p-6 flex flex-col items-center justify-center transition-all duration-300 hover:scale-105 hover:shadow-xl"
            >
              {/* Sponsor Logo */}
              <div className="mb-4 w-full flex items-center justify-center">
                <img
                  src={sponsor.logo}
                  alt={sponsor.name}
                  className="max-w-full h-auto max-h-20 object-contain"
                />
              </div>

              {/* Sponsor Label → Manrope */}
              <p className="font-manrope text-gray-700 text-sm font-medium text-center">
                {sponsor.label}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}

export default SponsorsGrid
