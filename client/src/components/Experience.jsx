import { useEffect, useRef, useState } from "react";
import HScroll from "./HScroll";
import seoSearchPerformance from "../assets/Australian-Client/seo-search-performance.png";
import seoRankingPerformance from "../assets/Australian-Client/seo-ranking-performance.png";

const experiences = [
  {
    id: "us-child-center",
    company: "Confidential US Child Center",
    role: "Full-Time IT Developer",
    period: "Oct 2026 – Present",
    codeFilename: "child-center-ops.ts",
    codeSnippet: `const currentRole = {
  employer:  "Confidential US Child Center",
  role:      "Full-Time IT Developer",
  period:    "Oct 2026 – Present",
  focus:     ["IT Development", "Operations Automation"],
}`,
    highlights: [
      "Developing automation to support the child center's day-to-day operations",
    ],
    tags: ["IT Development", "Operations Automation", "Child Care"],
  },
  {
    id: "australian-client",
    company: "Australian Hospitality/Food Retail Client",
    role: "Freelance Web Developer & VA",
    period: "July 2026 – Present",
    codeFilename: "freelance-va.ts",
    codeSnippet: `const clientEngagement = {
  client:    "Australian Hospitality/Food Retail Client",
  role:      "Freelance Web Developer & VA",
  period:    "July 2026 – Present",
  platforms: ["Kajabi", "Squarespace"],
  apps:      ["Stock Inventory Web App"],
  focus:     ["SEO Strategies", "Booking Workflows", "Multi-Location Ops"],
}`,
    highlights: [
      "Built and maintained multi-location business websites on Kajabi and Squarespace, ensuring consistent branding and functionality across sites",
      "Developed a web app for stock inventory management, streamlining operations across multiple locations",
      "Implemented SEO optimization strategies to improve organic search visibility and drive traffic",
      "Automated email booking workflows in Kajabi, reducing manual admin workload and improving client response times",
    ],
    seoProof: {
      eyebrow: "SEO performance",
      summary: "Measured search visibility and organic-growth improvements for the client's hospitality and retail web presence.",
      metrics: [
        { value: "969", label: "Search clicks" },
        { value: "24.8K", label: "Impressions" },
        { value: "3.9%", label: "Average CTR" },
        { value: "9.1", label: "Average position" },
      ],
      images: [
        {
          src: seoSearchPerformance,
          alt: "Google Search Console performance showing clicks, impressions, CTR, and average position",
        },
        {
          src: seoRankingPerformance,
          alt: "Search traffic and keyword-ranking performance report",
        },
      ],
    },
    tags: [
      "Kajabi",
      "Squarespace",
      "Web App Dev",
      "Stock Inventory",
      "SEO Optimization",
      "Email Automation",
      "Workflow Automation",
      "Remote Collaboration",
    ],
  },
  {
    id: "ubma",
    company: "UBMA.org (UK-Based Client)",
    role: "Virtual Assistant & Web Specialist",
    period: "June 2026 – Present",
    codeFilename: "ubma-va.ts",
    codeSnippet: `const ubmaEngagement = {
  client:       "UBMA.org (UK-Based Client)",
  role:         "Virtual Assistant",
  period:       "June 2026 – Present",
  website:      "ubma.org",
  focus:        ["Web Management", "Social Media", "Remote Admin Support"],
  deliverables: ["Content Accuracy", "Social Media Growth", "Online Presence"],
}`,
    highlights: [
      "Managed and updated the client's website (ubma.org), ensuring content accuracy and functionality",
      "Handled social media accounts — planning, scheduling, and publishing content to grow engagement",
      "Provided general administrative support and remote coordination for the client's online presence",
    ],
    tags: [
      "ubma.org",
      "Website Updates",
      "Social Media",
      "Content Planning",
      "Administrative Support",
      "Remote Coordination",
    ],
  },
  {
    id: "fildev",
    company: "Fildev Cloud Business and Software",
    role: "Software Engineering Intern",
    period: "Dec 2025 – Apr 2026",
    codeFilename: "fildev-internship.ts",
    codeSnippet: `const fildevInternship = {
  company:   "Fildev Cloud Business and Software",
  role:      "Software Engineering Intern",
  period:    "Dec 2025 – Apr 2026",
  stack:     ["MERN Stack", "React", "Node.js", "Express", "MongoDB"],
  platforms: ["Wix Studio", "WordPress"],
  focus:     ["QA Testing", "Architecture Decisions", "Tech Consulting", "SEO Backlinks"],
}`,
    highlights: [
      "Performed QA testing across multiple features — writing test cases, identifying bugs, and validating fixes prior to release",
      "Built full-stack features using the MERN stack and contributed to architecture decisions for a multi-module web platform",
      "Authored system architecture documents, technical diagrams, and internal documentation as an in-house Technical Consultant",
      "Resolved UI inconsistencies in Wix Studio; built SEO backlink structures and maintained WordPress sites",
    ],
    tags: [
      "MERN Stack",
      "QA Testing",
      "System Architecture",
      "Technical Consulting",
      "Wix Studio",
      "WordPress",
      "SEO Backlinks",
      "Bug Validation",
    ],
  },
];

export default function Experience() {
  const [selected, setSelected] = useState(null);
  const closeRef = useRef(null);
  const triggerRef = useRef(null);

  useEffect(() => {
    if (!selected) {
      triggerRef.current?.focus();
      return undefined;
    }

    closeRef.current?.focus();
    const handleKeyDown = (event) => {
      if (event.key === "Escape") setSelected(null);
    };

    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [selected]);

  const openDetail = (exp, trigger) => {
    triggerRef.current = trigger;
    setSelected(exp);
  };

  return (
    <section className="section" id="experience" aria-labelledby="experience-title">
      <div className="wrap">
        <div className="sec-head">
          <div className="sec-index">
            <b>05</b>
            Clients
          </div>
          <div>
            <h2 id="experience-title">
              Who I've <em>worked</em> with.
            </h2>
            <p className="lede">Scroll through the teams and clients I've built for, remote-first.</p>
          </div>
        </div>

        <HScroll label="Client experience">
          {experiences.map((exp) => (
            <article className="client-card" data-card key={exp.id} role="listitem">
              <div className="client-card-top">
                <span className="exp-period">{exp.period}</span>
              </div>
              <h3>{exp.company}</h3>
              <p className="case-label">{exp.role}</p>
              <p className="client-summary">{exp.highlights[0]}</p>
              <div className="tags">
                {exp.tags.slice(0, 3).map((tag) => <span key={tag}>{tag}</span>)}
              </div>
              <button type="button" className="text-link" onClick={(event) => openDetail(exp, event.currentTarget)}>
                View details <span aria-hidden="true">↗</span>
              </button>
            </article>
          ))}
        </HScroll>
      </div>

      {selected && (
        <div className="overlay" onMouseDown={(event) => event.target === event.currentTarget && setSelected(null)}>
          <section className="dialog" role="dialog" aria-modal="true" aria-labelledby="exp-dialog-title">
            <div className="dialog-top">
              <span className="case-label" style={{ marginTop: 0 }}>{selected.period}</span>
              <button
                ref={closeRef}
                type="button"
                className="icon-btn"
                onClick={() => setSelected(null)}
                aria-label="Close client details"
              >
                <span aria-hidden="true" style={{ fontSize: 22, lineHeight: 1 }}>×</span>
              </button>
            </div>
            <h2 id="exp-dialog-title">{selected.company}</h2>
            <p className="exp-role">{selected.role}</p>

            <div className="spec">
              <div className="spec-bar">{selected.codeFilename}</div>
              <pre>
                <code>{selected.codeSnippet}</code>
              </pre>
            </div>

            <ul className="exp-highlights">
              {selected.highlights.map((highlight) => (
                <li key={highlight}>
                  <span className="arrow" aria-hidden="true">→</span>
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>

            {selected.seoProof && (
              <div className="seo">
                <p className="sub-head">{selected.seoProof.eyebrow}</p>
                <p className="lede" style={{ fontSize: 16 }}>{selected.seoProof.summary}</p>
                <div className="seo-metrics">
                  {selected.seoProof.metrics.map((metric) => (
                    <div className="seo-metric" key={metric.label}>
                      <strong>{metric.value}</strong>
                      <span>{metric.label}</span>
                    </div>
                  ))}
                </div>
                <div className="seo-evidence">
                  {selected.seoProof.images.map((image) => (
                    <a key={image.src} href={image.src} target="_blank" rel="noopener noreferrer" aria-label={`Open larger view: ${image.alt}`}>
                      <img src={image.src} alt={image.alt} loading="lazy" />
                      <span>View evidence ↗</span>
                    </a>
                  ))}
                </div>
              </div>
            )}

            <p className="sub-head" style={{ marginTop: 32 }}>Focus areas</p>
            <div className="tags">
              {selected.tags.map((tag) => <span key={tag}>{tag}</span>)}
            </div>
          </section>
        </div>
      )}
    </section>
  );
}
