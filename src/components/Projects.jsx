import useReveal from "../hooks/useReveal.js";

const projects = [
  {
    num:  "01",
    name: "TechPath",
    role: "Team Lead · Frontend Developer",
    desc: "AI-powered learning platform that assesses a learner's level and generates personalized technology roadmaps. I led the team and developed the frontend experience across the platform.",
    tags: ["HTML", "CSS", "JavaScript", "Node.js"],
    hl:   "Claude AI",
    links: [{ label: "Repository", href: "https://github.com/Yazeed-Bafaqih/TechPath" }],
    image: `${import.meta.env.BASE_URL}projects/techpath.png`,
    visual: "image",
  },
  {
    num:  "02",
    name: "Country Profile & Operations Dashboard",
    role: "Data Analysis · Dashboard Development",
    desc: "Prototype dashboard developed during my internship to bring country profiles and Hajj operational indicators into one interface, with clear comparisons across countries and seasons using demonstration data.",
    tags: ["HTML", "CSS", "JavaScript", "JSON"],
    hl:   "Dashboard",
    links: [{ label: "Live dashboard", href: "https://yazeed-bafaqih.github.io/country-profile-operations-dashboard/" }],
    image: `${import.meta.env.BASE_URL}projects/country-profile.png`,
    visual: "image",
  },
  {
    num:  "03",
    name: "Sanadk",
    role: "UX Research · Product Design",
    desc: "Accessibility research and design project informed by a 77-participant study. The team translated the findings into a high-fidelity, voice-first support experience for visually impaired and wheelchair users.",
    tags: ["Figma", "User Research", "Prototyping"],
    hl:   null,
    links: [{ label: "Figma prototype", href: "https://www.figma.com/design/QuJW0BvsIibaJiMQsTrjBI/HCI-Sanadk-Project?node-id=0-1&t=inCfBrpIviVcQKJQ-1" }],
    image: `${import.meta.env.BASE_URL}projects/sanadk-home.png`,
    imageFit: "contain",
    visual: "image",
  },
  {
    num:  "04",
    name: "VidToCode",
    role: "Reference Code Annotation Contributor",
    desc: "Research project exploring whether spoken programming tutorials can be converted into executable code without relying on video frames or OCR. I contributed to reference code annotation and am acknowledged in the published paper.",
    tags: ["Python", "LLMs", "CodeBLEU", "Evaluation"],
    hl:   "Research",
    links: [
      { label: "Repository", href: "https://github.com/ahmedbahaj/VidToCode" },
      { label: "Research paper", href: "https://ieeexplore.ieee.org/document/11722574" },
    ],
    visual: "vidtocode",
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
