'use client';

import { useEffect, useRef, useState } from 'react';
import { verticalHref, isExternal } from '@/lib/verticals';
import Image from 'next/image';

const VERTICALS = [
  { title: 'Diarch Homes', tagline: 'Homes built for generations, not quarters.', image: '/images/home.jpg' },
  { title: 'DiarchGo', tagline: 'Bihar’s essentials, at the door in 30 minutes.', image: '/images/spices-2.jpg' },
  { title: 'Diarch Buildcon', tagline: 'Public infrastructure, delivered at state scale.', image: '/images/construction.jpg' },
  { title: 'Diarch Organic', tagline: 'Pure produce from Bihar’s most fertile soil.', image: '/images/spices.jpg' },
  { title: 'Diarch International', tagline: 'Trade routes that connect India to the world.', image: '/images/andy-li-CpsTAUPoScw-unsplash.jpg' },
  { title: 'Diarch 360', tagline: 'One operating system for Indian enterprise.', image: '/images/diarch360.jpg' },
  { title: 'Diarch News', tagline: 'Journalism from the ground, for the ground.', image: '/images/news.jpg' },
  { title: 'Diarch Entertainment', tagline: 'Stories made in Bihar, watched everywhere.', image: '/images/diarch-news-studio-broadcast.jpg' },
  { title: 'Diarch Food Court', tagline: 'Hospitality that fills a city’s tables.', image: '/images/diarch-organic-spices-bihar-produce.jpg' },
  { title: 'Kaansara Luxury Metals', tagline: 'Heritage craft, cast for a modern India.', image: '/images/brass.jpg' },
  { title: 'RCC & Paints', tagline: 'The materials behind every project we build.', image: '/images/paint.jpg' },
  { title: 'Diarch Marketing', tagline: 'Brand building for India’s next generation of business.', image: '/images/paperbag.jpg' },
];

export default function VerticalsShowcase() {
  const [index, setIndex] = useState(0);
  const stripRef = useRef<HTMLDivElement>(null);

  // centre the active thumbnail by scrolling the strip itself;
  // scrollIntoView would drag the whole page to this section on mount
  useEffect(() => {
    const strip = stripRef.current;
    const thumb = strip?.children[index] as HTMLElement | undefined;
    if (!strip || !thumb) return;
    strip.scrollTo({
      left: thumb.offsetLeft - (strip.clientWidth - thumb.offsetWidth) / 2,
      behavior: 'smooth',
    });
  }, [index]);

  const go = (d: number) =>
    setIndex((i) => (i + d + VERTICALS.length) % VERTICALS.length);

  return (
    <section className="showcase" id="verticals-hero" data-screen-label="01 Verticals Hero" data-nav-dark>
      <div className="showcase-stage">
        {VERTICALS.map((v, i) => (
          <div key={v.title} className={`showcase-slide${i === index ? ' active' : ''}`} aria-hidden={i !== index}>
            <Image
              src={v.image}
              alt={`${v.title} — ${v.tagline}`}
              className="showcase-img"
              fill
              sizes="100vw"
              priority={i === 0}
              quality={70}
            />
          </div>
        ))}
        <div className="showcase-scrim" />

        <div className="container showcase-copy-wrap">
          {VERTICALS.map((v, i) => (
            <div key={v.title} className={`showcase-copy${i === index ? ' active' : ''}`}>
              <span className="showcase-tag">Our Verticals</span>
              <h2 className="display h2">{v.title}</h2>
              <p className="lede showcase-lede">{v.tagline}</p>
              <div className="showcase-cta">
                {isExternal(verticalHref(v.title)) && (
                  <a
                    href={verticalHref(v.title)}
                    className="btn btn-primary btn-on-dark showcase-visit"
                    target="_blank"
                    rel="noopener noreferrer"
                    tabIndex={i === index ? 0 : -1}
                  >
                    Visit site
                    <svg className="arrow" viewBox="0 0 18 10" fill="none" stroke="currentColor" strokeWidth="1.5">
                      <path d="M0 5h17M12 1l4 4-4 4" />
                    </svg>
                  </a>
                )}
                <span className="showcase-count">
                  {String(i + 1).padStart(2, '0')} <span className="sep">/</span> {VERTICALS.length}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="showcase-rail">
        <button className="showcase-arrow" onClick={() => go(-1)} aria-label="Previous vertical">
          <svg viewBox="0 0 18 12" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M18 6H1M6 1 1 6l5 5" />
          </svg>
        </button>
        <div className="showcase-strip" ref={stripRef}>
          {VERTICALS.map((v, i) => (
            <button
              key={v.title}
              className={`showcase-thumb${i === index ? ' active' : ''}`}
              onClick={() => setIndex(i)}
              aria-label={v.title}
              aria-current={i === index}
            >
              <Image src={v.image} alt="" fill sizes="150px" quality={60} />
              <span className="showcase-thumb-label">{v.title}</span>
            </button>
          ))}
        </div>
        <button className="showcase-arrow" onClick={() => go(1)} aria-label="Next vertical">
          <svg viewBox="0 0 18 12" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M0 6h17M12 1l5 5-5 5" />
          </svg>
        </button>
      </div>
    </section>
  );
}
