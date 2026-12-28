const services = [
  {
    number: "01",
    title: "Custom business systems & web apps",
    description:
      "Inventory, invoicing, cash audits, and operational dashboards designed around the way your team works.",
    stack: "React · Node.js · MERN · Cloud databases",
  },
  {
    number: "02",
    title: "Workflow automation & integrations",
    description:
      "Connect bookings, email, Square, webhooks, and AI-assisted workflows to reduce repetitive data entry.",
    stack: "Square API · Zapier · Make · n8n",
  },
  {
    number: "03",
    title: "Websites & content platforms",
    description:
      "Fast, well-structured business websites and membership platforms on tools your team already knows.",
    stack: "Wix Studio · Squarespace · Kajabi · WordPress",
  },
];

export default function Services() {
  return (
    <section className="section" id="services" aria-labelledby="services-title">
      <div className="wrap">
        <div className="sec-head">
          <p className="eyebrow">01 · Services</p>
          <h2 id="services-title">
            Less busywork. <em>Better business systems.</em>
          </h2>
          <p className="lede">
            Practical software and connected workflows, shaped around the bottlenecks your team feels every day.
          </p>
        </div>

        <div className="svc-grid">
          {services.map((service) => (
            <article className="svc-card" id={service.number === "02" ? "automations" : undefined} key={service.number}>
              <span className="svc-num">{service.number}</span>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
              <span className="svc-stack">{service.stack}</span>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
