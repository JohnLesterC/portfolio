const steps = [
  {
    title: "Discover the bottleneck",
    copy: "Find the handoffs, delays, and repetitive work where time and money are leaking.",
  },
  {
    title: "Map the simplest useful solution",
    copy: "Shape the workflow, then validate it early with an AI-assisted prototype.",
  },
  {
    title: "Build and connect",
    copy: "Develop the system, connect the tools, and account for real operational edge cases.",
  },
  {
    title: "Test, hand over, support",
    copy: "Test across devices and workflows, document the handover, and stay available as needs evolve.",
  },
];

export default function Process() {
  return (
    <section className="section" id="process" aria-labelledby="process-title">
      <div className="wrap about-grid">
        <div className="sec-head">
          <p className="eyebrow">03 · About</p>
          <h2 id="process-title">
            Independent by choice. <em>Invested in the outcome.</em>
          </h2>
          <p className="lede">
            I'm an independent developer with FiLDEV, focused on solving genuine operational bottlenecks for
            business owners. AI-assisted tools help me move quickly; I stay accountable for the architecture,
            quality, and delivery.
          </p>
        </div>

        <div>
          <p className="sub-head">How I work with remote clients</p>
          <ol className="steps">
            {steps.map((step, index) => (
              <li key={step.title}>
                <span className="step-n" aria-hidden="true">0{index + 1}</span>
                <div>
                  <h3>{step.title}</h3>
                  <p>{step.copy}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
