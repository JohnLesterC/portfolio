const services = [
  {
    number: "01",
    title: "Custom business systems & web apps",
    description:
      "Tailored portals for inventory tracking, invoicing, cash audits, and operational dashboards. Built around the way your team actually works.",
    stack: "React · Node.js · MERN · Cloud DBs",
  },
  {
    number: "02",
    title: "Workflow automation & integrations",
    description:
      "Connect disconnected tools across bookings, email pipelines, Square, webhooks, and AI-assisted workflows to eliminate repetitive data entry.",
    stack: "Square API · Zapier · Make · n8n",
  },
  {
    number: "03",
    title: "Web platform builds & CMS",
    description:
      "High-performance business websites and membership platforms with clean SEO and fast load times, built on the platform that fits your team.",
    stack: "Wix Studio · Squarespace · Kajabi · WordPress",
  },
];

export default function Services() {
  return (
    <section className="section" id="services" aria-labelledby="services-title">
      <div className="wrap">
        <div className="sec-head">
          <div className="sec-index">
            <b>01</b>
            Services
          </div>
          <div>
            <h2 id="services-title">
              Less busywork. <em>Better</em> business systems.
            </h2>
            <p className="lede">
              Practical software and connected workflows, designed around the bottlenecks your team feels every day.
            </p>
          </div>
        </div>

        <div className="svc-list">
          {services.map((service) => (
            <article
              className="svc"
              id={service.number === "02" ? "automations" : undefined}
              key={service.number}
            >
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
