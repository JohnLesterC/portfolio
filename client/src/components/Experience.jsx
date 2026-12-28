import { useEffect, useRef, useState } from "react";
import seoSearchPerformance from "../assets/Australian-Client/seo-search-performance.png";
import seoRankingPerformance from "../assets/Australian-Client/seo-ranking-performance.png";

const experiences = [
  {
    id: "holistic-seo",
    period: "Dec 2026 – Present",
    label: "Holistic SEO · Digital Marketing Agency",
    role: "Web Developer",
    summary: "Building and maintaining WordPress websites for the agency's clients, implementing technical SEO fixes and content optimization and design to support search performance.",
    tags: ["WordPress", "Technical SEO", "Content Optimization", "Design"],
  },
  {
    id: "us-child-center",
    period: "Oct 2026 – Present",
    label: "Confidential US Child Center",
    role: "Full-Time IT Developer",
    summary: "Developing automation to support the child center's day-to-day operations.",
    tags: ["IT development", "Operations automation", "Child care"],
  },
  {
    id: "australian-client",
    period: "Jul 2026 – Present",
    label: "Australian hospitality / food retail client",
    role: "Freelance Web Developer & VA",
    summary: "Built and maintained multi-location business websites on Kajabi and Squarespace, keeping branding and functionality consistent. Also shipped a stock-inventory web app and automated email booking workflows.",
    tags: ["Kajabi", "Squarespace", "Web app development", "SEO"],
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
  },
  {
    id: "ubma",
    period: "Jun 2026 – Present",
    label: "UBMA.org · UK-based client",
    role: "Virtual Assistant & Web Specialist",
    summary: "Managed and updated the website, maintaining accurate content and reliable functionality, plus social media planning and scheduling.",
    tags: ["Website updates", "Social media", "Remote admin"],
  },
  {
    id: "fildev",
    period: "Dec 2025 – Apr 2026",
    label: "Fildev Cloud Business and Software",
    role: "Software Engineering Intern",
    summary: "Performed QA testing across product features, writing test cases, identifying bugs, and validating fixes. Built full-stack features with the MERN stack.",
    tags: ["MERN stack", "QA testing", "System architecture"],
  },
];

export default function Experience() {
  const [seoOpen, setSeoOpen] = useState(null);
  const closeRef = useRef(null);
  const triggerRef = useRef(null);

  useEffect(() => {
    if (!seoOpen) {
      triggerRef.current?.focus();
      return undefined;
    }

    closeRef.current?.focus();
    const handleKeyDown = (event) => {
      if (event.key === "Escape") setSeoOpen(null);
    };

    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [seoOpen]);

  return (
    <section className="section" id="experience" aria-labelledby="experience-title">
      <div className="wrap">
        <div className="sec-head">
          <p className="eyebrow">05 · Experience</p>
          <h2 id="experience-title">
            People and teams <em>I've worked with.</em>
          </h2>
          <p className="lede">Remote-first experience across software, hospitality, child care, and web platforms.</p>
        </div>

        <div className="exp-list">
          {experiences.map((exp) => (
            <article className="exp-row" key={exp.id}>
              <p className="exp-period">{exp.period}</p>
              <div>
                <p className="case-label">{exp.label}</p>
                <h3 className="exp-company">{exp.role}</h3>
                <p className="exp-summary">{exp.summary}</p>
                <div className="tags">
                  {exp.tags.map((tag) => <span key={tag}>{tag}</span>)}
                </div>
                {exp.seoProof && (
                  <p style={{ marginTop: 12 }}>
                    <button
                      type="button"
                      className="text-link"
                      onClick={(event) => {
                        triggerRef.current = event.currentTarget;
                        setSeoOpen(exp.seoProof);
                      }}
                    >
                      View SEO performance <span aria-hidden="true">↗</span>
                    </button>
                  </p>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>

      {seoOpen && (
        <div className="overlay" onMouseDown={(event) => event.target === event.currentTarget && setSeoOpen(null)}>
          <section className="dialog" role="dialog" aria-modal="true" aria-labelledby="seo-dialog-title">
            <div className="dialog-top">
              <span className="eyebrow" style={{ margin: 0 }}>{seoOpen.eyebrow}</span>
              <button
                ref={closeRef}
                type="button"
                className="icon-btn"
                onClick={() => setSeoOpen(null)}
                aria-label="Close SEO performance details"
              >
                <span aria-hidden="true" style={{ fontSize: 20, lineHeight: 1 }}>×</span>
              </button>
            </div>
            <h2 id="seo-dialog-title">SEO performance</h2>
            <p className="lede" style={{ marginTop: 8 }}>{seoOpen.summary}</p>
            <div className="svc-grid" style={{ gridTemplateColumns: "repeat(2, minmax(0, 1fr))", marginTop: 20, gap: 12 }}>
              {seoOpen.metrics.map((metric) => (
                <div className="svc-card" key={metric.label} style={{ padding: 16, textAlign: "center" }}>
                  <strong style={{ display: "block", fontSize: 26, fontWeight: 800 }}>{metric.value}</strong>
                  <span style={{ fontSize: 12.5, color: "var(--ink-3)" }}>{metric.label}</span>
                </div>
              ))}
            </div>
            <div className="dialog-thumbs" style={{ gridTemplateColumns: "repeat(2, minmax(0, 1fr))", marginTop: 20 }}>
              {seoOpen.images.map((image) => (
                <a key={image.src} href={image.src} target="_blank" rel="noopener noreferrer" aria-label={`Open larger view: ${image.alt}`}>
                  <img src={image.src} alt={image.alt} loading="lazy" style={{ width: "100%", borderRadius: 10 }} />
                </a>
              ))}
            </div>
          </section>
        </div>
      )}
    </section>
  );
}
