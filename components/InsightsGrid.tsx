/* eslint-disable @next/next/no-img-element */

const ArrowIcon = () => (
  <svg width="14" height="8" viewBox="0 0 14 8" fill="none" stroke="currentColor" strokeWidth="1.5">
    <path d="M0 4h13M9 1l3 3-3 3" />
  </svg>
);

export default function InsightsGrid() {
  return (
    <section className="insights reveal" id="insights" data-screen-label="06 Insights">
      <div className="container">
        <div className="section-head">
          <div className="eyebrow">Latest from Diarch</div>
          <h2 className="display h2 title">
            News &amp; <span className="accent">perspectives.</span>
          </h2>
          <a href="#" className="link" style={{ alignSelf: 'end' }}>
            All updates <ArrowIcon />
          </a>
        </div>

        <div className="insights-grid">
          <article className="insight dark feature">
            <div className="insight-img">
              <img
                src="/images/spices4.jpg"
                alt="Fresh groceries and produce"
                className="insight-photo"
              />
            </div>
            <div className="insight-body">
              <div className="meta">
                DiarchGo <span style={{ margin: '0 8px', opacity: 0.5 }}>·</span> Jun 2026
              </div>
              <h3>Quick commerce comes to Bihar: DiarchGo expands to 5 new cities</h3>
              <p>
                DiarchGo&apos;s hyperlocal delivery platform is redefining how Bihari consumers access
                groceries, essentials, and daily needs, in under 30 minutes.
              </p>
              <a href="#" className="link">
                Read more <ArrowIcon />
              </a>
            </div>
          </article>

          <article className="insight">
            <div className="insight-img">
              <img
                src="/images/construction4.jpg"
                alt="Infrastructure construction site"
                className="insight-photo"
              />
            </div>
            <div className="insight-body">
              <div className="meta">
                Diarch Buildcon <span style={{ margin: '0 8px', opacity: 0.5 }}>·</span> May 2026
              </div>
              <h3>Diarch Buildcon wins ₹120 Cr state infrastructure contract</h3>
              <p>
                Government contract win spans road infrastructure and public utility projects across
                three districts in Bihar.
              </p>
              <a href="#" className="link">
                Read brief <ArrowIcon />
              </a>
            </div>
          </article>

          <article className="insight">
            <div className="insight-img">
              <img
                src="/images/new2.jpg"
                alt="Diarch News studio"
                className="insight-photo"
              />
            </div>
            <div className="insight-body">
              <div className="meta">
                Diarch News <span style={{ margin: '0 8px', opacity: 0.5 }}>·</span> Apr 2026
              </div>
              <h3>Diarch News Network launches 24/7 regional channel</h3>
              <p>
                Expanding Bihar&apos;s media landscape with independent, ground-up journalism and
                entertainment programming for the state and diaspora.
              </p>
              <a href="#" className="link">
                Read more <ArrowIcon />
              </a>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}

