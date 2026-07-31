export default function SiteFooter() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="mega-wordmark">
          Diarch Group<span className="dot">.</span>
        </div>
        <div className="rule" style={{ marginBottom: '64px' }} />

        <div className="footer-top">
          <div className="footer-brand">
            <p>
              A diversified business conglomerate founded by Ranjan Kumar Ojha in 2014.
              Operating 12 verticals across India and globally, rooted in Bihar, reaching the world.
            </p>
            <p style={{ marginTop: '16px', fontFamily: 'var(--font-mono)', fontSize: '11px', letterSpacing: '0.08em', color: 'var(--muted)', textTransform: 'uppercase' }}>
              EST. 2014 · BIHAR · INDIA · GLOBAL
            </p>
          </div>
          <div className="footer-col">
            <h5>Verticals</h5>
            <ul>
              <li><a href="https://www.diarchhomes.com" target="_blank" rel="noopener noreferrer">Diarch Homes</a></li>
              <li><a href="https://www.diarchgo.com" target="_blank" rel="noopener noreferrer">DiarchGo</a></li>
              <li><a href="https://www.diarchbuildcon.com" target="_blank" rel="noopener noreferrer">Diarch Buildcon</a></li>
              <li><a href="https://www.diarchorganic.com" target="_blank" rel="noopener noreferrer">Diarch Organic</a></li>
              <li><a href="https://www.diarchinternational.com" target="_blank" rel="noopener noreferrer">Diarch International</a></li>
              <li><a href="https://www.diarch360.com" target="_blank" rel="noopener noreferrer">Diarch 360</a></li>
            </ul>
          </div>
          <div className="footer-col">
            <h5>More Verticals</h5>
            <ul>
              <li><a href="https://www.diarchnews.com" target="_blank" rel="noopener noreferrer">Diarch News</a></li>
              <li><a href="/verticals">Diarch Entertainment</a></li>
              <li><a href="https://www.diarchmarketing.com" target="_blank" rel="noopener noreferrer">Diarch Marketing</a></li>
              <li><a href="https://www.diarchfoodcourt.com" target="_blank" rel="noopener noreferrer">Diarch Food Court</a></li>
              <li><a href="/verticals">Kaansara Luxury Metals</a></li>
              <li><a href="/verticals">RCC &amp; Paints</a></li>
            </ul>
          </div>
          <div className="footer-col">
            <h5>Company</h5>
            <ul>
              <li><a href="#about">About Ranjan Kumar Ojha</a></li>
              <li><a href="#about">Our Story</a></li>
              <li><a href="#insights">News &amp; Insights</a></li>
              <li><a href="#careers">Careers</a></li>
            </ul>
          </div>
          <div className="footer-col">
            <h5>Connect</h5>
            <ul>
              <li><a href="/contact">Contact Us</a></li>
              <li><a href="/contact">Partnerships</a></li>
              <li><a href="/contact">Media Inquiries</a></li>
              <li><a href="mailto:info@diarchgroup.com">info@diarchgroup.com</a></li>
            </ul>
          </div>
        </div>

        <div className="footer-legal">
          <div>© 2014-2026 Diarch Group. All rights reserved.</div>
          <div className="footer-legal-links">
            <a href="#">Privacy</a>
            <a href="#">Terms</a>
            <a href="/contact">Contact</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
