import { useState } from "react";

const CALENDLY = "https://calendly.com/johnlestercamit/let-s-meet";

export default function Contact() {
  const [status, setStatus] = useState(null);
  const apiUrl = import.meta.env.VITE_API_URL || "";
  const endpoint = `${apiUrl.replace(/\/$/, "")}/api/contact`;

  const handleSubmit = async (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    setStatus({ type: "sending", message: "Sending your message…" });
    const payload = Object.fromEntries(new FormData(form).entries());

    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      // Error pages from the host (e.g. a sleeping backend) may not be JSON.
      const result = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(result.error || "Could not send your message.");
      form.reset();
      setStatus({ type: "success", message: "Thanks — your message is on its way. I’ll be in touch soon." });
    } catch (error) {
      setStatus({
        type: "error",
        message:
          error instanceof Error
            ? `${error.message} You can also email me directly.`
            : "Could not send your message. Please email me directly.",
      });
    }
  };

  return (
    <section className="section" id="contact" aria-labelledby="contact-title">
      <div className="wrap contact-grid">
        <div className="contact-intro">
          <div className="sec-index" style={{ paddingTop: 0, marginBottom: 20 }}>
            <b>06</b>
            Contact
          </div>
          <h2 id="contact-title" className="display">
            Have a workflow worth <em>improving?</em>
          </h2>
          <p className="lede" style={{ marginTop: 24 }}>
            Tell me where the friction is. I’ll help you find a practical way to make the work simpler, wherever
            your team is based.
          </p>
          <a className="big-mail" href="mailto:johnlestercamit@gmail.com">johnlestercamit@gmail.com</a>
          <p style={{ color: "var(--ink-3)", fontSize: 15 }}>
            Calamba City, Laguna, Philippines · Remote worldwide · aligned with AU/UK business hours
          </p>
          <div className="socials">
            <a href="https://github.com/JohnLesterC" target="_blank" rel="noopener noreferrer">GitHub ↗</a>
            <a href="https://www.linkedin.com/in/john-lester-camit" target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
            <a href={CALENDLY} target="_blank" rel="noopener noreferrer">Book a call ↗</a>
          </div>
        </div>

        <form className="contact-form" onSubmit={handleSubmit}>
          <div className="form-row">
            <div className="field">
              <label htmlFor="contact-name">Name</label>
              <input id="contact-name" name="name" autoComplete="name" required maxLength="100" placeholder="Your name" />
            </div>
            <div className="field">
              <label htmlFor="contact-email">Email</label>
              <input id="contact-email" name="email" type="email" autoComplete="email" required maxLength="200" placeholder="you@company.com" />
            </div>
          </div>

          <div className="field">
            <label htmlFor="contact-project-type">Project type</label>
            <select id="contact-project-type" name="projectType" defaultValue="" required>
              <option value="" disabled>Select what you need</option>
              <option>Business system or web app</option>
              <option>Workflow automation</option>
              <option>Website or CMS</option>
              <option>Ongoing development support</option>
              <option>Something else</option>
            </select>
          </div>

          <div className="field">
            <label htmlFor="contact-message">A little about your project</label>
            <textarea id="contact-message" name="message" required maxLength="2000" rows="5" placeholder="What would you like to make easier?" />
          </div>

          {/* Honeypot: hidden from people and screen readers; bots tend to fill it in. */}
          <div aria-hidden="true" style={{ position: "absolute", left: "-10000px", width: 1, height: 1, overflow: "hidden" }}>
            <label htmlFor="contact-website">Leave this field empty</label>
            <input id="contact-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
          </div>

          <button className="btn btn-primary form-submit" type="submit" disabled={status?.type === "sending"}>
            {status?.type === "sending" ? "Sending…" : "Send project enquiry"} <span aria-hidden="true">↗</span>
          </button>

          {status && (
            <p className={`feedback ${status.type}`} role={status.type === "error" ? "alert" : "status"}>
              {status.message}
            </p>
          )}

          <a className="text-link" href={CALENDLY} target="_blank" rel="noopener noreferrer" style={{ justifySelf: "start" }}>
            Prefer a quick call? Book an intro ↗
          </a>
        </form>
      </div>
    </section>
  );
}
