import type { Metadata } from 'next';
import { Source_Serif_4, Manrope, IBM_Plex_Mono } from 'next/font/google';
import './globals.css';
import { VERTICAL_SITES } from '@/lib/verticals';

const sourceSerif4 = Source_Serif_4({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-serif',
  display: 'swap',
});

const manrope = Manrope({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-sans',
  display: 'swap',
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://www.diarchgroup.com'),
  title: 'Diarch Group | Bihar-Based Conglomerate Across 12 Verticals',
  description:
    'Diarch Group is a Bihar-headquartered conglomerate founded by Ranjan Kumar Ojha in 2014, operating 12 verticals: real estate, quick commerce, infrastructure, media, trade, and technology.',
  alternates: { canonical: '/' },
};

const ORGANIZATION_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'Diarch Group',
  alternateName: 'Diarch',
  url: 'https://www.diarchgroup.com',
  logo: 'https://www.diarchgroup.com/diarch_group.png',
  foundingDate: '2014',
  founder: { '@type': 'Person', name: 'Ranjan Kumar Ojha' },
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Patna',
    addressRegion: 'Bihar',
    addressCountry: 'IN',
  },
  email: 'info@diarchgroup.com',
  sameAs: Object.values(VERTICAL_SITES),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${sourceSerif4.variable} ${manrope.variable} ${ibmPlexMono.variable}`}
    >
      <body>
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(ORGANIZATION_SCHEMA) }}
        />
      </body>
    </html>
  );
}
