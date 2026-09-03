export default function GlobalPresence() {
  return (
    <section className="presence reveal" id="sectors" data-screen-label="07 Presence">
      <div className="container presence-grid">
        <div className="eyebrow">Our Reach</div>
        <div>
          <h2 className="display h2 presence-title">
            Bihar to India.<br />
            <span className="accent">India to the world.</span>
          </h2>
          <div className="presence-regions">
            <div className="region">
              <h3>Bihar &amp; East India</h3>
              <ul>
                <li>Patna <span className="hq">HQ</span></li>
                <li>Gaya</li>
                <li>Muzaffarpur</li>
                <li>Bhagalpur</li>
                <li>Ranchi</li>
              </ul>
            </div>
            <div className="region">
              <h3>Pan India</h3>
              <ul>
                <li>Delhi <span className="hq">Hub</span></li>
                <li>Mumbai</li>
                <li>Kolkata</li>
                <li>Bangalore</li>
                <li>Hyderabad</li>
              </ul>
            </div>
            <div className="region">
              <h3>International</h3>
              <ul>
                <li>Dubai <span className="hq">Trade Hub</span></li>
                <li>Singapore</li>
                <li>London</li>
                <li>Nairobi</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
