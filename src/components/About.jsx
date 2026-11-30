import useReveal from "../hooks/useReveal.js";

const skillGroups = [
  {
    label: "Programming",
    skills: ["Python", "JavaScript", "Java", "C++", "SQL"],
  },
  {
    label: "Web Development",
    skills: ["HTML5", "CSS3", "React", "Node.js", "Express.js", "REST APIs", "JSON", "Responsive Web Design"],
  },
  {
    label: "Data Analysis",
    skills: ["Excel", "Power BI", "Power Query", "Jupyter Notebook", "Pandas", "Data Cleaning", "Data Integration", "Data Visualization"],
  },
  {
    label: "Tools",
    skills: ["Git", "GitHub", "Figma"],
  },
];

const exploring = [
  "Machine Learning", "Deep Learning", "Computer Vision", "AI Deployment",
];

export default function About() {
  const [rLeft, sLeft] = useReveal(0);
  const [rRight, sRight] = useReveal(0.08);

  return (
    <section id="about" className="section-pad">
      <SectionLabel>About</SectionLabel>

      <div className="grid-about grid-two">
        <div ref={rLeft} style={sLeft}>
          <p className="heading-pull" style={{ marginBottom: 16 }}>
            I enjoy turning ideas into useful, well-structured software.
          </p>

          {[
            "During my internship at the Ministry of Hajj and Umrah, I analyzed datasets covering 1.5M+ pilgrims, cross-referenced 120K+ insurance records, and developed an interactive Arabic dashboard for country profiles and operational indicators.",
            "I led the three-member TechPath development team and contributed to VidToCode, a four-member AI code generation research project built around 36 programming tutorials across four languages.",
            "Separately from my established experience, I am currently developing my knowledge in machine learning, deep learning, computer vision, AI deployment, and AI-enabled system architecture.",
          ].map((p, i) => (
            <p key={i} className="body-text">{p}</p>
          ))}
        </div>

        <div ref={rRight} style={sRight}>
          <p className="skill-explorer-label">Technical skills</p>
          {skillGroups.map((group) => (
            <div key={group.label} className="skill-simple-group">
              <p className="skill-simple-group__label">{group.label}</p>
              <div className="skills-simple">
                {group.skills.map((skill) => <span key={skill}>{skill}</span>)}
              </div>
            </div>
          ))}

          <p className="skill-explorer-label exploring-label">Currently exploring</p>
          <div className="skills-simple skills-simple--exploring">
            {exploring.map((skill) => <span key={skill}>{skill}</span>)}
          </div>
        </div>
      </div>
    </section>
  );
}

function SectionLabel({ children }) {
  const [ref, style] = useReveal(0);
  return <p ref={ref} className="section-label" style={style}>{children}</p>;
}
