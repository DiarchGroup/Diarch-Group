'use client';

import { useEffect } from 'react';
import Image from 'next/image';

interface MobileDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function MobileDrawer({ isOpen, onClose }: MobileDrawerProps) {
  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  return (
    <div
      className={`drawer${isOpen ? ' open' : ''}`}
      aria-hidden={!isOpen}
      id="drawer"
    >
      <div className="drawer-head">
        <span className="wordmark"><Image src="/diarch_group.png" alt="Diarch Group" className="wordmark-logo" width={131} height={92} sizes="131px" priority /></span>
        <button
          className="menu-btn"
          onClick={onClose}
          aria-label="Close menu"
          style={{ display: 'inline-flex' }}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M4 4l16 16M20 4L4 20" />
          </svg>
        </button>
      </div>
      <nav>
        <a href="/verticals" onClick={onClose}>Verticals</a>
        <a href="/#about" onClick={onClose}>About</a>
        <a href="/#insights" onClick={onClose}>Insights</a>
        <a href="/careers" onClick={onClose}>Careers</a>
        <a href="/contact" onClick={onClose}>Contact Us</a>
      </nav>
    </div>
  );
}
