// JSON-LD Schema markup utilities for Federal Way Plumbing

export interface LocalBusinessSchema {
  '@context': 'https://schema.org';
  '@type': 'LocalBusiness';
  '@id': string;
  name: string;
  image: string[];
  telephone: string;
  email: string;
  address: {
    '@type': 'PostalAddress';
    streetAddress: string;
    addressLocality: string;
    addressRegion: string;
    postalCode: string;
    addressCountry: string;
  };
  geo: {
    '@type': 'GeoCoordinates';
    latitude: string;
    longitude: string;
  };
  url: string;
  description: string;
  priceRange: string;
  serviceArea: string[];
  hasOfferCatalog: {
    '@type': 'OfferCatalog';
    name: string;
    itemListElement: Array<{
      '@type': 'Offer';
      itemOffered: {
        '@type': 'Service';
        name: string;
        description: string;
      };
    }>;
  };
  openingHours: string;
  aggregateRating?: {
    '@type': 'AggregateRating';
    ratingValue: string;
    reviewCount: string;
  };
  sameAs: string[];
}

export interface ServiceSchema {
  '@context': 'https://schema.org';
  '@type': 'Service';
  name: string;
  description: string;
  provider: {
    '@type': 'LocalBusiness';
    name: string;
    telephone: string;
    address: {
      '@type': 'PostalAddress';
      addressLocality: string;
      addressRegion: string;
    };
  };
  areaServed: string[];
  serviceType: string;
  offers: {
    '@type': 'Offer';
    availability: string;
    priceRange: string;
    description: string;
  };
}

export interface FAQPageSchema {
  '@context': 'https://schema.org';
  '@type': 'FAQPage';
  mainEntity: Array<{
    '@type': 'Question';
    name: string;
    acceptedAnswer: {
      '@type': 'Answer';
      text: string;
    };
  }>;
}

export const getLocalBusinessSchema = (overrides?: Partial<LocalBusinessSchema>): LocalBusinessSchema => ({
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  '@id': 'https://federalwayplumbing.com',
  name: 'Federal Way Plumbing Experts',
  image: [
    'https://federalwayplumbing.com/logo.jpg',
    'https://federalwayplumbing.com/team-photo.jpg',
    'https://federalwayplumbing.com/truck.jpg'
  ],
  telephone: '(253) 555-0123',
  email: 'info@federalwayplumbing.com',
  address: {
    '@type': 'PostalAddress',
    streetAddress: '123 Main Street',
    addressLocality: 'Federal Way',
    addressRegion: 'WA',
    postalCode: '98003',
    addressCountry: 'US'
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: '47.3223',
    longitude: '-122.3126'
  },
  url: 'https://federalwayplumbing.com',
  description: 'Professional plumbing services in Federal Way and South King County. Licensed, insured plumbers providing emergency repairs, drain cleaning, water heater service, and more.',
  priceRange: '$$',
  serviceArea: [
    'Federal Way, WA',
    'Des Moines, WA',
    'Auburn, WA',
    'Kent, WA',
    'Renton, WA',
    'SeaTac, WA',
    'Burien, WA',
    'Tukwila, WA',
    'South King County, WA'
  ],
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Plumbing Services',
    itemListElement: [
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'Emergency Plumbing',
          description: '24/7 emergency plumbing services for urgent repairs'
        }
      },
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'Drain Cleaning',
          description: 'Professional drain cleaning with hydro jetting technology'
        }
      },
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'Water Heater Service',
          description: 'Water heater installation, repair, and maintenance'
        }
      },
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'Pipe Repair',
          description: 'Professional pipe repair and replacement services'
        }
      },
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'Sewer Line Repair',
          description: 'Sewer line cleaning, repair, and replacement'
        }
      }
    ]
  },
  openingHours: 'Mo-Su 00:00-23:59',
  aggregateRating: {
    '@type': 'AggregateRating',
    ratingValue: '4.9',
    reviewCount: '800'
  },
  sameAs: [
    'https://www.facebook.com/federalwayplumbing',
    'https://www.yelp.com/biz/federal-way-plumbing-experts',
    'https://www.google.com/maps/place/federal-way-plumbing',
    'https://www.angieslist.com/company/federal-way-plumbing'
  ],
  ...overrides
});

export const getServiceSchema = (serviceName: string, description: string, serviceType: string): ServiceSchema => ({
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: serviceName,
  description: description,
  provider: {
    '@type': 'LocalBusiness',
    name: 'Federal Way Plumbing Experts',
    telephone: '(253) 555-0123',
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Federal Way',
      addressRegion: 'WA'
    }
  },
  areaServed: [
    'Federal Way, WA',
    'Des Moines, WA',
    'Auburn, WA',
    'Kent, WA',
    'Renton, WA',
    'SeaTac, WA',
    'Burien, WA',
    'Tukwila, WA'
  ],
  serviceType: serviceType,
  offers: {
    '@type': 'Offer',
    availability: 'https://schema.org/InStock',
    priceRange: '$$',
    description: 'Professional plumbing service with upfront pricing and satisfaction guarantee'
  }
});

export const getFAQSchema = (): FAQPageSchema => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'Do you provide 24/7 emergency plumbing services?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes! We offer 24/7 emergency plumbing services throughout Federal Way and South King County. We typically arrive within 60 minutes for true emergencies, and we don\'t charge extra fees for nights, weekends, or holidays.'
      }
    },
    {
      '@type': 'Question',
      name: 'What areas do you serve in South King County?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'We primarily serve Federal Way and surrounding areas including Des Moines, Auburn, Kent, Renton, SeaTac, Burien, and Tukwila. We have extensive local knowledge of each area\'s unique plumbing challenges.'
      }
    },
    {
      '@type': 'Question',
      name: 'Are you licensed and insured?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Absolutely! We\'re fully licensed by Washington State (License #PLUMBWA123456) and carry comprehensive insurance including $1 million in general liability coverage.'
      }
    },
    {
      '@type': 'Question',
      name: 'Do you provide written estimates before starting work?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes, we always provide upfront written estimates before beginning any work. We believe in transparent pricing with no hidden fees or surprise charges.'
      }
    },
    {
      '@type': 'Question',
      name: 'How quickly can you respond to service calls?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'For regular service calls, we typically offer same-day or next-day appointments. For emergencies, we guarantee arrival within 60 minutes in Federal Way and surrounding areas.'
      }
    }
  ]
});

export const getBreadcrumbSchema = (items: Array<{name: string; url: string}>) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: items.map((item, index) => ({
    '@type': 'ListItem',
    position: index + 1,
    name: item.name,
    item: item.url
  }))
});

export const getReviewSchema = (reviews: Array<{
  author: string;
  rating: number;
  reviewBody: string;
  datePublished: string;
  location?: string;
}>) => ({
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  name: 'Federal Way Plumbing Experts',
  review: reviews.map(review => ({
    '@type': 'Review',
    author: {
      '@type': 'Person',
      name: review.author
    },
    reviewRating: {
      '@type': 'Rating',
      ratingValue: review.rating,
      bestRating: 5
    },
    reviewBody: review.reviewBody,
    datePublished: review.datePublished
  }))
});