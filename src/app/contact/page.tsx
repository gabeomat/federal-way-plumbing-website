import { Metadata } from 'next';
import ContactForm from '@/components/ContactForm';

export const metadata: Metadata = {
  title: 'Contact Us | Federal Way Plumbing Experts | Schedule Service',
  description: 'Contact Federal Way Plumbing Experts for professional plumbing services. Schedule service online or call (253) 555-0123 for same-day appointments.',
  keywords: 'contact plumber Federal Way, schedule plumbing service, Federal Way plumber contact',
  alternates: {
    canonical: 'https://federalwayplumbing.com/contact',
  },
  openGraph: {
    title: 'Contact Federal Way Plumbing Experts | Schedule Service',
    description: 'Contact Federal Way Plumbing Experts for professional plumbing services. Schedule service online or call (253) 555-0123 for same-day appointments.',
    url: 'https://federalwayplumbing.com/contact',
    type: 'website',
    images: [
      {
        url: '/og-contact.jpg',
        width: 1200,
        height: 630,
        alt: 'Contact Federal Way Plumbing Experts',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Contact Federal Way Plumbing Experts',
    description: 'Schedule professional plumbing service online or call (253) 555-0123.',
    images: ['/twitter-contact.jpg'],
  },
};

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Emergency Banner */}
      <div className="bg-red-600 text-white py-3">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-center space-x-4 text-center">
            <span className="font-semibold">🚨 Emergency Service Available 24/7</span>
            <span>•</span>
            <a
              href="tel:(253) 555-0123"
              className="font-bold hover:underline"
            >
              Call Now: (253) 555-0123
            </a>
          </div>
        </div>
      </div>

      <ContactForm />
    </div>
  );
}