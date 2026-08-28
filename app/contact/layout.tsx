import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Contact Diarch Group | Patna, Bihar Head Office',
  description:
    'Get in touch with Diarch Group for partnerships, media inquiries, careers, or investor relations. Head office in Patna, Bihar. Email info@diarchgroup.com.',
  alternates: { canonical: '/contact' },
};

// ponytail: add streetAddress, postalCode and telephone here once confirmed —
// schema.org LocalBusiness accepts a partial address, and a placeholder number
// is worse than none.
const LOCAL_BUSINESS_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  name: 'Diarch Group',
  image: 'https://www.diarchgroup.com/diarch_group.png',
  email: 'info@diarchgroup.com',
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Patna',
    addressRegion: 'Bihar',
    addressCountry: 'IN',
  },
  url: 'https://www.diarchgroup.com',
};

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      {children}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(LOCAL_BUSINESS_SCHEMA) }}
      />
    </>
  );
}
