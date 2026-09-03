'use client';

import { useState } from 'react';
import { verticalHref, isExternal } from '@/lib/verticals';
import Image from 'next/image';

// 12 verticals clubbed into 6 categories
const VERTICALS = [
  {
    title: 'Real Estate & Infrastructure',
    image: '/images/diarch-buildcon-infrastructure-project.jpg',
    tags: ['Diarch Homes', 'Diarch Buildcon', 'RCC & Paints'],
  },
  {
    title: 'Commerce & Hospitality',
    image: '/images/diarch-organic-spices-bihar-produce.jpg',
    tags: ['DiarchGo', 'Diarch Food Court'],
  },
  {
    title: 'Media, Entertainment & Marketing',
    image: '/images/paperbag.jpg',
    tags: ['Diarch News', 'Diarch Entertainment', 'Diarch Marketing'],
  },
  {
    title: 'Agriculture & Trade',
    image: '/images/spices-2.jpg',
    tags: ['Diarch Organic', 'Diarch International'],
  },
  {
    title: 'Technology',
    image: '/images/diarch360.jpg',
    tags: ['Diarch 360', 'SaaS', 'Enterprise'],
  },
  {
    title: 'Luxury Metals',
    image: '/images/brass2.jpg',
    tags: ['Kaansara', 'Jewellery', 'Fine metals'],
  },
];

const COMPANIES = [
  { title: 'Diarch Homes', image: '/images/home2.jpg' },
  { title: 'Diarch Buildcon', image: '/images/construction3.jpg' },
  { title: 'DiarchGo', image: '/images/spices-2.jpg' },
  { title: 'Diarch Organic', image: '/images/spices4.jpg' },
  { title: 'Diarch International', image: '/images/export.jpg' },
  { title: 'Diarch 360', image: '/images/diarch360-2.jpg' },
  { title: 'Diarch News', image: '/images/news.jpg' },
  { title: 'Diarch Entertainment', image: '/images/diarch-news-studio-broadcast.jpg' },
  { title: 'Diarch Food Court', image: '/images/diarch-organic-spices-bihar-produce.jpg' },
  { title: 'Kaansara Luxury Metals', image: '/images/brass3.jpg' },
  { title: 'RCC & Paints', image: '/images/paint2.jpg' },
  { title: 'Diarch Marketing', image: '/images/paperbag.jpg' },
];

const Arrow = () => (
  <svg viewBox="0 0 18 10" fill="none" stroke="currentColor" strokeWidth="1.5" className="biz-arrow">
    <path d="M0 5h17M12 1l4 4-4 4" />
  </svg>
);

export default function BusinessesSection() {
  const [tab, setTab] = useState<'verticals' | 'companies'>('verticals');
  const [active, setActive] = useState(0);
  const current = VERTICALS[active];

  return (
    <section className="biz" id="solutions" data-screen-label="03 Businesses">
      <div className="container">
        <div className="biz-head">
          <div className="biz-heading">
            <span className="eyebrow">The Diarch Group portfolio</span>
            <h2 className="biz-title">Businesses</h2>
            <p className="biz-subtitle">Explore our six business verticals and the companies behind them.</p>
          </div>
          <div className="biz-actions">
            <div className="biz-tabs" role="tablist">
            <button
              role="tab"
              aria-selected={tab === 'verticals'}
              className={`biz-tab${tab === 'verticals' ? ' active' : ''}`}
              onClick={() => setTab('verticals')}
            >
              Verticals
            </button>
            <button
              role="tab"
              aria-selected={tab === 'companies'}
              className={`biz-tab${tab === 'companies' ? ' active' : ''}`}
              onClick={() => setTab('companies')}
            >
              Group Companies
            </button>
            </div>
            <a href="/verticals" className="btn btn-primary biz-viewall">
              View All
              <svg className="arrow" viewBox="0 0 18 10" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M0 5h17M12 1l4 4-4 4" />
              </svg>
            </a>
          </div>
        </div>

        {tab === 'verticals' ? (
          <div className="biz-split">
            <div className="biz-tiles">
              {VERTICALS.map((v, i) => (
                <button
                  key={v.title}
                  className={`biz-tile${i === active ? ' active' : ''}`}
                  onMouseEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  onClick={() => setActive(i)}
                  aria-current={i === active}
                >
                  <Image
                    src={v.image}
                    alt={`Diarch Group ${v.title} vertical`}
                    fill
                    sizes="(max-width: 1100px) 50vw, 25vw"
                    quality={65}
                  />
                  <span className="biz-tile-label">
                    {v.title}
                    <Arrow />
                  </span>
                </button>
              ))}
            </div>

            <div className="biz-preview">
              <Image
                src={current.image}
                alt={current.title}
                className="biz-preview-img"
                fill
                sizes="(max-width: 1100px) 100vw, 50vw"
                quality={70}
              />
              <div className="biz-preview-body">
                <div className="biz-chips">
                  {current.tags.map((t) => (
                    current.title === 'Luxury Metals' && t === 'Kaansara' ? (
                      <a
                        key={t}
                        href={verticalHref('Kaansara Luxury Metals')}
                        className="biz-chip"
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="Visit Kansaara Luxury Metals website"
                      >
                        {t}
                      </a>
                    ) : (
                      <span key={t} className="biz-chip">{t}</span>
                    )
                  ))}
                </div>
                <a href="/verticals" className="biz-more">Explore More</a>
              </div>
            </div>
          </div>
        ) : (
          <div className="biz-companies">
            {COMPANIES.map((c) => (
              <a
                key={c.title}
                href={verticalHref(c.title)}
                className="biz-company"
                {...(isExternal(verticalHref(c.title))
                  ? { target: '_blank', rel: 'noopener noreferrer' }
                  : {})}
              >
                <Image
                  src={c.image}
                  alt={`${c.title} — a Diarch Group company`}
                  fill
                  sizes="(max-width: 1100px) 50vw, 25vw"
                  quality={65}
                />
                <span className="biz-company-label">
                  {c.title}
                  <Arrow />
                </span>
              </a>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
