import useReveal from "../hooks/useReveal.js";

const skills = [
  "HTML", "CSS", "JavaScript", "React", "Python", "Java", "C++", "SQL",
  "Excel", "Power BI", "Power Query", "Jupyter Notebook", "Git", "GitHub", "Figma",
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
            "As team lead and frontend developer for TechPath, I helped build an AI-powered learning platform that creates personalized technology roadmaps using Claude AI.",
            "I also contributed to VidToCode, a team research project that studies how programming tutorial narration can be transformed into executable source code across four languages.",
            "Alongside software and web development, I am developing my knowledge in machine learning, deep learning, computer vision, AI deployment, and the architecture of AI-enabled systems.",
          ].map((p, i) => (
            <p key={i} className="body-text">{p}</p>
          ))}
        </div>

        <div ref={rRight} style={sRight}>
          <p className="skill-explorer-label">Skills</p>
          <div className="skills-simple">
            {skills.map((skill) => <span key={skill}>{skill}</span>)}
          </div>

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
