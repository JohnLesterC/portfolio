import { useEffect, useRef, useState } from "react";
import HScroll from "./HScroll";
import vantageScreenshot from "../assets/Vantage/ScreenShot Tool -20260925173620.png";
import vantageScreenshotTwo from "../assets/Vantage/ScreenShot Tool -20260925173650.png";
import vantageScreenshotThree from "../assets/Vantage/ScreenShot Tool -20260925173701.png";
import criticScreenshot from "../assets/the critic/screenshot-2026-09-26-140406.png";
import criticScreenshotTwo from "../assets/the critic/screenshot-2026-09-26-141000.png";
import criticScreenshotThree from "../assets/the critic/screenshot-2026-09-26-141449.png";
import proVaScreenshot from "../assets/Pro-VA/ScreenShot Tool -20260925173600.png";
import proVaScreenshotTwo from "../assets/Pro-VA/screenshot-2026-09-26-151253.png";
import proVaScreenshotThree from "../assets/Pro-VA/screenshot-2026-09-26-151351.png";
import ubmaProject from "../assets/UBMA/UBMA_PROJECT.png";

const caseStudies = [
  {
    number: "01",
    category: "systems",
    name: "Hospitality operations platform",
    label: "Multi-location hospitality group · Client name withheld",
    problem: "Stock counts, invoice checks, and cash-register audits happened separately across several locations, which made them hard to keep consistent and easy to lose track of.",
    built: "A centralized operations app for daily stock counts, invoice auditing, and cash-register audits across all locations, with a Square API integration and AI-assisted workflows for routine tasks, store inquiries, and admin work.",
    tools: ["Base44", "Square API", "AI workflows", "Kajabi", "Squarespace"],
    result: "One system now covers stock, invoice, and cash audits for every location. Email bookings and daily stock reports run automatically, cutting manual admin by hours each week and speeding up client response times.",
    mediaLabel: "Screenshots withheld because client permission was not granted.",
    nda: true,
  },
  {
    number: "02",
    category: "automation",
    name: "Daily Stock Flow",
    label: "Inventory and sales tracking · NDA",
    problem: "Multi-store retail teams needed a reliable, up-to-date view of inventory and sales without relying on manual tracking.",
    built: "A real-time inventory tracking system connected to Square, with discrepancy alerts and workflow automation.",
    tools: ["Square API", "Real-time inventory", "Discrepancy alerts"],
    result: "Inventory and sales data stay connected across stores, with discrepancies flagged for follow-up. Client details are limited by NDA.",
    mediaLabel: "Screenshots withheld because client permission was not granted.",
    nda: true,
  },
  {
    number: "03",
    category: "systems",
    name: "Vantage",
    label: "Financial management app",
    problem: "Tracking personal or business money flow across spreadsheets and notes is scattered, and repetitive data entry is slow.",
    built: "An end-to-end financial management and invoicing web application built on Base44, with structured data categorization, organized views, and automated workflows for repetitive data entry.",
    tools: ["Base44", "AI workflows"],
    result: "A working app you can try yourself in the live demo.",
    images: [
      { src: vantageScreenshot, alt: "Vantage financial management app dashboard" },
      { src: vantageScreenshotTwo, alt: "Vantage financial management app money flow view" },
      { src: vantageScreenshotThree, alt: "Vantage financial management app data view" },
    ],
    link: "https://utopian-vantage-money-flow.base44.app/demo",
  },
  {
    number: "04",
    category: "web",
    name: "The Critic",
    label: "Web project",
    problem: "Readers needed a clear, guided way to explore a content-rich publication across devices.",
    built: "A content-rich web application with structured editorial content, responsive layouts, and a guided reader experience.",
    tools: ["React", "CSS", "Responsive design"],
    result: "A working project that presents its content clearly across desktop and mobile screens.",
    images: [
      { src: criticScreenshot, alt: "The Critic project interface" },
      { src: criticScreenshotTwo, alt: "The Critic project content view" },
      { src: criticScreenshotThree, alt: "The Critic project detail view" },
    ],
    link: "https://aurelion-copy-6ee5c53f.base44.app/",
  },
  {
    number: "05",
    category: "automation",
    name: "Pro-VA & workflow automations",
    label: "Virtual assistant platform · Workflow automation",
    problem: "Bookings, email notifications, and CRM records needed to stay in sync without repeated manual updates.",
    built: "Custom automation pipelines connecting calendar bookings to email notifications and CRM records, paired with a responsive service platform.",
    tools: ["Calendar integrations", "Email workflows", "CRM", "Webhooks"],
    result: "Booking and follow-up information flows between tools automatically, reducing repetitive admin and keeping client records current.",
    images: [
      { src: proVaScreenshot, alt: "Pro-VA project interface" },
      { src: proVaScreenshotTwo, alt: "Pro-VA project service view" },
      { src: proVaScreenshotThree, alt: "Pro-VA project contact view" },
    ],
    link: "https://vigorous-va-track-flow.base44.app/demo",
  },
  {
    number: "06",
    category: "web",
    name: "UBMA.org",
    label: "Website and social media management",
    problem: "A UK-based organization needed its website kept accurate and current, and its social media run consistently, without a dedicated in-house person.",
    built: "Ongoing website management and end-to-end social media handling: content updates, planning, scheduling, and publishing, plus remote admin support for the organization's online presence.",
    tools: ["Website CMS", "Canva", "Google Workspace", "Social media scheduling"],
    result: "The website stays accurate and fully functional, and social content is planned and published on a regular schedule to grow engagement.",
    images: [{ src: ubmaProject, alt: "UBMA Islamic Blind School Project website homepage" }],
    link: "https://ubma.org",
  },
];

const projectFilters = [
  { value: "all", label: "All work" },
  { value: "systems", label: "Systems & apps" },
  { value: "automation", label: "Automations" },
  { value: "web", label: "Web platforms" },
];

export default function Projects() {
  const [viewer, setViewer] = useState(null);
  const [selectedStudy, setSelectedStudy] = useState(null);
  const [activeFilter, setActiveFilter] = useState("all");
  const closeButtonRef = useRef(null);
  const lastTriggerRef = useRef(null);
  const detailCloseRef = useRef(null);
  const detailTriggerRef = useRef(null);

  // Depend on open/closed only: the viewer object changes on every Next/Previous,
  // and that would otherwise pull focus back to the close button each time.
  const isViewerOpen = viewer !== null;
  useEffect(() => {
    if (!isViewerOpen) {
      lastTriggerRef.current?.focus();
      return undefined;
    }

    closeButtonRef.current?.focus();
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setViewer(null);
      } else if (event.key === "ArrowRight") {
        setViewer((current) => ({ ...current, index: (current.index + 1) % current.images.length }));
      } else if (event.key === "ArrowLeft") {
        setViewer((current) => ({
          ...current,
          index: (current.index - 1 + current.images.length) % current.images.length,
        }));
      }
    };

    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isViewerOpen]);

  useEffect(() => {
    if (!selectedStudy) {
      detailTriggerRef.current?.focus();
      return undefined;
    }

    detailCloseRef.current?.focus();
    const handleKeyDown = (event) => {
      if (event.key === "Escape") setSelectedStudy(null);
    };

    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedStudy]);

  const openViewer = (images, index, trigger) => {
    lastTriggerRef.current = trigger;
    setViewer({ images, index });
  };

  const openStudy = (study, trigger) => {
    detailTriggerRef.current = trigger;
    setSelectedStudy(study);
  };

  const visibleStudies = caseStudies.filter((study) => activeFilter === "all" || study.category === activeFilter);

  return (
    <section className="section" id="projects" aria-labelledby="projects-title">
      <div className="wrap">
        <div className="sec-head">
          <div className="sec-index">
            <b>02</b>
            Selected work
          </div>
          <div>
            <h2 id="projects-title">
              Real work. Thoughtful systems. <em>Better</em> flow.
            </h2>
            <p className="lede">
              Scroll through case studies across operations, finance, inventory, automation, and web platforms.
            </p>
          </div>
        </div>

        <div className="filters" role="group" aria-label="Filter case studies">
          {projectFilters.map((filter) => (
            <button
              type="button"
              className="chip"
              aria-pressed={activeFilter === filter.value}
              key={filter.value}
              onClick={() => setActiveFilter(filter.value)}
            >
              {filter.label}
            </button>
          ))}
        </div>

        <p className="nda-note">
          <span aria-hidden="true">◈ </span>
          Some enterprise work is covered by NDA. Private client screens and source code are not shared; summaries
          protect confidential details.
        </p>

        <HScroll label="Case studies">
          {visibleStudies.map((study) => (
            <article className="proj-card" data-card key={study.number} role="listitem">
              <button
                type="button"
                className="proj-card-media"
                onClick={(event) => openStudy(study, event.currentTarget)}
                aria-label={`Read case study: ${study.name}`}
              >
                {study.images?.length ? (
                  <img src={study.images[0].src} alt="" loading="lazy" decoding="async" />
                ) : (
                  <span className="no-media-chip">{study.nda ? "NDA · No media" : "No media"}</span>
                )}
              </button>
              <div className="proj-card-body">
                <span className="case-no">Case {study.number}</span>
                <h3>{study.name}</h3>
                <p className="case-label">{study.label}</p>
                <div className="tags">
                  {study.tools.slice(0, 3).map((tool) => <span key={tool}>{tool}</span>)}
                </div>
                <button type="button" className="text-link" onClick={(event) => openStudy(study, event.currentTarget)}>
                  Read case study <span aria-hidden="true">↗</span>
                </button>
              </div>
            </article>
          ))}
        </HScroll>
      </div>

      {selectedStudy && (
        <div
          className="overlay"
          onMouseDown={(event) => event.target === event.currentTarget && setSelectedStudy(null)}
        >
          <section className="dialog" role="dialog" aria-modal="true" aria-labelledby="case-study-dialog-title">
            <div className="dialog-top">
              <span className="case-label" style={{ marginTop: 0 }}>{selectedStudy.label}</span>
              <button
                ref={detailCloseRef}
                type="button"
                className="icon-btn"
                onClick={() => setSelectedStudy(null)}
                aria-label="Close case study"
              >
                <span aria-hidden="true" style={{ fontSize: 22, lineHeight: 1 }}>×</span>
              </button>
            </div>
            <h2 id="case-study-dialog-title">{selectedStudy.name}</h2>
            {selectedStudy.nda && <span className="case-nda">NDA · Client details withheld</span>}

            {selectedStudy.images?.length ? (
              <button
                type="button"
                className="dialog-hero-img"
                onClick={(event) => openViewer(selectedStudy.images, 0, event.currentTarget)}
                aria-label={`Open larger view: ${selectedStudy.images[0].alt}`}
              >
                <img src={selectedStudy.images[0].src} alt={selectedStudy.images[0].alt} loading="lazy" />
              </button>
            ) : (
              <div className="no-media" role="img" aria-label={selectedStudy.mediaLabel} style={{ marginTop: 20 }}>
                <span>{selectedStudy.mediaLabel}</span>
              </div>
            )}

            {selectedStudy.images?.length > 1 && (
              <div className="dialog-thumbs">
                {selectedStudy.images.slice(1).map((image, index) => (
                  <button
                    key={image.src}
                    type="button"
                    className="thumb"
                    onClick={(event) => openViewer(selectedStudy.images, index + 1, event.currentTarget)}
                    aria-label={`Open larger view: ${image.alt}`}
                  >
                    <img src={image.src} alt="" loading="lazy" />
                  </button>
                ))}
              </div>
            )}

            <dl className="case-dl">
              <div><dt>Problem</dt><dd>{selectedStudy.problem}</dd></div>
              <div><dt>Solution</dt><dd>{selectedStudy.built}</dd></div>
              <div><dt>Impact</dt><dd>{selectedStudy.result}</dd></div>
              <div><dt>Tools & platforms</dt><dd className="tags">{selectedStudy.tools.map((tool) => <span key={tool}>{tool}</span>)}</dd></div>
            </dl>
            {selectedStudy.link && (
              <div className="case-actions">
                <a className="btn btn-primary" href={selectedStudy.link} target="_blank" rel="noopener noreferrer">
                  View live project <span aria-hidden="true">↗</span>
                </a>
              </div>
            )}
          </section>
        </div>
      )}

      {viewer && (
        <div
          className="overlay"
          role="presentation"
          onMouseDown={(event) => event.target === event.currentTarget && setViewer(null)}
        >
          <div className="dialog viewer-dialog" role="dialog" aria-modal="true" aria-labelledby="image-viewer-title">
            <div className="viewer-bar">
              <p id="image-viewer-title">Project image {viewer.index + 1} of {viewer.images.length}</p>
              <button
                ref={closeButtonRef}
                type="button"
                className="icon-btn"
                onClick={() => setViewer(null)}
                aria-label="Close image viewer"
              >
                <span aria-hidden="true" style={{ fontSize: 22, lineHeight: 1 }}>×</span>
              </button>
            </div>
            <img src={viewer.images[viewer.index].src} alt={viewer.images[viewer.index].alt} />
            {viewer.images.length > 1 && (
              <div className="viewer-controls">
                <button
                  type="button"
                  className="btn"
                  onClick={() => setViewer((current) => ({ ...current, index: (current.index - 1 + current.images.length) % current.images.length }))}
                >
                  ← Previous
                </button>
                <button
                  type="button"
                  className="btn"
                  onClick={() => setViewer((current) => ({ ...current, index: (current.index + 1) % current.images.length }))}
                >
                  Next →
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
