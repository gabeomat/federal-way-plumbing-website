import { Metadata } from 'next';
import FAQ from '@/components/FAQ';

export const metadata: Metadata = {
  title: 'FAQ | Federal Way Plumbing Experts | Common Plumbing Questions',
  description: 'Get answers to frequently asked questions about plumbing services, pricing, emergency response, and service areas in Federal Way and South King County.',
  keywords: 'plumbing FAQ, Federal Way plumber questions, plumbing service questions, emergency plumbing FAQ',
  alternates: {
    canonical: 'https://federalwayplumbing.com/faq',
  },
  openGraph: {
    title: 'FAQ | Federal Way Plumbing Experts | Common Plumbing Questions',
    description: 'Get answers to frequently asked questions about plumbing services, pricing, emergency response, and service areas in Federal Way and South King County.',
    url: 'https://federalwayplumbing.com/faq',
    type: 'website',
    images: [
      {
        url: '/og-faq.jpg',
        width: 1200,
        height: 630,
        alt: 'Federal Way Plumbing FAQ',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Federal Way Plumbing FAQ',
    description: 'Common plumbing questions answered by Federal Way experts.',
    images: ['/twitter-faq.jpg'],
  },
};

export default function FAQPage() {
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

      <FAQ />
    </div>
  );
}