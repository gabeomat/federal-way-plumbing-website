import Link from 'next/link';
import { PhoneIcon, EnvelopeIcon, MapPinIcon } from '@heroicons/react/24/outline';

export default function Footer() {
  const serviceLinks = [
    { name: 'Emergency Plumbing', href: '/services/emergency-plumbing' },
    { name: 'Drain Cleaning', href: '/services/drain-cleaning' },
    { name: 'Water Heater Service', href: '/services/water-heater' },
    { name: 'Pipe Repair', href: '/services/pipe-repair' },
  ];

  const locationLinks = [
    { name: 'Federal Way', href: '/locations/federal-way' },
    { name: 'Des Moines', href: '/locations/des-moines' },
    { name: 'Auburn', href: '/locations/auburn' },
    { name: 'Kent', href: '/locations/kent' },
  ];

  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="lg:col-span-1">
            <div className="flex items-center mb-4">
              <div className="bg-blue-600 text-white p-2 rounded-lg mr-3">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zM9 17H7v-7h2v7zm4 0h-2V7h2v10zm4 0h-2v-4h2v4z"/>
                </svg>
              </div>
              <div>
                <h3 className="text-xl font-bold">Federal Way Plumbing</h3>
                <p className="text-gray-400 text-sm">Licensed & Insured</p>
              </div>
            </div>
            <p className="text-gray-400 mb-4">
              Your trusted plumbing experts serving Federal Way and South King County since 2008. 
              Available 24/7 for emergencies.
            </p>
            <div className="flex space-x-4">
              <div className="flex items-center text-sm">
                <span className="bg-green-600 text-white px-2 py-1 rounded text-xs font-semibold">
                  WA License #PLUMBWA123456
                </span>
              </div>
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Our Services</h3>
            <ul className="space-y-2">
              {serviceLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-gray-400 hover:text-white transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Service Areas */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Service Areas</h3>
            <ul className="space-y-2">
              {locationLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-gray-400 hover:text-white transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Contact Info</h3>
            <div className="space-y-3">
              <a
                href="tel:(253) 555-0123"
                className="flex items-center text-gray-400 hover:text-white transition-colors"
              >
                <PhoneIcon className="h-5 w-5 mr-2" />
                (253) 555-0123
              </a>
              <a
                href="mailto:info@federalwayplumbing.com"
                className="flex items-center text-gray-400 hover:text-white transition-colors"
              >
                <EnvelopeIcon className="h-5 w-5 mr-2" />
                info@federalwayplumbing.com
              </a>
              <div className="flex items-start text-gray-400">
                <MapPinIcon className="h-5 w-5 mr-2 mt-0.5" />
                <div>
                  123 Main Street<br />
                  Federal Way, WA 98003
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Emergency Banner */}
        <div className="border-t border-gray-800 mt-8 pt-6">
          <div className="bg-red-600 rounded-lg p-4 text-center">
            <h4 className="text-lg font-semibold mb-2">🚨 24/7 Emergency Service Available</h4>
            <p className="text-sm mb-3">
              Plumbing emergency? Don't wait - we're here to help anytime, day or night!
            </p>
            <a
              href="tel:(253) 555-0123"
              className="inline-flex items-center bg-white text-red-600 px-6 py-2 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
            >
              <PhoneIcon className="h-4 w-4 mr-2" />
              Call Emergency Line: (253) 555-0123
            </a>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 mt-8 pt-6 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-400 text-sm">
            © 2024 Federal Way Plumbing Experts. All rights reserved.
          </p>
          <div className="flex space-x-6 text-sm text-gray-400 mt-4 md:mt-0">
            <Link href="/privacy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-white transition-colors">
              Terms of Service
            </Link>
            <span>Licensed, Bonded & Insured</span>
          </div>
        </div>
      </div>
    </footer>
  );
}