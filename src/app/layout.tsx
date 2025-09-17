import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { getLocalBusinessSchema, getFAQSchema } from '@/lib/schema';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  metadataBase: new URL('https://federalwayplumbing.com'),
  title: {
    default: 'Federal Way Plumbing Experts | Licensed Plumbers | 24/7 Emergency Service',
    template: '%s | Federal Way Plumbing Experts'
  },
  description: 'Professional plumbing services in Federal Way, WA. Licensed, insured plumbers providing emergency repairs, drain cleaning, water heater service. Call (253) 555-0123.',
  keywords: [
    'plumber Federal Way',
    'emergency plumbing',
    'drain cleaning Federal Way',
    'water heater repair',
    'Federal Way WA',
    'South King County plumber',
    'licensed plumber',
    '24/7 plumbing service'
  ],
  authors: [{ name: 'Federal Way Plumbing Experts', url: 'https://federalwayplumbing.com' }],
  creator: 'Federal Way Plumbing Experts',
  publisher: 'Federal Way Plumbing Experts',
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://federalwayplumbing.com',
    title: 'Federal Way Plumbing Experts | Licensed Plumbers | 24/7 Emergency Service',
    description: 'Professional plumbing services in Federal Way, WA. Licensed, insured plumbers providing emergency repairs, drain cleaning, water heater service.',
    siteName: 'Federal Way Plumbing Experts',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Federal Way Plumbing Experts - Licensed Plumbers',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    site: '@federalwayplumbing',
    creator: '@federalwayplumbing',
    title: 'Federal Way Plumbing Experts | Licensed Plumbers',
    description: 'Professional plumbing services in Federal Way, WA. 24/7 emergency service available.',
    images: ['/twitter-image.jpg'],
  },
  alternates: {
    canonical: 'https://federalwayplumbing.com',
  },
  verification: {
    google: 'google-site-verification-code-here',
    yandex: 'yandex-verification-code-here',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const localBusinessSchema = getLocalBusinessSchema();
  const faqSchema = getFAQSchema();

  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
        <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
        <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png" />
        <link rel="manifest" href="/site.webmanifest" />
        
        {/* Preconnect to external domains for performance */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        
        {/* Local Business Schema */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(localBusinessSchema)
          }}
        />
        
        {/* FAQ Schema */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(faqSchema)
          }}
        />
      </head>
      <body className={inter.className}>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
