import { useState } from "react";

const skillGroups = [
  { category: "engineering", title: "Languages & frameworks", skills: ["TypeScript", "React", "Next.js", "Node.js", "Express", "Python", "PHP", "MERN stack"] },
  { category: "engineering", title: "Databases & cloud", skills: ["MongoDB", "MySQL", "Supabase", "PostgreSQL", "REST APIs"] },
  { category: "automation", title: "Integrations & automations", skills: ["Square API", "Zapier", "Make", "n8n", "Webhooks", "AI agents"] },
  { category: "platforms", title: "Platforms & CMS", skills: ["Wix Studio", "Squarespace", "Kajabi", "WordPress"] },
];

const filters = [
  { value: "all", label: "All capabilities" },
  { value: "engineering", label: "Engineering" },
  { value: "automation", label: "Automation" },
  { value: "platforms", label: "Platforms & CMS" },
];

export default function Skills() {
  const [activeFilter, setActiveFilter] = useState("all");
  const visibleGroups = skillGroups.filter((group) => activeFilter === "all" || group.category === activeFilter);

  return (
    <section className="section" id="skills" aria-labelledby="skills-title">
      <div className="wrap">
        <div className="sec-head">
          <div className="sec-index">
            <b>04</b>
            Tools
          </div>
          <div>
            <h2 id="skills-title">
              The right tools for the <em>real</em> problem.
            </h2>
            <p className="lede">
              A flexible stack spanning product development, integrations, and the platforms businesses already use.
            </p>
          </div>
        </div>

        <div className="filters" role="group" aria-label="Filter capabilities">
          {filters.map((filter) => (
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

        <div className="skill-grid">
          {visibleGroups.map((group) => (
            <section className="skill-col" key={group.title} aria-labelledby={`skill-${group.title.replace(/\W+/g, "-")}`}>
              <h3 id={`skill-${group.title.replace(/\W+/g, "-")}`}>{group.title}</h3>
              <ul>
                {group.skills.map((skill) => <li key={skill}>{skill}</li>)}
              </ul>
            </section>
          ))}
        </div>
      </div>
    </section>
  );
}
