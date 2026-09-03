import { INSIGHTS } from '@/lib/insights';
import Image from 'next/image';

const ArrowIcon = () => (
  <svg width="14" height="8" viewBox="0 0 14 8" fill="none" stroke="currentColor" strokeWidth="1.5">
    <path d="M0 4h13M9 1l3 3-3 3" />
  </svg>
);

const CLASSNAMES = ['insight dark feature', 'insight', 'insight'];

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
          {INSIGHTS.map((a, i) => (
            <article className={CLASSNAMES[i] ?? 'insight'} key={a.slug}>
              <div className="insight-img">
                <Image
                  src={a.img}
                  alt={a.alt}
                  className="insight-photo"
                  fill
                  sizes="(max-width: 900px) 100vw, 33vw"
                  quality={68}
                />
              </div>
              <div className="insight-body">
                <div className="meta">
                  {a.vertical} <span style={{ margin: '0 8px', opacity: 0.5 }}>·</span> {a.date}
                </div>
                <h3>
                  <a href={`/insights/${a.slug}`}>{a.title}</a>
                </h3>
                <p>{a.excerpt}</p>
                <a href={`/insights/${a.slug}`} className="link">
                  Read more: {a.title} <ArrowIcon />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
