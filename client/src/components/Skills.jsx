const skillGroups = [
  { title: "Languages & frameworks", skills: ["TypeScript", "React", "Next.js", "Node.js", "Express", "Python", "PHP", "MERN"] },
  { title: "Databases & cloud", skills: ["MongoDB", "MySQL", "PostgreSQL", "Supabase", "REST APIs"] },
  { title: "Integrations & automation", skills: ["Square API", "Zapier", "Make", "n8n", "Webhooks", "AI agents"] },
  { title: "Platforms & CMS", skills: ["Wix Studio", "Squarespace", "Kajabi", "WordPress"] },
];

export default function Skills() {
  return (
    <section className="section section-alt" id="skills" aria-labelledby="skills-title">
      <div className="wrap">
        <div className="sec-head">
          <p className="eyebrow">04 · Tools</p>
          <h2 id="skills-title">
            The right tools for <em>the real problem.</em>
          </h2>
          <p className="lede">
            A flexible stack spanning product development, integrations, and the platforms businesses already use.
          </p>
        </div>

        <div className="tool-grid">
          {skillGroups.map((group) => (
            <div className="tool-col" key={group.title}>
              <h3>{group.title}</h3>
              <p>{group.skills.join("  ·  ")}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
