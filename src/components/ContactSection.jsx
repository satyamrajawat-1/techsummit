/**
 * ContactSection Component
 * "Become a Sponsor" card with contact information
 */
function ContactSection() {
  const contacts = [
    {
      name: 'John Doe',
      role: 'Sponsorship Director',
      email: 'john.doe@IIITK25.com',
      phone: '+1 (555) 123-4567',
    },
    {
      name: 'Jane Smith',
      role: 'Partnership Manager',
      email: 'jane.smith@IIITK25.com',
      phone: '+1 (555) 987-6543',
    },
  ]

  return (
    <section className="py-12 md:py-16 px-4 bg-black">
      <div className="max-w-4xl mx-auto">
        
        <div className="bg-[#050008] border border-purple-500/30 rounded-lg 
        shadow-[0_0_30px_rgba(168,85,247,0.25)] p-8 md:p-10">

          {/* Heading → Valorant */}
          <h2 className="
            font-valorant
            text-3xl md:text-4xl font-bold text-center mb-4
            bg-clip-text text-transparent bg-gradient-to-r from-purple-400 via-fuchsia-500 to-pink-500
          ">
            Become a Sponsor
          </h2>

          {/* Description → Manrope */}
          <p className="font-manrope text-gray-400 text-center mb-8 leading-relaxed">
            Partner with us and gain visibility among thousands of tech
            enthusiasts, developers, and industry leaders. Join us in making
            this festival an unforgettable experience.
          </p>

          {/* Contact List */}
          <div className="space-y-5">

            {/* Subheading → Valorant */}
            <h3 className="font-valorant text-xl font-semibold text-purple-300 mb-4 text-center">
              Contact Us
            </h3>

            {contacts.map((contact, index) => (
              <div
                key={index}
                className="bg-black/80 rounded-lg p-4 border border-purple-500/30
                hover:shadow-[0_0_20px_rgba(168,85,247,0.4)]
                transition-all duration-300"
              >
                {/* Name → Valorant */}
                <p className="font-valorant text-purple-200 font-semibold text-lg">
                  {contact.name}
                </p>

                {/* Role → Manrope */}
                <p className="font-manrope text-gray-400 text-sm mb-2">
                  {contact.role}
                </p>

                {/* Email & Phone → Manrope */}
                <div className="flex flex-col sm:flex-row sm:gap-4 text-sm">
                  <a
                    href={`mailto:${contact.email}`}
                    className="font-manrope text-purple-400 hover:text-pink-400 transition-colors"
                  >
                    {contact.email}
                  </a>
                  <a
                    href={`tel:${contact.phone}`}
                    className="font-manrope text-purple-400 hover:text-pink-400 transition-colors"
                  >
                    {contact.phone}
                  </a>
                </div>

              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  )
}

export default ContactSection
