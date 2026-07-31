'use client';

import { useRef, useState, useEffect, useCallback } from 'react';

const ArrowIcon = () => (
  <svg width="14" height="8" viewBox="0 0 14 8" fill="none" stroke="currentColor" strokeWidth="1.5">
    <path d="M0 4h13M9 1l3 3-3 3" />
  </svg>
);

const cards = [
  {
    icon: (
      <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.25">
        <path d="M6 18 24 8l18 10" />
        <path d="M9 18v22M15 18v22M24 18v22M33 18v22M39 18v22" />
        <path d="M4 40h40" />
      </svg>
    ),
    title: 'Private Capital',
    desc: 'Buyouts, growth equity, and structured solutions for founder-led and family-controlled businesses in the $50M to $2B range.',
  },
  {
    icon: (
      <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.25">
        <path d="M4 40h40M8 40V18l16-10 16 10v22" />
        <path d="M20 40V26h8v14" />
        <path d="M14 26h4M30 26h4" />
      </svg>
    ),
    title: 'Strategic Advisory',
    desc: 'M&A, capital structure, and shareholder counsel for boards navigating their most consequential decisions.',
  },
  {
    icon: (
      <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.25">
        <path d="M4 40h40" />
        <path d="M10 40V28M18 40V20M26 40V14M34 40V24M42 40V18" />
        <circle cx="10" cy="28" r="2" />
        <circle cx="18" cy="20" r="2" />
        <circle cx="26" cy="14" r="2" />
        <circle cx="34" cy="24" r="2" />
        <circle cx="42" cy="18" r="2" />
      </svg>
    ),
    title: 'Public Markets',
    desc: 'Long-duration equity strategies and credit mandates managed for endowments, pensions, and sovereign clients.',
  },
  {
    icon: (
      <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.25">
        <circle cx="24" cy="24" r="18" />
        <path d="M6 24h36M24 6c5 5 8 11 8 18s-3 13-8 18c-5-5-8-11-8-18s3-13 8-18Z" />
      </svg>
    ),
    title: 'Family Office',
    desc: 'Single-family infrastructure: investment governance, generational planning, philanthropy, and concierge stewardship.',
  },
  {
    icon: (
      <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.25">
        <path d="M8 40V20l16-12 16 12v20" />
        <path d="M4 40h40" />
        <path d="M16 40V28h6v12M26 40V28h6v12" />
      </svg>
    ),
    title: 'Real Assets',
    desc: 'Infrastructure, real estate, and natural-resource equity with hold periods aligned to physical asset lifecycles.',
  },
  {
    icon: (
      <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.25">
        <path d="M24 4 6 12v12c0 11 8 18 18 20 10-2 18-9 18-20V12L24 4Z" />
        <path d="M16 24l6 6 10-12" />
      </svg>
    ),
    title: 'Special Situations',
    desc: 'Bespoke capital for complex transitions: corporate carve-outs, restructurings, and idiosyncratic credit.',
  },
  {
    icon: (
      <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.25">
        <rect x="8" y="6" width="32" height="36" />
        <path d="M14 14h20M14 20h20M14 26h20M14 32h12" />
      </svg>
    ),
    title: 'Research',
    desc: 'The Diarch Institute: original economic, geopolitical, and sector research published quarterly to clients.',
  },
];

export default function PracticesCarousel() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const [dots, setDots] = useState<number[]>([]);
  const touchStartRef = useRef<number | null>(null);

  const perPage = useCallback(() => {
    if (typeof window === 'undefined') return 4;
    return window.innerWidth <= 1100 ? 1 : 4;
  }, []);

  const maxIndex = useCallback(() => Math.max(0, cards.length - perPage()), [perPage]);

  const update = useCallback(
    (idx: number) => {
      const track = trackRef.current;
      if (!track) return;
      const card = track.children[0] as HTMLElement | null;
      if (!card) return;
      const style = window.getComputedStyle(track);
      const gap = parseFloat(style.columnGap || style.gap || '0');
      const step = card.getBoundingClientRect().width + gap;
      track.style.transform = `translateX(${-idx * step}px)`;
    },
    []
  );

  const goTo = useCallback(
    (i: number) => {
      const clamped = Math.max(0, Math.min(maxIndex(), i));
      setIndex(clamped);
      update(clamped);
    },
    [maxIndex, update]
  );

  useEffect(() => {
    const rebuild = () => {
      const mi = maxIndex();
      setDots(Array.from({ length: mi + 1 }, (_, i) => i));
      const clamped = Math.min(index, mi);
      setIndex(clamped);
      update(clamped);
    };

    let rafId: number;
    const onResize = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(rebuild);
    };

    window.addEventListener('resize', onResize);
    // Initial
    requestAnimationFrame(() => requestAnimationFrame(rebuild));
    window.addEventListener('load', rebuild);

    return () => {
      window.removeEventListener('resize', onResize);
      window.removeEventListener('load', rebuild);
      cancelAnimationFrame(rafId);
    };
  }, [index, maxIndex, update]);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const handleTouchStart = (e: TouchEvent) => {
      touchStartRef.current = e.touches[0].clientX;
    };
    const handleTouchEnd = (e: TouchEvent) => {
      if (touchStartRef.current == null) return;
      const dx = e.changedTouches[0].clientX - touchStartRef.current;
      if (Math.abs(dx) > 40) goTo(index + (dx < 0 ? 1 : -1));
      touchStartRef.current = null;
    };

    track.addEventListener('touchstart', handleTouchStart, { passive: true });
    track.addEventListener('touchend', handleTouchEnd);
    return () => {
      track.removeEventListener('touchstart', handleTouchStart);
      track.removeEventListener('touchend', handleTouchEnd);
    };
  }, [goTo, index]);

  return (
    <section className="solutions reveal" id="solutions" data-screen-label="03 Solutions">
      <div className="container">
        <div className="section-head">
          <div className="eyebrow">What we do</div>
          <h2 className="display h2 title">
            Where can we <span className="accent">go together?</span>
          </h2>
          <div className="section-controls">
            <button
              className="car-btn"
              aria-label="Previous"
              disabled={index <= 0}
              onClick={() => goTo(index - 1)}
            >
              <svg viewBox="0 0 18 12" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M18 6H1M6 1 1 6l5 5" />
              </svg>
            </button>
            <button
              className="car-btn"
              aria-label="Next"
              disabled={index >= maxIndex()}
              onClick={() => goTo(index + 1)}
            >
              <svg viewBox="0 0 18 12" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M0 6h17M12 1l5 5-5 5" />
              </svg>
            </button>
          </div>
        </div>

        <div className="carousel">
          <div className="carousel-track" ref={trackRef}>
            {cards.map((card) => (
              <article className="card" key={card.title}>
                <div className="icon">{card.icon}</div>
                <h3>{card.title}</h3>
                <p>{card.desc}</p>
                <a href="#" className="link">
                  Learn more <ArrowIcon />
                </a>
              </article>
            ))}
          </div>
        </div>

        <div className="car-dots">
          {dots.map((i) => (
            <button
              key={i}
              className={`car-dot${i === index ? ' active' : ''}`}
              aria-label={`Go to slide ${i + 1}`}
              onClick={() => goTo(i)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
