import Image from 'next/image';

export default function LetterFeature() {
  return (
    <section className="letter reveal" id="about" data-screen-label="05 Letter">
      <div className="container letter-grid">
        <div className="letter-photo-wrap">
          <Image
            src="/Ranjan-Kumar-Ojha.jpg.webp"
            alt="Ranjan Kumar Ojha, Chairman"
            className="letter-photo"
            width={420}
            height={504}
            sizes="(max-width: 900px) 100vw, 420px"
            style={{ objectFit: 'cover', width: '100%', height: 'auto' }}
          />
        </div>
        <div className="letter-text">
          <div className="eyebrow">From the Founder &amp; Chairman</div>
          <p className="letter-quote">
            Bihar is not a starting point. It is a launchpad. We did not build Diarch Group despite
            our roots; we built it because of them. Every business we run is a proof of what India&apos;s
            heartland is capable of when given the right platform, ambition, and discipline.
          </p>
          <div className="signature">
            <svg
              width="120"
              height="40"
              viewBox="0 0 120 40"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              style={{ color: 'var(--ink)' }}
            >
              <path
                d="M4 28 C 10 14, 18 8, 24 18 S 36 32, 44 22 C 50 14, 58 12, 66 22 C 72 30, 82 26, 88 16 C 92 8, 100 6, 110 18"
                strokeLinecap="round"
              />
            </svg>
            <div>
              <div className="signature-name">Ranjan Kumar Ojha</div>
              <div className="signature-title">Founder &amp; Chairman, Diarch Group</div>
            </div>
          </div>
          <a href="/contact" className="btn btn-ghost">
            Get in touch
            <svg className="arrow" viewBox="0 0 18 10" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M0 5h17M12 1l4 4-4 4" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
