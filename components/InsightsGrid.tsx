/* eslint-disable @next/next/no-img-element */
import { verticalHref, isExternal } from '@/lib/verticals';

const ArrowIcon = () => (
  <svg width="14" height="8" viewBox="0 0 14 8" fill="none" stroke="currentColor" strokeWidth="1.5">
    <path d="M0 4h13M9 1l3 3-3 3" />
  </svg>
);

// No article pages yet, so each card links out to the vertical's own site.
const ARTICLES = [
  {
    vertical: 'DiarchGo',
    date: 'Jun 2026',
    title: 'Quick commerce comes to Bihar: DiarchGo expands to 5 new cities',
    body:
      "DiarchGo's hyperlocal delivery platform is redefining how Bihari consumers access groceries, essentials, and daily needs, in under 30 minutes.",
    img: '/images/spices4.jpg',
    alt: 'Fresh groceries and produce',
    className: 'insight dark feature',
  },
  {
    vertical: 'Diarch Buildcon',
    date: 'May 2026',
    title: 'Diarch Buildcon wins ₹120 Cr state infrastructure contract',
    body:
      'Government contract win spans road infrastructure and public utility projects across three districts in Bihar.',
    img: '/images/construction4.jpg',
    alt: 'Infrastructure construction site',
    className: 'insight',
  },
  {
    vertical: 'Diarch News',
    date: 'Apr 2026',
    title: 'Diarch News Network launches 24/7 regional channel',
    body:
      "Expanding Bihar's media landscape with independent, ground-up journalism and entertainment programming for the state and diaspora.",
    img: '/images/new2.jpg',
    alt: 'Diarch News studio',
    className: 'insight',
  },
];

export default function InsightsGrid() {
  return (
    <section className="insights reveal" id="insights" data-screen-label="06 Insights">
      <div className="container">
        <div className="section-head">
          <div className="eyebrow">Latest from Diarch</div>
          <h2 className="display h2 title">
            News &amp; <span className="accent">perspectives.</span>
          </h2>
        </div>

        <div className="insights-grid">
          {ARTICLES.map((a) => {
            const href = verticalHref(a.vertical);
            const external = isExternal(href);
            return (
              <article className={a.className} key={a.title}>
                <div className="insight-img">
                  <img src={a.img} alt={a.alt} className="insight-photo" />
                </div>
                <div className="insight-body">
                  <div className="meta">
                    {a.vertical} <span style={{ margin: '0 8px', opacity: 0.5 }}>·</span> {a.date}
                  </div>
                  <h3>{a.title}</h3>
                  <p>{a.body}</p>
                  <a
                    href={href}
                    className="link"
                    {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  >
                    Visit {a.vertical} <ArrowIcon />
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
