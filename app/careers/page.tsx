import type { Metadata } from 'next';
import Image from 'next/image';
import Header from '@/components/Header';
import SiteFooter from '@/components/SiteFooter';
import ScrollReveal from '@/components/ScrollReveal';

export const metadata: Metadata = {
  title: 'Careers at Diarch Group | Jobs in Real Estate, Tech, Media & Trade — Patna',
  description:
    'Join Diarch Group across 12 verticals — real estate, quick commerce, media, trade, and technology. Open roles in Patna, Bihar and beyond. Apply today.',
  alternates: { canonical: '/careers' },
};

// ponytail: roles live here as data until there is a real ATS to read from.
const ROLES = [
  { vertical: 'Real Estate & Infrastructure', location: 'Patna, Bihar' },
  { vertical: 'DiarchGo', location: 'Multiple cities, Bihar' },
  { vertical: 'Diarch International', location: 'New Delhi (Okhla)' },
  { vertical: 'Diarch News', location: 'Patna / Ranchi' },
];

export default function CareersPage() {
  return (
    <>
      <ScrollReveal />
      <Header />
      <main>
        <section className="contact-hero">
          <div className="container">
            <div className="eyebrow">Careers</div>
            <h1 className="display h1">
              Careers at <span className="accent">Diarch Group.</span>
            </h1>
            <p className="lede" style={{ maxWidth: '620px', marginTop: '24px' }}>
              Join a team building 12 businesses from Bihar to the world.
            </p>
          </div>
        </section>

        <section className="contact-body reveal">
          <div className="container">
            <div className="article-img-wrap">
              <Image
                src="/images/diarch-group-site-team-bihar.jpg"
                alt="Diarch Group site team on a project in Bihar"
                fill
                sizes="(max-width: 900px) 100vw, 800px"
                className="article-img"
              />
            </div>

            <div className="article-body">
              <h2 className="display h2">Why Diarch Group</h2>
              <p>
                Diarch Group was founded in Patna in 2014 and now operates twelve verticals
                spanning real estate and infrastructure, quick commerce and hospitality, media and
                marketing, agriculture and trade, technology, and luxury metals. That range means
                careers here are rarely linear — people move between businesses as the group grows.
              </p>
              <p>
                We hire for ownership over pedigree. Teams are small, decisions are close to the
                work, and most of our leadership started in operating roles inside the verticals
                they now run. If you want to build something in Bihar rather than leave it to build
                elsewhere, this is the place.
              </p>

              <h2 className="display h2">Open Roles</h2>
              <ul className="careers-roles">
                {ROLES.map((r) => (
                  <li key={r.vertical}>
                    <strong>{r.vertical}</strong> — {r.location}
                  </li>
                ))}
              </ul>
              <p>
                We are always looking for driven people. Send your resume to{' '}
                <a href="mailto:careers@diarchgroup.com" className="link-text">
                  careers@diarchgroup.com
                </a>{' '}
                and tell us where you would fit.
              </p>

              <h2 className="display h2">How to Apply</h2>
              <p>
                Email your resume and a short note to{' '}
                <a href="mailto:careers@diarchgroup.com" className="link-text">
                  careers@diarchgroup.com
                </a>
                , with the subject line <em>[Role] – [Your Name]</em>. You can also reach us
                through the <a href="/contact" className="link-text">contact form</a>, or read more
                about the businesses on our{' '}
                <a href="/verticals" className="link-text">verticals page</a>.
              </p>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
