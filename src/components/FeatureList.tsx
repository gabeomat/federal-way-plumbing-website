import Link from 'next/link';
import { 
  WrenchScrewdriverIcon, 
  FireIcon, 
  HomeIcon,
  MapPinIcon,
  ClockIcon,
  ShieldCheckIcon
} from '@heroicons/react/24/outline';

const services = [
  {
    name: 'Emergency Plumbing',
    description: '24/7 emergency response for burst pipes, sewer backups, and urgent plumbing issues. Same rates day or night.',
    icon: FireIcon,
    href: '/services/emergency-plumbing',
    features: ['24/7 Availability', 'No Extra Fees', '60-Minute Response']
  },
  {
    name: 'Drain Cleaning',
    description: 'Professional drain cleaning with hydro jetting technology. Clear tough clogs and prevent future blockages.',
    icon: WrenchScrewdriverIcon,
    href: '/services/drain-cleaning',
    features: ['Hydro Jetting', 'Video Inspection', '90-Day Warranty']
  },
  {
    name: 'Water Heater Service',
    description: 'Expert installation, repair, and maintenance for tank and tankless water heaters. Same-day installation available.',
    icon: HomeIcon,
    href: '/services/water-heater',
    features: ['Same-Day Install', '10-Year Warranty', 'Energy Rebates']
  }
];

const locations = [
  {
    name: 'Federal Way',
    description: 'Primary service area with fastest response times. Serving all neighborhoods including Twin Lakes, Woodmont, and Adelaide.',
    icon: MapPinIcon,
    href: '/locations/federal-way',
    zipCodes: ['98003', '98023', '98030']
  },
  {
    name: 'Des Moines',
    description: 'Waterfront plumbing specialists serving marina properties, hillside homes, and beachfront residences.',
    icon: HomeIcon,
    href: '/locations/des-moines',
    zipCodes: ['98198', '98148']
  },
  {
    name: 'Auburn',
    description: 'Green River Valley experts handling clay soil challenges, well water systems, and rural properties.',
    icon: WrenchScrewdriverIcon,
    href: '/locations/auburn',
    zipCodes: ['98001', '98002', '98092']
  }
];

const guarantees = [
  {
    name: '100% Satisfaction Guarantee',
    description: 'If you\'re not completely satisfied with our work, we\'ll make it right at no extra cost.',
    icon: ShieldCheckIcon
  },
  {
    name: 'Licensed & Insured',
    description: 'WA License #PLUMBWA123456 with $1M liability coverage for your protection.',
    icon: ClockIcon
  },
  {
    name: 'Upfront Pricing',
    description: 'Written estimates before work begins. No hidden fees or surprise charges.',
    icon: WrenchScrewdriverIcon
  }
];

export default function FeatureList() {
  return (
    <div className="bg-gray-50 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Services Section */}
        <div id="services" className="mb-20">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Professional Plumbing Services
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              From emergency repairs to routine maintenance, we provide comprehensive plumbing solutions 
              for Federal Way and South King County residents.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {services.map((service) => (
              <div 
                key={service.name}
                className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all p-8 border border-gray-100 hover:border-blue-200"
              >
                <div className="flex items-center mb-4">
                  <div className="bg-blue-600 rounded-lg p-3 mr-4">
                    <service.icon className="h-6 w-6 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900">{service.name}</h3>
                </div>
                
                <p className="text-gray-600 mb-6 leading-relaxed">
                  {service.description}
                </p>

                <div className="space-y-2 mb-6">
                  {service.features.map((feature, index) => (
                    <div key={index} className="flex items-center text-sm">
                      <div className="w-2 h-2 bg-green-500 rounded-full mr-3"></div>
                      <span className="text-gray-700 font-medium">{feature}</span>
                    </div>
                  ))}
                </div>

                <Link
                  href={service.href}
                  className="inline-flex items-center text-blue-600 hover:text-blue-700 font-semibold group"
                >
                  Learn More 
                  <svg className="ml-2 h-4 w-4 transform group-hover:translate-x-1 transition-transform" 
                       fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </Link>
              </div>
            ))}
          </div>
        </div>

        {/* Service Areas Section */}
        <div id="locations" className="mb-20">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Local Service Areas
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We know South King County inside and out. Local expertise means faster response times 
              and solutions tailored to your area's unique plumbing challenges.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {locations.map((location) => (
              <div 
                key={location.name}
                className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all p-8 border border-gray-100 hover:border-blue-200"
              >
                <div className="flex items-center mb-4">
                  <div className="bg-green-600 rounded-lg p-3 mr-4">
                    <location.icon className="h-6 w-6 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900">{location.name}</h3>
                </div>
                
                <p className="text-gray-600 mb-6 leading-relaxed">
                  {location.description}
                </p>

                <div className="mb-6">
                  <p className="text-sm font-semibold text-gray-700 mb-2">Zip Codes Served:</p>
                  <div className="flex flex-wrap gap-2">
                    {location.zipCodes.map((zip) => (
                      <span key={zip} className="bg-gray-100 text-gray-700 px-2 py-1 rounded text-sm">
                        {zip}
                      </span>
                    ))}
                  </div>
                </div>

                <Link
                  href={location.href}
                  className="inline-flex items-center text-green-600 hover:text-green-700 font-semibold group"
                >
                  View Area Details 
                  <svg className="ml-2 h-4 w-4 transform group-hover:translate-x-1 transition-transform" 
                       fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </Link>
              </div>
            ))}
          </div>
        </div>

        {/* Guarantees Section */}
        <div id="about" className="bg-white rounded-2xl shadow-lg p-8 md:p-12">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Our Commitment to Excellence
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We stand behind our work with industry-leading guarantees and professional standards 
              that protect your investment and ensure your complete satisfaction.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {guarantees.map((guarantee) => (
              <div key={guarantee.name} className="text-center">
                <div className="bg-blue-100 rounded-full p-6 w-20 h-20 mx-auto mb-6 flex items-center justify-center">
                  <guarantee.icon className="h-10 w-10 text-blue-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{guarantee.name}</h3>
                <p className="text-gray-600 leading-relaxed">{guarantee.description}</p>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <p className="text-lg text-gray-700 mb-6">
              Ready to experience the difference professional plumbing makes?
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="tel:(253) 555-0123"
                className="inline-flex items-center justify-center bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg text-lg font-semibold transition-colors"
              >
                Call Now: (253) 555-0123
              </a>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center border-2 border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white px-8 py-3 rounded-lg text-lg font-semibold transition-colors"
              >
                Schedule Service
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}