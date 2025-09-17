import { notFound } from 'next/navigation';
import { Metadata } from 'next';
import { getContentBySlug, getAllContentSlugs } from '@/lib/content';
import { getLocalBusinessSchema, getBreadcrumbSchema } from '@/lib/schema';
import { PhoneIcon, MapPinIcon } from '@heroicons/react/24/outline';
import Link from 'next/link';

interface LocationPageProps {
  params: {
    slug: string;
  };
}

export async function generateStaticParams() {
  const slugs = getAllContentSlugs('locations');
  return slugs.map((slug) => ({
    slug,
  }));
}

export async function generateMetadata({
  params,
}: LocationPageProps): Promise<Metadata> {
  const location = await getContentBySlug('locations', params.slug);
  
  if (!location) {
    return {
      title: 'Location Not Found',
      description: 'The requested location page was not found.',
    };
  }

  const canonicalUrl = `https://federalwayplumbing.com/locations/${params.slug}`;

  return {
    title: location.title,
    description: location.description,
    keywords: location.keywords,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: location.title,
      description: location.description,
      url: canonicalUrl,
      type: 'website',
      images: [
        {
          url: `/og-location-${params.slug}.jpg`,
          width: 1200,
          height: 630,
          alt: location.title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: location.title,
      description: location.description,
      images: [`/twitter-location-${params.slug}.jpg`],
    },
  };
}

export default async function LocationPage({ params }: LocationPageProps) {
  const location = await getContentBySlug('locations', params.slug);

  if (!location) {
    notFound();
  }

  // Generate schema markup for this specific location
  const locationBusinessSchema = getLocalBusinessSchema({
    name: `Federal Way Plumbing Experts - ${location.location}`,
    description: `Professional plumbing services in ${location.location}. ${location.description}`,
    serviceArea: [location.location, ...location.serviceArea || []],
    url: `https://federalwayplumbing.com/locations/${params.slug}`
  });

  const breadcrumbSchema = getBreadcrumbSchema([
    { name: 'Home', url: 'https://federalwayplumbing.com' },
    { name: 'Locations', url: 'https://federalwayplumbing.com/#locations' },
    { name: location.location, url: `https://federalwayplumbing.com/locations/${params.slug}` }
  ]);

  return (
    <div className="min-h-screen bg-white">
      {/* Schema Markup */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(locationBusinessSchema)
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
              <Link href="/#locations" className="hover:text-blue-600">Locations</Link>
            </li>
            <li>/</li>
            <li className="text-gray-900 font-medium">{location.title}</li>
          </ol>
        </nav>

        {/* Location Header */}
        <div className="bg-green-50 rounded-2xl p-8 mb-8 border border-green-200">
          <div className="flex items-center justify-center mb-4">
            <MapPinIcon className="h-8 w-8 text-green-600 mr-3" />
            <h1 className="text-3xl font-bold text-gray-900">
              {location.location} Service Area
            </h1>
          </div>
          <p className="text-center text-gray-700 max-w-2xl mx-auto">
            Providing professional plumbing services throughout {location.location} with local expertise 
            and rapid response times.
          </p>
        </div>

        {/* Content */}
        <div 
          className="prose prose-lg max-w-none prose-headings:text-gray-900 prose-h1:text-4xl prose-h1:font-bold prose-h1:mb-6 prose-h2:text-2xl prose-h2:font-semibold prose-h2:mt-8 prose-h2:mb-4 prose-p:text-gray-700 prose-p:leading-relaxed prose-a:text-blue-600 prose-a:no-underline hover:prose-a:underline prose-strong:text-gray-900 prose-ul:text-gray-700 prose-ol:text-gray-700 prose-li:mb-1"
          dangerouslySetInnerHTML={{ __html: location.content }}
        />

        {/* CTA Section */}
        <div className="bg-green-900 text-white rounded-2xl p-8 mt-12">
          <div className="text-center">
            <h3 className="text-2xl font-bold mb-4">
              Ready for Local {location.location} Plumbing Service?
            </h3>
            <p className="text-green-100 mb-6 max-w-2xl mx-auto">
              Experience the difference local expertise makes. Our {location.location} plumbers 
              know your area inside and out for faster, better service.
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
                className="inline-flex items-center justify-center border-2 border-white text-white hover:bg-white hover:text-green-900 px-8 py-3 rounded-lg text-lg font-semibold transition-colors"
              >
                Schedule Service Online
              </Link>
            </div>
          </div>
        </div>

        {/* Nearby Service Areas */}
        <div className="mt-12 bg-gray-50 rounded-2xl p-8">
          <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">
            Nearby Service Areas
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Link
              href="/locations/federal-way"
              className="block bg-white rounded-lg p-6 border border-gray-200 hover:border-green-300 hover:shadow-lg transition-all"
            >
              <h4 className="font-semibold text-gray-900 mb-2">Federal Way</h4>
              <p className="text-gray-600 text-sm">Primary service area with fastest response times</p>
            </Link>
            <Link
              href="/locations/des-moines"
              className="block bg-white rounded-lg p-6 border border-gray-200 hover:border-green-300 hover:shadow-lg transition-all"
            >
              <h4 className="font-semibold text-gray-900 mb-2">Des Moines</h4>
              <p className="text-gray-600 text-sm">Waterfront plumbing specialists</p>
            </Link>
            <Link
              href="/locations/auburn"
              className="block bg-white rounded-lg p-6 border border-gray-200 hover:border-green-300 hover:shadow-lg transition-all"
            >
              <h4 className="font-semibold text-gray-900 mb-2">Auburn</h4>
              <p className="text-gray-600 text-sm">Green River Valley plumbing experts</p>
            </Link>
          </div>
        </div>

        {/* Service Coverage Map Info */}
        <div className="mt-8 bg-blue-50 rounded-xl p-6 border border-blue-200">
          <h4 className="font-semibold text-gray-900 mb-3 text-center">
            Complete South King County Coverage
          </h4>
          <p className="text-gray-700 text-sm text-center mb-4">
            We provide professional plumbing services throughout South King County including:
          </p>
          <div className="flex flex-wrap justify-center gap-2">
            {['Federal Way', 'Des Moines', 'Auburn', 'Kent', 'Renton', 'SeaTac', 'Burien', 'Tukwila'].map((city) => (
              <span 
                key={city} 
                className="bg-white text-gray-700 px-3 py-1 rounded-full text-sm border border-blue-200"
              >
                {city}
              </span>
            ))}
          </div>
        </div>
      </article>
    </div>
  );
}