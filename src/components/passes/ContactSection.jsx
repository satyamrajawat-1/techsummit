/**
 * ContactSection Component
 * Contact information for help and support
 */
function ContactSection() {
  const contacts = [
    {
      name: 'Rajesh Kumar',
      role: 'Festival Coordinator',
      phone: '+91 98765 43210',
      email: 'rajesh.kumar@iiitk25.com',
    },
    {
      name: 'Priya Sharma',
      role: 'Ticketing Manager',
      phone: '+91 98765 43211',
      email: 'priya.sharma@iiitk25.com',
    },
  ]

  return (
    <section className="py-12 md:py-16 px-4 bg-black">
      <div className="max-w-4xl mx-auto">
        
        {/* Heading */}
        <h2 className="text-3xl md:text-4xl font-black text-center mb-8
          bg-clip-text text-transparent bg-gradient-to-r from-purple-400 via-fuchsia-500 to-pink-500">
          Need Help? Contact Us
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {contacts.map((contact, index) => (
            <div
              key={index}
              className="bg-[#050008] border border-purple-500/30 rounded-lg p-6
              hover:border-purple-400/60 hover:shadow-[0_0_25px_rgba(168,85,247,0.5)]
              transition-all duration-300"
            >
              <h3 className="text-xl font-bold text-white mb-2">
                {contact.name}
              </h3>
              <p className="text-gray-400 text-sm mb-4">{contact.role}</p>

              <div className="space-y-2">
                <a
                  href={`tel:${contact.phone}`}
                  className="block text-purple-400 hover:text-pink-400 text-sm transition-colors"
                >
                  📞 {contact.phone}
                </a>
                <a
                  href={`mailto:${contact.email}`}
                  className="block text-purple-400 hover:text-pink-400 text-sm transition-colors"
                >
                  ✉️ {contact.email}
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default ContactSection

