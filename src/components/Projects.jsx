import useReveal from "../hooks/useReveal.js";

const projects = [
  {
    num:  "01",
    name: "Country Profile & Operations Dashboard",
    role: "Dashboard Development · August 2026",
    desc: "Developed a responsive Arabic web dashboard to visualize country profiles and Hajj operational indicators, with interactive comparisons using public and synthetic datasets.",
    tags: ["HTML", "CSS", "JavaScript", "JSON"],
    hl:   "Dashboard",
    links: [{ label: "Live dashboard", href: "https://yazeed-bafaqih.github.io/country-profile-operations-dashboard/" }],
    image: `${import.meta.env.BASE_URL}projects/country-profile.png`,
    visual: "image",
  },
  {
    num:  "02",
    name: "TechPath — AI-Powered Learning Platform",
    role: "Team Lead · Frontend Developer · Apr–May 2026",
    desc: "Led a three-member development team and built the frontend of an eight-page platform with interfaces for skill assessments, personalized learning roadmaps, and progress tracking.",
    tags: ["HTML", "CSS", "JavaScript", "Node.js", "Express.js"],
    hl:   "Claude API",
    links: [{ label: "Repository", href: "https://github.com/Yazeed-Bafaqih/TechPath" }],
    image: `${import.meta.env.BASE_URL}projects/techpath.png`,
    visual: "image",
  },
  {
    num:  "03",
    name: "VidToCode — AI Code Generation Research",
    role: "Research Contributor · Jan–May 2026",
    desc: "Collaborated in a four-member research team to curate and preprocess 36 programming tutorials across Python, Java, C++, and JavaScript. Contributed to reference code annotation and dataset preparation and am acknowledged in the published paper.",
    tags: ["Python", "Java", "C++", "JavaScript"],
    hl:   "Research",
    links: [
      { label: "Repository", href: "https://github.com/ahmedbahaj/VidToCode" },
      { label: "Research paper", href: "https://ieeexplore.ieee.org/document/11722574" },
    ],
    visual: "vidtocode",
  },
  {
    num:  "04",
    name: "Sanadk — Accessibility-Focused Mobile App Design",
    role: "UX Research · Product Design · Feb–May 2026",
    desc: "Conducted user research involving 77 participants and analyzed survey responses to support the design of an accessibility-focused mobile app prototype.",
    tags: ["Figma", "User Research", "Data Analysis", "Prototyping"],
    hl:   null,
    links: [{ label: "Figma prototype", href: "https://www.figma.com/design/QuJW0BvsIibaJiMQsTrjBI/HCI-Sanadk-Project?node-id=0-1&t=inCfBrpIviVcQKJQ-1" }],
    image: `${import.meta.env.BASE_URL}projects/sanadk-showcase-black.png`,
    visual: "image",
  },
];

export default function Projects() {
  const [refLabel, styleLabel] = useReveal(0);

  return (
    <section id="projects" className="section-pad">
      <p ref={refLabel} className="section-label" style={styleLabel}>Projects</p>

      <div className="list-panel">
        {projects.map((p, i) => (
          <ProjectItem key={p.num} project={p} delay={i * 0.08} />
        ))}
      </div>
    </section>
  );
}

function ProjectItem({ project, delay }) {
  const [r, s] = useReveal(delay);

  return (
    <article
      ref={r}
      className="project-row"
      style={s}
    >
      <ProjectVisual project={project} />
      <div>
        <span className="project-row__num">{project.num}</span>
        <h3 className="heading-md project-row__title">{project.name}</h3>
        <p className="project-row__role">{project.role}</p>
        <p className="project-row__desc">{project.desc}</p>
        <div className="project-row__tags">
          {project.tags.map((t) => (
            <span key={t} className="tag-pill">{t}</span>
          ))}
          {project.hl && (
            <span className="tag-pill tag-pill--accent">{project.hl}</span>
          )}
        </div>
        <div className="project-row__links">
          {project.links.map((link) => (
            <a key={link.label} href={link.href} target="_blank" rel="noopener noreferrer">
              {link.label} ↗
            </a>
          ))}
        </div>
      </div>
    </article>
  );
}

function ProjectVisual({ project }) {
  if (project.visual === "image") {
    return (
      <div className={`project-visual project-visual--image${project.imageFit === "contain" ? " project-visual--contain" : ""}`}>
        <img src={project.image} alt={`${project.name} interface`} loading="lazy" />
      </div>
    );
  }

  if (project.visual === "vidtocode") {
    return (
      <div className="project-visual project-visual--pipeline" aria-hidden="true">
        <span>tutorial narration</span><b>→</b><span>LLM pipeline</span><b>→</b><span>executable code</span>
        <div className="pipeline-code">01&nbsp; transcript<br />02&nbsp; structure<br />03&nbsp; evaluate</div>
      </div>
    );
  }

  return null;
}
