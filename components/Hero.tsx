'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';

const SLIDES = [
  {
    image: '/images/home0main.jpg',
    eyebrow: 'Diarch Group',
    tagline: "Building India's future, one venture at a time.",
    sub: 'A diversified conglomerate built from Bihar. 12 verticals, across India and the world.',
    cta: { label: 'Meet the Chairman', href: '/#about' },
  },
  {
    image: '/images/diarch-group-real-estate-development.jpg',
    eyebrow: 'Infrastructure & Energy',
    tagline: 'Infrastructure that carries a nation forward.',
    sub: 'Roads, real estate and power projects delivered at state scale.',
    cta: { label: 'Our Verticals', href: '/verticals' },
  },
  {
    image: '/images/news.jpg',
    eyebrow: 'Media & Broadcast',
    tagline: 'Stories that shape how Bihar is seen.',
    sub: 'Regional newsrooms and studios reaching millions every day.',
    cta: { label: 'Explore Media', href: '/verticals' },
  },
];

const DURATION = 6000;

export default function Hero() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (paused) return;
    timer.current = setTimeout(() => setIndex((i) => (i + 1) % SLIDES.length), DURATION);
    return () => {
      if (timer.current) clearTimeout(timer.current);
    };
  }, [index, paused]);

  return (
    <section className="hero hero-carousel" data-screen-label="01 Hero" data-nav-dark>
      {SLIDES.map((s, i) => (
        <div
          key={s.image}
          className={`hero-slide${i === index ? ' active' : ''}`}
          aria-hidden={i !== index}
        >
          <Image
            src={s.image}
            alt={`Diarch Group ${s.eyebrow} — ${s.tagline}`}
            className="hero-slide-img"
            fill
            sizes="100vw"
            priority={i === 0}
            quality={70}
          />
        </div>
      ))}
      <div className="hero-scrim" />

      <div className="container hero-carousel-inner">
        {SLIDES.map((s, i) => (
          <div key={s.image} className={`hero-copy${i === index ? ' active' : ''}`}>
            <span className="eyebrow">{s.eyebrow}</span>
            {i === 0 ? (
              <h1 className="display h1">{s.tagline}</h1>
            ) : (
              <h2 className="display h1">{s.tagline}</h2>
            )}
            <p className="lede hero-lede">{s.sub}</p>
            <a href={s.cta.href} className="btn btn-primary btn-on-dark" tabIndex={i === index ? 0 : -1}>
              {s.cta.label}
              <svg className="arrow" viewBox="0 0 18 10" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M0 5h17M12 1l4 4-4 4" />
              </svg>
            </a>
          </div>
        ))}

        <div className="hero-controls">
          <button
            className="hero-playpause"
            onClick={() => setPaused((p) => !p)}
            aria-label={paused ? 'Play slideshow' : 'Pause slideshow'}
          >
            {paused ? '▶' : '❙❙'}
          </button>
          <span className="hero-count">
            {index + 1} <span className="sep">/</span> {SLIDES.length}
          </span>
          <div className="hero-bars">
            {SLIDES.map((s, i) => (
              <button
                key={s.image}
                className={`hero-bar${i === index ? ' active' : ''}${i < index ? ' done' : ''}`}
                onClick={() => setIndex(i)}
                aria-label={`Go to slide ${i + 1}`}
              >
                <span
                  className="hero-bar-fill"
                  style={{ animationDuration: `${DURATION}ms`, animationPlayState: paused ? 'paused' : 'running' }}
                />
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
