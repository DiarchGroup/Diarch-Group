import type { Metadata } from 'next';
import Header from '@/components/Header';
import VerticalsShowcase from '@/components/VerticalsShowcase';
import SiteFooter from '@/components/SiteFooter';
import ScrollReveal from '@/components/ScrollReveal';
import { verticalHref, isExternal } from '@/lib/verticals';

export const metadata: Metadata = {
  title: 'Our Businesses | Diarch Homes, DiarchGo, Buildcon & More — Diarch Group',
  description:
    "Explore Diarch Group's 12 verticals — Diarch Homes, DiarchGo, Diarch Buildcon, Diarch Organic, Diarch International, Diarch 360, Diarch News and more, built from Bihar.",
  alternates: { canonical: '/verticals' },
};

const VERTICALS = [
  { title: 'Diarch Homes', group: 'Real Estate & Infrastructure', desc: 'Premium residential, commercial, and mixed-use development across Bihar and India.' },
  { title: 'Diarch Buildcon', group: 'Real Estate & Infrastructure', desc: 'Government infrastructure contracts covering roads, public utilities, and civil construction.' },
  { title: 'RCC & Paints', group: 'Real Estate & Infrastructure', desc: 'Reinforced concrete products and specialty paints for residential, commercial, and government projects.' },
  { title: 'DiarchGo', group: 'Commerce & Hospitality', desc: 'Bihar’s fastest-growing quick commerce platform, delivering essentials in under 30 minutes.' },
  { title: 'Diarch Food Court', group: 'Commerce & Hospitality', desc: 'Multi-brand food and hospitality ventures, from quick-service restaurants to premium dining.' },
  { title: 'Diarch News', group: 'Media, Entertainment & Marketing', desc: 'Independent journalism for Bihar, East India, and the global Indian diaspora.' },
  { title: 'Diarch Entertainment', group: 'Media, Entertainment & Marketing', desc: 'Original content, regional programming, and digital media for Indian audiences.' },
  { title: 'Diarch Marketing', group: 'Media, Entertainment & Marketing', desc: 'Brand, campaign, and performance marketing for group ventures and external clients.' },
  { title: 'Diarch Organic', group: 'Agriculture & Trade', desc: 'Home-grown spices, herbs, and natural produce sourced from Bihar’s fertile lands.' },
  { title: 'Diarch International', group: 'Agriculture & Trade', desc: 'Import and export trade bridging India with global commodity and materials markets.' },
  { title: 'Diarch 360', group: 'Technology', desc: 'A SaaS business operating system for Indian enterprises: operations, compliance, and growth.' },
  { title: 'Kaansara Luxury Metals', group: 'Luxury Metals', desc: 'Heritage-inspired fine jewellery and luxury metals crafted with modern design.' },
];

export default function VerticalsPage() {
  return (
    <>
      <ScrollReveal />
      <Header />
      <main>
        <VerticalsShowcase />
        <section className="vlist reveal" id="all-verticals" data-screen-label="02 All Verticals">
          <div className="container">
            <div className="vlist-head">
              <span className="eyebrow">All Verticals</span>
              <h2 className="display h2">12 businesses. One group.</h2>
            </div>
            <div className="vlist-grid">
              {VERTICALS.map((v) => (
                <article className="vlist-item" key={v.title}>
                  <span className="vlist-group">{v.group}</span>
                  <h3 className="vlist-title">
                    {isExternal(verticalHref(v.title)) ? (
                      <a
                        href={verticalHref(v.title)}
                        className="vlist-link"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {v.title}
                        <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.4">
                          <path d="M4 8 8 4M8 4H4.5M8 4v3.5" />
                        </svg>
                      </a>
                    ) : (
                      v.title
                    )}
                  </h3>
                  <p className="vlist-desc">{v.desc}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
