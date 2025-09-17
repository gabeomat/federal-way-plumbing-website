import Link from 'next/link';
import { PhoneIcon, CheckCircleIcon } from '@heroicons/react/24/outline';

export default function Hero() {
  const trustElements = [
    'Licensed & Insured',
    '24/7 Emergency Service',
    '15+ Years Experience',
    'Same-Day Service',
    '800+ 5-Star Reviews',
    '100% Satisfaction Guaranteed'
  ];

  return (
    <section className="relative bg-gradient-to-br from-blue-900 to-blue-700 text-white">
      <div className="absolute inset-0 bg-black opacity-20"></div>
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Column - Content */}
          <div className="space-y-8">
            <div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight">
                Federal Way's #1 
                <span className="text-yellow-400 block">Plumbing Experts</span>
              </h1>
              <p className="text-xl sm:text-2xl text-blue-100 mt-4 leading-relaxed">
                Licensed professionals providing emergency plumbing services, drain cleaning, 
                and water heater solutions throughout South King County.
              </p>
            </div>

            {/* Trust Elements Grid */}
            <div className="grid grid-cols-2 gap-3">
              {trustElements.map((element, index) => (
                <div key={index} className="flex items-center space-x-2">
                  <CheckCircleIcon className="h-5 w-5 text-green-400 flex-shrink-0" />
                  <span className="text-sm font-medium">{element}</span>
                </div>
              ))}
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="tel:(253) 555-0123"
                className="inline-flex items-center justify-center bg-red-600 hover:bg-red-700 text-white px-8 py-4 rounded-lg text-lg font-bold transition-all transform hover:scale-105 shadow-lg"
              >
                <PhoneIcon className="h-5 w-5 mr-3" />
                Emergency: (253) 555-0123
              </a>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center bg-white hover:bg-gray-100 text-blue-900 px-8 py-4 rounded-lg text-lg font-semibold transition-all border-2 border-white"
              >
                Schedule Service
              </Link>
            </div>

            {/* Emergency Notice */}
            <div className="bg-red-600 bg-opacity-90 rounded-lg p-4 border border-red-400">
              <h3 className="font-semibold text-lg mb-1">🚨 24/7 Emergency Response</h3>
              <p className="text-sm text-red-100">
                Burst pipes, sewer backups, no hot water? We respond within 60 minutes throughout Federal Way and South King County.
              </p>
            </div>
          </div>

          {/* Right Column - Service Highlights */}
          <div className="lg:pl-8">
            <div className="bg-white bg-opacity-10 backdrop-blur-sm rounded-2xl p-8 border border-white border-opacity-20">
              <h2 className="text-2xl font-bold mb-6 text-center">Why Choose Us?</h2>
              
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="bg-green-500 rounded-full p-2">
                    <CheckCircleIcon className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg">Licensed & Insured Professionals</h3>
                    <p className="text-blue-100">WA License #PLUMBWA123456 with $1M liability coverage</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="bg-blue-500 rounded-full p-2">
                    <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg">Upfront Pricing</h3>
                    <p className="text-blue-100">No hidden fees - you know the cost before we start</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="bg-yellow-500 rounded-full p-2">
                    <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg">800+ Five-Star Reviews</h3>
                    <p className="text-blue-100">Federal Way's most trusted plumbing company</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="bg-purple-500 rounded-full p-2">
                    <PhoneIcon className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg">24/7 Emergency Service</h3>
                    <p className="text-blue-100">Same rates day or night - no extra emergency fees</p>
                  </div>
                </div>
              </div>

              <div className="mt-8 text-center">
                <p className="text-sm text-blue-100 mb-4">Serving Federal Way & South King County Since 2008</p>
                <div className="flex justify-center space-x-4 text-xs">
                  <span className="bg-green-600 px-2 py-1 rounded">Licensed</span>
                  <span className="bg-blue-600 px-2 py-1 rounded">Insured</span>
                  <span className="bg-purple-600 px-2 py-1 rounded">Bonded</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}