const offers = [
  {
    title: "Inventory & operations systems",
    copy: "Stock counts, audits and dashboards that replace spreadsheets.",
  },
  {
    title: "Booking & email automations",
    copy: "Bookings, follow-ups and CRM records that stay in sync on their own.",
  },
  {
    title: "Business websites & SEO",
    copy: "Fast, well-structured sites on the platform your team already uses.",
  },
];

const tools = ["Square API", "Kajabi", "Squarespace", "Wix Studio", "WordPress", "MERN", "Zapier", "n8n", "Make", "Webhooks"];

export default function Hero() {
  return (
    <section className="hero" id="hero">
      <div className="wrap">
        <div className="hero-grid">
          <div>
            <p className="eyebrow">
              <span className="status-dot" aria-hidden="true" />
              Available for new projects &amp; contracts
            </p>
            <h1>
              Systems that take the <em>busywork</em> off your team.
            </h1>
            <p className="lede">
              I'm John Lester, an AI-assisted full-stack developer. I build web apps,
              inventory and finance tools, and workflow automations for growing
              businesses in Australia, the UK and worldwide.
            </p>
            <div className="hero-cta">
              <a href="#projects" className="btn btn-primary">
                See the case studies <span aria-hidden="true">↓</span>
              </a>
              <a href="#contact" className="btn">
                Get in touch <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>

          <aside className="ledger" aria-label="What I build">
            <div className="ledger-head">
              <span>What I build</span>
              <span>Remote · AU / UK hours</span>
            </div>
            {offers.map((offer, index) => (
              <div className="ledger-row" key={offer.title}>
                <span className="n">0{index + 1}</span>
                <div>
                  <h3>{offer.title}</h3>
                  <p>{offer.copy}</p>
                </div>
              </div>
            ))}
            <div className="ledger-foot">
              <span>Based in Calamba City, PH</span>
              <span>FiLDEV</span>
            </div>
          </aside>
        </div>
      </div>

      <div className="marquee" aria-label="Tools and platforms I work with">
        <div className="marquee-track">
          <div className="marquee-group">
            {tools.map((tool) => <span key={tool}>{tool}</span>)}
          </div>
          <div className="marquee-group" aria-hidden="true">
            {tools.map((tool) => <span key={`${tool}-copy`}>{tool}</span>)}
          </div>
        </div>
      </div>
    </section>
  );
}
