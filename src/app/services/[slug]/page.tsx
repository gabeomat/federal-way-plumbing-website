import { notFound } from 'next/navigation';
import { Metadata } from 'next';
import { getContentBySlug, getAllContentSlugs } from '@/lib/content';
import { getServiceSchema, getBreadcrumbSchema } from '@/lib/schema';
import { PhoneIcon } from '@heroicons/react/24/outline';
import Link from 'next/link';

interface ServicePageProps {
  params: {
    slug: string;
  };
}

export async function generateStaticParams() {
  const slugs = getAllContentSlugs('services');
  return slugs.map((slug) => ({
    slug,
  }));
}

export async function generateMetadata({
  params,
}: ServicePageProps): Promise<Metadata> {
  const service = await getContentBySlug('services', params.slug);
  
  if (!service) {
    return {
      title: 'Service Not Found',
      description: 'The requested service page was not found.',
    };
  }

  const canonicalUrl = `https://federalwayplumbing.com/services/${params.slug}`;

  return {
    title: service.title,
    description: service.description,
    keywords: service.keywords,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: service.title,
      description: service.description,
      url: canonicalUrl,
      type: 'website',
      images: [
        {
          url: `/og-service-${params.slug}.jpg`,
          width: 1200,
          height: 630,
          alt: service.title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: service.title,
      description: service.description,
      images: [`/twitter-service-${params.slug}.jpg`],
    },
  };
}

export default async function ServicePage({ params }: ServicePageProps) {
  const service = await getContentBySlug('services', params.slug);

  if (!service) {
    notFound();
  }

  // Generate schema markup
  const serviceSchema = getServiceSchema(
    service.title,
    service.description,
    service.serviceType || 'PlumbingService'
  );

  const breadcrumbSchema = getBreadcrumbSchema([
    { name: 'Home', url: 'https://federalwayplumbing.com' },
    { name: 'Services', url: 'https://federalwayplumbing.com/#services' },
    { name: service.title, url: `https://federalwayplumbing.com/services/${params.slug}` }
  ]);

  return (
    <div className="min-h-screen bg-white">
      {/* Schema Markup */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(serviceSchema)
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbSchema)
        }}
      />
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

      {/* Main Content */}
      <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Breadcrumb Navigation */}
        <nav className="mb-8">
          <ol className="flex items-center space-x-2 text-sm text-gray-600">
            <li>
              <Link href="/" className="hover:text-blue-600">Home</Link>
            </li>
            <li>/</li>
            <li>
              <Link href="/#services" className="hover:text-blue-600">Services</Link>
            </li>
            <li>/</li>
            <li className="text-gray-900 font-medium">{service.title}</li>
          </ol>
        </nav>

        {/* Content */}
        <div 
          className="prose prose-lg max-w-none prose-headings:text-gray-900 prose-h1:text-4xl prose-h1:font-bold prose-h1:mb-6 prose-h2:text-2xl prose-h2:font-semibold prose-h2:mt-8 prose-h2:mb-4 prose-p:text-gray-700 prose-p:leading-relaxed prose-a:text-blue-600 prose-a:no-underline hover:prose-a:underline prose-strong:text-gray-900 prose-ul:text-gray-700 prose-ol:text-gray-700 prose-li:mb-1"
          dangerouslySetInnerHTML={{ __html: service.content }}
        />

        {/* CTA Section */}
        <div className="bg-blue-900 text-white rounded-2xl p-8 mt-12">
          <div className="text-center">
            <h3 className="text-2xl font-bold mb-4">Ready to Get Started?</h3>
            <p className="text-blue-100 mb-6 max-w-2xl mx-auto">
              Don't let plumbing problems disrupt your life. Contact us today for professional, 
              reliable service with upfront pricing and no hidden fees.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="tel:(253) 555-0123"
                className="inline-flex items-center justify-center bg-red-600 hover:bg-red-700 text-white px-8 py-3 rounded-lg text-lg font-bold transition-colors"
              >
                <PhoneIcon className="h-5 w-5 mr-2" />
                Call Now: (253) 555-0123
              </a>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center border-2 border-white text-white hover:bg-white hover:text-blue-900 px-8 py-3 rounded-lg text-lg font-semibold transition-colors"
              >
                Schedule Service Online
              </Link>
            </div>
          </div>
        </div>

        {/* Related Services */}
        <div className="mt-12 bg-gray-50 rounded-2xl p-8">
          <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">
            Related Services
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Link
              href="/services/emergency-plumbing"
              className="block bg-white rounded-lg p-6 border border-gray-200 hover:border-blue-300 hover:shadow-lg transition-all"
            >
              <h4 className="font-semibold text-gray-900 mb-2">Emergency Plumbing</h4>
              <p className="text-gray-600 text-sm">24/7 emergency response for urgent plumbing issues</p>
            </Link>
            <Link
              href="/services/drain-cleaning"
              className="block bg-white rounded-lg p-6 border border-gray-200 hover:border-blue-300 hover:shadow-lg transition-all"
            >
              <h4 className="font-semibold text-gray-900 mb-2">Drain Cleaning</h4>
              <p className="text-gray-600 text-sm">Professional drain cleaning with hydro jetting technology</p>
            </Link>
            <Link
              href="/services/water-heater"
              className="block bg-white rounded-lg p-6 border border-gray-200 hover:border-blue-300 hover:shadow-lg transition-all"
            >
              <h4 className="font-semibold text-gray-900 mb-2">Water Heater Service</h4>
              <p className="text-gray-600 text-sm">Installation, repair, and maintenance for all types</p>
            </Link>
          </div>
        </div>
      </article>
    </div>
  );
}