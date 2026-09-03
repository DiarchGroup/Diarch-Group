import Image from 'next/image';

export default function CareersBand() {
  return (
    <section className="careers reveal" id="careers" data-screen-label="08 Careers" data-nav-dark>
      <div className="container careers-grid">
        <div className="careers-photo-wrap">
          <Image
            src="/images/diarch-group-site-team-bihar.jpg"
            alt="Diarch Group site team on a project"
            className="careers-photo"
            width={1200}
            height={900}
            sizes="(max-width: 900px) 100vw, 50vw"
            quality={70}
          />
        </div>
        <div>
          <div className="eyebrow">Careers</div>
          <h2 className="display h2">
            Join the <span className="accent">Diarch family.</span>
          </h2>
          <p>
            We are hiring across all 12 verticals, from technology to trade, media to metals,
            real estate to quick commerce. If you are driven, curious, and want to build something
            that lasts, there is a place for you here.
          </p>
          <a href="/careers" className="btn btn-primary">
            Explore Opportunities
            <svg className="arrow" viewBox="0 0 18 10" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M0 5h17M12 1l4 4-4 4" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
