'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import MobileDrawer from './MobileDrawer';
import Image from 'next/image';

type Panel = 'verticals' | 'about' | 'insights' | null;

const ArrowIcon = () => (
  <svg width="14" height="8" viewBox="0 0 14 8" fill="none" stroke="currentColor" strokeWidth="1.5">
    <path d="M0 4h13M9 1l3 3-3 3" />
  </svg>
);

export default function Header() {
  const [onDark, setOnDark] = useState(true);
  const [activePanel, setActivePanel] = useState<Panel>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const panelRefs = useRef<Record<string, HTMLDivElement | null>>({});

  // Header stays transparent; flip text to light while a dark section sits under it
  useEffect(() => {
    const onScroll = () => {
      const probe = 42; // header mid-line
      const dark = Array.from(document.querySelectorAll('[data-nav-dark]')).some((el) => {
        const r = el.getBoundingClientRect();
        return r.top <= probe && r.bottom >= probe;
      });
      setOnDark(dark);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    onScroll();
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  // Escape key
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeMega(true);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  });

  // Smooth anchor scroll
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const anchor = target.closest('a[href^="#"]') as HTMLAnchorElement | null;
      if (!anchor) return;
      const id = anchor.getAttribute('href');
      if (!id || id.length < 2) return;
      const el = document.querySelector(id);
      if (!el) return;
      e.preventDefault();
      const top = el.getBoundingClientRect().top + window.scrollY - 60;
      window.scrollTo({ top, behavior: 'smooth' });
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, []);

  const restartStagger = (name: string) => {
    const panel = panelRefs.current[name];
    if (!panel) return;
    Array.from(panel.children).forEach((el) => {
      (el as HTMLElement).style.animation = 'none';
      void (el as HTMLElement).offsetHeight;
      (el as HTMLElement).style.animation = '';
    });
  };

  const openMega = useCallback((name: Panel) => {
    if (!name) return;
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    if (activePanel !== name) {
      restartStagger(name);
    }
    setActivePanel(name);
  }, [activePanel]);

  const closeMega = useCallback((immediate = false) => {
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    if (immediate) {
      setActivePanel(null);
    } else {
      closeTimerRef.current = setTimeout(() => setActivePanel(null), 160);
    }
  }, []);

  const isOpen = activePanel !== null;
  const headerClass = [
    'header',
    onDark && !isOpen ? 'on-dark' : '',
    isOpen ? 'mega-open' : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <>
      <header
        className={headerClass}
        id="header"
        onMouseLeave={() => closeMega()}
      >
        <div className="container header-inner">
          <a href="/" className="wordmark" aria-label="Diarch Group home">
            <Image src="/diarch_group.png" alt="Diarch Group" className="wordmark-logo" width={131} height={92} sizes="131px" priority />
          </a>

          <nav className="nav" aria-label="Primary">
            {(['verticals', 'about', 'insights'] as NonNullable<Panel>[]).map((panel) => (
              <a
                key={panel}
                href={panel === 'verticals' ? '/verticals' : `/#${panel}`}
                data-menu={panel}
                aria-haspopup="true"
                className={activePanel === panel ? 'open' : ''}
                onMouseEnter={() => openMega(panel)}
                onClick={(e) => {
                  if (window.innerWidth > 1100) {
                    if (activePanel !== panel) {
                      e.preventDefault();
                      openMega(panel);
                    }
                  }
                }}
              >
                {panel.charAt(0).toUpperCase() + panel.slice(1)}{' '}
                <span className="caret" />
              </a>
            ))}
            <a href="/careers" onMouseEnter={() => closeMega()}>
              Careers
            </a>
          </nav>

          <div className="header-actions">
            <button className="icon-btn header-link" data-search aria-label="Search">
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.5">
                <circle cx="8" cy="8" r="6" />
                <path d="M12.5 12.5 L17 17" />
              </svg>
            </button>
            <a href="/contact" className="investor-pill">Contact Us</a>
            <button
              className="menu-btn"
              id="menuBtn"
              aria-label="Open menu"
              onClick={() => setDrawerOpen(true)}
            >
              <span />
              <span />
            </button>
          </div>
        </div>

        {/* Mega Menu */}
        <div
          className={`mega${isOpen ? ' open' : ''}`}
          id="mega"
          aria-hidden={!isOpen}
          onMouseEnter={() => {
            if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
          }}
        >
          <div className="container mega-container">
            {/* Verticals */}
            <div
              className={`mega-panel${activePanel === 'verticals' ? ' active' : ''}`}
              data-menu="verticals"
              ref={(el) => { panelRefs.current['verticals'] = el; }}
            >
              <div className="mega-cap">
                <div className="eyebrow muted">Verticals</div>
                <h4>12 businesses. One vision.</h4>
                <p>Diarch Group operates across real estate, commerce, media, tech, trade, and more.</p>
                <a href="/verticals" className="link">
                  View all verticals <ArrowIcon />
                </a>
              </div>
              <div className="mega-col">
                <h5>Commerce &amp; Lifestyle</h5>
                <ul>
                  <li><a href="https://www.diarchhomes.com" target="_blank" rel="noopener noreferrer">Diarch Homes<small>Real estate development</small></a></li>
                  <li><a href="https://www.diarchgo.com" target="_blank" rel="noopener noreferrer">DiarchGo<small>Quick commerce platform</small></a></li>
                  <li><a href="https://www.diarchfoodcourt.com" target="_blank" rel="noopener noreferrer">Diarch Food Court<small>Food &amp; hospitality</small></a></li>
                  <li><a href="https://www.diarchorganic.com" target="_blank" rel="noopener noreferrer">Diarch Organic<small>Home-grown spices &amp; produce</small></a></li>
                </ul>
              </div>
              <div className="mega-col">
                <h5>Infrastructure &amp; Trade</h5>
                <ul>
                  <li><a href="https://www.diarchbuildcon.com" target="_blank" rel="noopener noreferrer">Diarch Buildcon<small>Government infrastructure contracts</small></a></li>
                  <li><a href="https://www.diarchinternational.com" target="_blank" rel="noopener noreferrer">Diarch International<small>Import &amp; export trade</small></a></li>
                  <li><a href="/verticals">RCC &amp; Paints<small>Construction materials</small></a></li>
                  <li><a href="https://kansaara.com" target="_blank" rel="noopener noreferrer">Kaansara Luxury Metals<small>Luxury metals &amp; jewellery</small></a></li>
                </ul>
              </div>
              <div className="mega-col">
                <h5>Media &amp; Technology</h5>
                <ul>
                  <li><a href="https://www.diarch360.com" target="_blank" rel="noopener noreferrer">Diarch 360<small>SaaS business operating system</small></a></li>
                  <li><a href="https://www.diarchnews.com" target="_blank" rel="noopener noreferrer">Diarch News<small>Media &amp; journalism</small></a></li>
                  <li><a href="/verticals">Diarch Entertainment<small>Entertainment &amp; content network</small></a></li>
                  <li><a href="https://www.diarchmarketing.com" target="_blank" rel="noopener noreferrer">Diarch Marketing<small>Brand &amp; performance marketing</small></a></li>
                </ul>
              </div>
              <a href="/verticals" className="mega-feature">
                <div className="ph dark" data-label="/photo: Patna skyline" style={{ position: 'absolute', inset: 0 }} />
                <div style={{ position: 'relative', zIndex: 1 }}>
                  <div className="eyebrow">EST. 2014 · BIHAR</div>
                  <h4>Built from the ground up.</h4>
                </div>
                <div style={{ position: 'relative', zIndex: 1 }} className="link">
                  Our story <ArrowIcon />
                </div>
              </a>
            </div>

            {/* About */}
            <div
              className={`mega-panel${activePanel === 'about' ? ' active' : ''}`}
              data-menu="about"
              ref={(el) => { panelRefs.current['about'] = el; }}
            >
              <div className="mega-cap">
                <div className="eyebrow muted">About</div>
                <h4>Founded in Bihar. Built for India.</h4>
                <p>Ranjan Kumar Ojha founded Diarch Group in 2014 with a vision to build world-class businesses from Bihar.</p>
                <a href="/#about" className="link">
                  Our story <ArrowIcon />
                </a>
              </div>
              <div className="mega-col">
                <h5>Leadership</h5>
                <ul>
                  <li><a href="/#about">Ranjan Kumar Ojha<small>Founder &amp; Chairman</small></a></li>
                  <li><a href="/#about">Our Vision<small>Bihar to the world</small></a></li>
                  <li><span>Governance<small>How we operate</small></span></li>
                  <li><a href="/#about">History<small>EST. 2014</small></a></li>
                </ul>
              </div>
              <div className="mega-col">
                <h5>Presence</h5>
                <ul>
                  <li><a href="/#sectors">Bihar &amp; East India<small>Patna HQ &amp; key cities</small></a></li>
                  <li><a href="/#sectors">Pan India<small>Delhi, Mumbai, Bangalore</small></a></li>
                  <li><a href="/#sectors">International<small>Dubai, Singapore &amp; more</small></a></li>
                </ul>
              </div>
              <div className="mega-col">
                <h5>Connect</h5>
                <ul>
                  <li><a href="/#insights">Newsroom<small>Latest updates</small></a></li>
                  <li><a href="/careers">Careers<small>Join the team</small></a></li>
                  <li><a href="/contact">Contact<small>Get in touch</small></a></li>
                  <li><a href="mailto:info@diarchgroup.com">Email Us<small>info@diarchgroup.com</small></a></li>
                </ul>
              </div>
              <a href="/#about" className="mega-feature">
                <div className="ph dark" data-label="/photo: Ranjan Kumar Ojha" style={{ position: 'absolute', inset: 0 }} />
                <div style={{ position: 'relative', zIndex: 1 }}>
                  <div className="eyebrow">Founder</div>
                  <h4>Ranjan Kumar Ojha</h4>
                </div>
                <div style={{ position: 'relative', zIndex: 1 }} className="link">
                  Read his story <ArrowIcon />
                </div>
              </a>
            </div>

            {/* Insights */}
            <div
              className={`mega-panel${activePanel === 'insights' ? ' active' : ''}`}
              data-menu="insights"
              ref={(el) => { panelRefs.current['insights'] = el; }}
            >
              <div className="mega-cap">
                <div className="eyebrow muted">Insights</div>
                <h4>News &amp; perspectives from Diarch.</h4>
                <p>Updates from across our 12 verticals: business, trade, media, and more.</p>
                <a href="/#insights" className="link">
                  All updates <ArrowIcon />
                </a>
              </div>
              <div className="mega-col">
                <h5>Latest</h5>
                <ul>
                  <li><a href="https://www.diarchgo.com" target="_blank" rel="noopener noreferrer">DiarchGo Expansion<small>Jun 2026</small></a></li>
                  <li><a href="https://www.diarchbuildcon.com" target="_blank" rel="noopener noreferrer">Buildcon Contract Win<small>May 2026</small></a></li>
                  <li><a href="https://www.diarchnews.com" target="_blank" rel="noopener noreferrer">Diarch News Launch<small>Apr 2026</small></a></li>
                  <li><a href="https://www.diarch360.com" target="_blank" rel="noopener noreferrer">Diarch 360 Update<small>Mar 2026</small></a></li>
                </ul>
              </div>
              <div className="mega-col">
                <h5>By Vertical</h5>
                <ul>
                  <li><span>Commerce &amp; Retail<small>DiarchGo, Organic, Food</small></span></li>
                  <li><span>Infrastructure<small>Buildcon, RCC &amp; Paints</small></span></li>
                  <li><span>Media &amp; Entertainment<small>Diarch News, DEN</small></span></li>
                  <li><span>Technology<small>Diarch 360</small></span></li>
                </ul>
              </div>
              <div className="mega-col">
                <h5>Press</h5>
                <ul>
                  <li><span>Press Releases</span></li>
                  <li><span>Media Coverage</span></li>
                  <li><a href="/contact">Media Enquiries</a></li>
                </ul>
              </div>
              <a href="https://www.diarchgo.com" target="_blank" rel="noopener noreferrer" className="mega-feature">
                <div className="ph bronze" data-label="/photo: Bihar landscape" style={{ position: 'absolute', inset: 0 }} />
                <div style={{ position: 'relative', zIndex: 1 }}>
                  <div className="eyebrow">Update · Jun 2026</div>
                  <h4>DiarchGo expands to 5 cities.</h4>
                </div>
                <div style={{ position: 'relative', zIndex: 1 }} className="link">
                  Read more <ArrowIcon />
                </div>
              </a>
            </div>
          </div>
        </div>
      </header>

      {/* Scrim */}
      <div
        className={`mega-scrim${isOpen ? ' open' : ''}`}
        id="megaScrim"
        aria-hidden="true"
        onClick={() => closeMega(true)}
      />

      <MobileDrawer isOpen={drawerOpen} onClose={() => setDrawerOpen(false)} />
    </>
  );
}
