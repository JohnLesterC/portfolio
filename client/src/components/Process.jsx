const steps = [
  {
    title: "Discovery & workflow audit",
    copy: "Find the handoffs, delays, and repetitive work where time and money are leaking.",
  },
  {
    title: "Rapid architecture & prototyping",
    copy: "Map the simplest useful solution and validate the workflow early with AI-assisted prototypes.",
  },
  {
    title: "Production build & integrations",
    copy: "Build the system, connect APIs, and keep the real operational edge cases in view.",
  },
  {
    title: "Testing, handover & support",
    copy: "Test across devices and workflows, document the handoff, and stay available as needs evolve.",
  },
];

export default function Process() {
  return (
    <section className="section" id="process" aria-labelledby="process-title">
      <div className="wrap">
        <div className="sec-head">
          <div className="sec-index">
            <b>03</b>
            About
          </div>
          <div>
            <h2 id="process-title">
              Independent by choice. <em>Invested</em> in the outcome.
            </h2>
            <p className="lede">
              I'm an independent developer with FiLDEV, focused on building software that solves genuine
              operational bottlenecks for business owners. AI-assisted tools help me move quickly; I stay
              accountable for the architecture, quality, and delivery.
            </p>
          </div>
        </div>

        <div className="process-heading">
          <p className="sub-head">Remote collaboration</p>
          <h3>How I work with remote clients</h3>
        </div>

        <ol className="steps">
          {steps.map((step, index) => (
            <li key={step.title}>
              <span className="step-n" aria-hidden="true">0{index + 1}</span>
              <h3>{step.title}</h3>
              <p>{step.copy}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
