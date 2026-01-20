

function Footer() {
  return (
    <footer className="bg-black border-t border-purple-500/30 mt-16 shadow-[0_-5px_25px_rgba(168,85,247,0.15)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">

        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">

          {/* About */}
          <div>
            <h3 className="
              font-valorant
              font-semibold text-lg mb-4 
              bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-pink-500
            ">
              About
            </h3>

            <p className="font-manrope text-gray-400 text-sm leading-relaxed">
              IIITK '25 is a premier tech festival bringing together
              innovators, developers, and industry leaders for an unforgettable
              experience.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="
              font-valorant
              font-semibold text-lg mb-4 
              bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-pink-500
            ">
              Quick Links
            </h3>

            <ul className="space-y-2">
              {["Events","Sponsors","Festival Pass","About Us"].map((item) => (
                <li key={item}>
                  <a
                    href={`#${item.toLowerCase().replace(" ", "-")}`}
                    className="font-manrope text-gray-400 hover:text-purple-400 text-sm transition-colors"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="
              font-valorant
              font-semibold text-lg mb-4 
              bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-pink-500
            ">
              Contact & Support
            </h3>

            <ul className="space-y-2">
              <li>
                <a
                  href="mailto:info@sphinx25.com"
                  className="font-manrope text-gray-400 hover:text-purple-400 text-sm transition-colors"
                >
                  info@IIITK25.com
                </a>
              </li>
              <li>
                <a
                  href="tel:+15551234567"
                  className="font-manrope text-gray-400 hover:text-purple-400 text-sm transition-colors"
                >
                  +1 (555) 123-4567
                </a>
              </li>
              <li>
                <a
                  href="#support"
                  className="font-manrope text-gray-400 hover:text-purple-400 text-sm transition-colors"
                >
                  Support Center
                </a>
              </li>
              <li>
                <a
                  href="#faq"
                  className="font-manrope text-gray-400 hover:text-purple-400 text-sm transition-colors"
                >
                  FAQ
                </a>
              </li>
            </ul>
          </div>

        </div>

        {/* Social Icons */}
        <div className="border-t border-purple-500/20 pt-8">
          <div className="flex justify-center space-x-6 mb-6">
            {[
              {label:"GitHub", link:"https://github.com"},
              {label:"LinkedIn", link:"https://linkedin.com"},
              {label:"Twitter", link:"https://twitter.com"},
              {label:"Instagram", link:"https://instagram.com"},
            ].map((social) => (
              <a
                key={social.label}
                href={social.link}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                className="text-gray-400 hover:text-purple-400 
                hover:drop-shadow-[0_0_12px_rgba(168,85,247,0.9)]
                transition-all duration-300"
              >
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  {/* icon paths unchanged */}
                </svg>
              </a>
            ))}
          </div>

          {/* Copyright */}
          <div className="text-center">
            <p className="font-manrope text-gray-500 text-xs">
              © 2025 IIITK '25. All rights reserved.
            </p>
          </div>

        </div>
      </div>
    </footer>
  )
}

export default Footer
