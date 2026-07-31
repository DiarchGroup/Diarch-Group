import type { Metadata } from 'next';
import { Source_Serif_4, Manrope, IBM_Plex_Mono } from 'next/font/google';
import './globals.css';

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
  title: 'Diarch Group | Ranjan Kumar Ojha',
  description:
    'Diarch Group is a diversified business conglomerate founded by Ranjan Kumar Ojha in 2014, operating 12 verticals across real estate, commerce, infrastructure, media, technology, and more. Bihar · India · Global.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${sourceSerif4.variable} ${manrope.variable} ${ibmPlexMono.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
