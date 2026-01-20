import { useState } from 'react'

/**
 * TermsAccordion Component
 * Expandable accordion for terms and conditions
 */
function TermsAccordion() {
  const [openIndex, setOpenIndex] = useState(null)

  const terms = [
    {
      title: 'Pass Validity',
      content: [
        'Passes are valid only for the dates mentioned on the ticket.',
        'Day passes are valid for a single day only.',
        'Golden and Platinum passes are valid for both days.',
        'Passes are non-transferable and non-refundable.',
      ],
    },
    {
      title: 'Entry Requirements',
      content: [
        'Valid ID proof must be presented at the venue.',
        'Students must carry valid student ID for student passes.',
        'Entry will be denied if ID does not match the pass holder.',
        'Security checks will be conducted at the entrance.',
      ],
    },
    {
      title: 'Cancellation & Refund Policy',
      content: [
        'All sales are final. No refunds will be issued.',
        'In case of event cancellation, full refunds will be processed.',
        'Refunds will be processed within 7-10 business days.',
        'Contact support for any refund-related queries.',
      ],
    },
    {
      title: 'Code of Conduct',
      content: [
        'All attendees must follow the festival code of conduct.',
        'Disruptive behavior will result in immediate removal.',
        'Respect all participants, speakers, and staff.',
        'Photography and recording policies must be followed.',
      ],
    },
    {
      title: 'Liability & Safety',
      content: [
        'Attendees participate at their own risk.',
        'The festival is not liable for personal belongings.',
        'Follow all safety instructions and emergency procedures.',
        'Report any safety concerns to festival staff immediately.',
      ],
    },
  ]

  const toggleItem = (index) => {
    setOpenIndex(openIndex === index ? null : index)
  }

  return (
    <section className="py-12 md:py-16 px-4 bg-black">
      <div className="max-w-4xl mx-auto">

        {/* Heading */}
        <h2 className="text-3xl md:text-4xl font-black text-center mb-8
          bg-clip-text text-transparent bg-gradient-to-r from-purple-400 via-fuchsia-500 to-pink-500">
          Terms & Conditions
        </h2>

        <div className="space-y-4">
          {terms.map((term, index) => (
            <div
              key={index}
              className="bg-[#050008] border border-purple-500/30 
              rounded-lg overflow-hidden hover:shadow-[0_0_20px_rgba(168,85,247,0.3)]
              transition-all duration-300"
            >
              {/* Accordion Header */}
              <button
                onClick={() => toggleItem(index)}
                className="w-full px-6 py-4 flex items-center justify-between text-left
                hover:bg-[#0a0014] transition-colors duration-300"
              >
                <span className="text-xl font-bold text-white">
                  {index + 1}. {term.title}
                </span>

                <svg
                  className={`w-6 h-6 text-purple-400 transition-transform duration-300 ${
                    openIndex === index ? 'rotate-180' : ''
                  }`}
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                    d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              {/* Accordion Content */}
              <div
                className={`overflow-hidden transition-all duration-500 ${
                  openIndex === index ? 'max-h-96' : 'max-h-0'
                }`}
              >
                <div className="px-6 py-4 bg-black/60">
                  <ul className="space-y-2">
                    {term.content.map((point, pointIndex) => (
                      <li
                        key={pointIndex}
                        className="flex items-start space-x-2 text-gray-300"
                      >
                        <span className="text-purple-400 font-bold mt-1">•</span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default TermsAccordion

