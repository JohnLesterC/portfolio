const offers = [
  {
    title: "Inventory & operations systems",
    copy: "Stock counts, audits, and dashboards that replace spreadsheets.",
  },
  {
    title: "Booking & email automations",
    copy: "Bookings, follow-ups, and CRM records that stay in sync.",
  },
  {
    title: "Business websites & CMS",
    copy: "Fast, well-structured sites on platforms your team already uses.",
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
              Useful systems. <span className="accent-line">Less busywork.</span>
            </h1>
            <p className="lede">
              I'm John Lester, an AI-assisted full-stack developer. I help growing teams turn repetitive work into
              practical web apps, inventory and finance tools, and connected automations.
            </p>
            <div className="hero-cta">
              <a href="#projects" className="btn btn-primary">
                Explore selected work <span aria-hidden="true">↓</span>
              </a>
              <a href="#contact" className="btn">
                Tell me about your project <span aria-hidden="true">✎</span>
              </a>
            </div>
            <p className="hero-meta">
              Based in Calamba City, Philippines · Remote worldwide · AU / UK business hours
            </p>
          </div>

          <aside className="ledger" aria-label="What I build">
            <div className="ledger-head">
              <span>What I build</span>
              <span>Remote · Worldwide</span>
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
          </aside>
        </div>
      </div>

      <div className="marquee">
        <div className="wrap marquee-row" aria-label="Tools and platforms I work with">
          {tools.map((tool, index) => (
            <span key={tool}>
              {tool}
              {index < tools.length - 1 && <span aria-hidden="true"> ·</span>}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
