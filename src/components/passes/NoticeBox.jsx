/**
 * NoticeBox Component
 * Red warning box for scam alerts and important notices
 */
function NoticeBox() {
  return (
    <section className="py-8 md:py-12 px-4 bg-black">
      <div className="max-w-4xl mx-auto">
        
        <div className="bg-[#120008] border-2 border-red-500/60 rounded-lg p-6 md:p-8
        shadow-[0_0_25px_rgba(239,68,68,0.4)]">

          <div className="flex items-start space-x-4">
            
            {/* Warning Icon */}
            <svg
              className="w-8 h-8 text-red-400 flex-shrink-0 mt-1
              drop-shadow-[0_0_10px_rgba(239,68,68,0.8)]"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>

            {/* Content */}
            <div className="flex-1">
              <h3 className="text-xl font-black text-red-400 mb-3 uppercase
              drop-shadow-[0_0_10px_rgba(239,68,68,0.7)]">
                ⚠️ Important Notice
              </h3>

              <div className="space-y-2 text-gray-300">
                <p className="font-bold text-red-300">
                  Beware of Scams and Fraudulent Websites!
                </p>
                <p>
                  Only purchase festival passes from our official website. Do
                  not trust third-party sellers or unauthorized platforms.
                </p>
                <p className="font-semibold text-white">
                  Official Website: www.iiitk.com
                </p>
                <p>
                  If you encounter any suspicious activity, please contact us at{' '}
                  <a
                    href="mailto:security@sphinx25.com"
                    className="text-purple-400 hover:text-pink-400 underline transition-colors"
                  >
                    security@iiitk.com
                  </a>
                </p>
              </div>

            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default NoticeBox

