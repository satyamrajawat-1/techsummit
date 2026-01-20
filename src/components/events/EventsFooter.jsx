/**
 * EventsFooter Component
 * Footer with updated content for Events page
 */
function EventsFooter() {
  return (
    <footer className="bg-[#000000] border-t border-gray-900/50 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">

        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">

          {/* Left Column - Logo & Intro */}
          <div>
            <h3 className="font-valorant text-white font-bold text-xl mb-3 tracking-wider">
              EVENT '25
            </h3>
            <p className="font-manrope text-gray-400 text-sm leading-relaxed">
              A premier tech festival bringing together innovators, developers,
              and industry leaders for an unforgettable experience at IIIT
              Kota.
            </p>
          </div>

          {/* Middle Column - Quick Links */}
          <div>
            <h3 className="font-valorant text-white font-semibold text-lg mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2">
              {[
                "Events","Our Team","Legals","Location",
                "Sponsors","Dev Team","About Us","IIIT KOTA"
              ].map((item) => (
                <li key={item}>
                  <a
                    href={`#${item.toLowerCase().replace(" ", "-")}`}
                    className="font-manrope text-gray-400 hover:text-white text-sm transition-colors"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Right Column - Contact */}
          <div>
            <h3 className="font-valorant text-white font-semibold text-lg mb-4">
              Contact
            </h3>

            <div className="space-y-3 mb-6">
              <a
                href="mailto:sphinx@mnit.ac.in"
                className="font-manrope text-fuchsia-500 hover:text-fuchsia-400 text-sm transition-colors"
              >
                event@IIITK.ac.in
              </a>
            </div>

            {/* Social Icons */}
            <div className="flex space-x-4">
              {["Instagram","GitHub","LinkedIn"].map((social) => (
                <a
                  key={social}
                  href={`https://${social.toLowerCase()}.com`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-white transition-colors"
                  aria-label={social}
                >
                  {/* Icons unchanged */}
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Strip */}
        <div className="border-t border-gray-800/30 pt-8 relative">
          <div className="absolute inset-0 opacity-5 pointer-events-none">
            <div className="h-full w-full bg-linear-to-r from-transparent via-gray-600 to-transparent"></div>
          </div>

          {/* Copyright */}
          <div className="text-center relative z-10">
            <p className="font-manrope text-gray-500 text-xs">
              © 2025 EVENT '25 - IIIT Kota. All rights reserved.
            </p>
          </div>
        </div>

      </div>
    </footer>
  )
}

export default EventsFooter
