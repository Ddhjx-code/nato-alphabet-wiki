import type { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { BASE_URL, SITE_NAME, SITE_DESCRIPTION } from '@/lib/site';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: {
    default: 'NATO Phonetic Alphabet - Complete A-Z Chart, Pronunciation & Translator',
    template: `%s | ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  keywords:
    'nato phonetic alphabet, phonetic alphabet, nato alphabet, military alphabet, aviation alphabet, icao phonetic alphabet, nato phonetic alphabet chart, nato phonetic alphabet translator',
  openGraph: {
    title: 'NATO Phonetic Alphabet - Complete A-Z Chart, Pronunciation & Translator',
    description: SITE_DESCRIPTION,
    type: 'website',
    locale: 'en_US',
    siteName: SITE_NAME,
    url: BASE_URL,
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'NATO Phonetic Alphabet - Alfa to Zulu chart and translator',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'NATO Phonetic Alphabet - Complete A-Z Chart, Pronunciation & Translator',
    description: SITE_DESCRIPTION,
    images: ['/og-image.png'],
  },
  robots: {
    index: true,
    follow: true,
  },
};

const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebApplication',
      name: 'NATO Phonetic Alphabet Translator',
      url: BASE_URL,
      description:
        'Free two-way NATO phonetic alphabet translator: convert text to code words and back, with audio playback.',
      applicationCategory: 'UtilityApplication',
      operatingSystem: 'Web Browser',
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
      featureList: [
        'Text to NATO code words translation',
        'NATO code words to text decoding',
        'Complete A-Z chart with ICAO pronunciations',
        'Audio playback of code words and digits',
        'Radio digit pronunciations 0-9',
        'Printable chart',
        'Practice quiz',
      ],
    },
    {
      '@type': 'WebSite',
      name: SITE_NAME,
      url: BASE_URL,
      description: SITE_DESCRIPTION,
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className="min-h-screen flex flex-col bg-gray-950 text-gray-100 font-sans antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
