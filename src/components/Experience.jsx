import { useState } from "react";
import useReveal from "../hooks/useReveal.js";

const experiences = [
  {
    date: "Aug 2026 – Present",
    org:  "Google Developer Groups on Campus UJ",
    role: "Data Analyst",
    body: "Cleaned and prepared workshop financial data using Excel and Power Query. Developed an interactive Power BI dashboard for expenses, sponsorship contributions, and key financial indicators.",
  },
  {
    date: "Aug 2026 – Present",
    org:  "Google Developer Groups on Campus UJ",
    role: "Public Relations Member",
    body: "Supported event reception and attendance management, helped prepare and reset event venues, and took responsibility for event preparation and on-site organization.",
  },
  {
    date: "Jun – Aug 2026",
    org:  "Ministry of Hajj and Umrah",
    role: "Data Analysis & Web Development Intern · Analytics and Business Intelligence Center",
    body: "Analyzed datasets covering 1.5M+ pilgrims using Python, Jupyter Notebook, and Excel; processed and cross-referenced 120K+ insurance records; and performed cleaning, validation, and analysis across healthcare, financial, and operational data. Developed an interactive Arabic dashboard for country profiles and Hajj operational indicators using HTML, CSS, JavaScript, and JSON.",
  },
  {
    date: "Nov 2025 – Jul 2026",
    org:  "Google Developer Groups on Campus UJ",
    role: "Project Management Member · Previous Role",
    body: "Coordinated logistics and QA documentation for 2 workshops. Ensured smooth on-site execution and accurate post-event reporting.",
  },
  {
    date: "Sep 2025 – Jun 2026",
    org:  "Electronic Games & VR Club",
    role: "Project Management Lead",
    body: "Led a 16-member committee, achieved over 90% task completion, and organized three technical workshops, including VR and Figma activities.",
  },
  {
    date: "Sep 2025 – Jun 2026",
    org:  "Drone Club",
    role: "Project Management Co-Lead",
    body: "Coordinated 20+ members in workshop planning and event operations. Supported two workshops and multi-day student activities.",
  },
];

export default function Experience() {
  const [refLabel, styleLabel] = useReveal(0);

  return (
    <section id="experience" className="section-pad">
      <p ref={refLabel} className="section-label" style={styleLabel}>Experience</p>

      <div className="list-panel">
        {experiences.map((e, i) => (
          <ExpItem key={`${e.org}-${e.role}`} exp={e} delay={i * 0.08} />
        ))}
      </div>
    </section>
  );
}

function ExpItem({ exp, delay }) {
  const [r, s] = useReveal(delay);
  const [hov, setHov] = useState(false);

  return (
    <div
      ref={r}
      className="grid-exp"
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        display: "grid", gridTemplateColumns: "120px 1fr",
        gap: "0 24px", padding: "24px 12px 24px 0",
        marginLeft: hov ? 4 : 0,
        borderRadius: hov ? 8 : 0,
        background: hov ? "var(--surface)" : "transparent",
        boxShadow: hov ? "var(--shadow-sm)" : "none",
        transition: "margin .25s ease, background .25s ease, box-shadow .25s ease, border-radius .25s ease",
        ...s,
      }}
    >
      <span style={{
        fontFamily: "var(--mono)", fontSize: 10,
        color: hov ? "var(--accent)" : "var(--ink3)",
        letterSpacing: "0.04em",
        paddingTop: 3,
        transition: "color .2s",
      }}>{exp.date}</span>

      <div style={{ paddingLeft: hov ? 4 : 0, transition: "padding .25s ease" }}>
        <p className="heading-md" style={{ marginBottom: 2, fontSize: 17 }}>
          {exp.org}
        </p>

        <span style={{
          fontFamily: "var(--mono)", fontSize: 10,
          color: "var(--accent)", letterSpacing: "0.03em",
          display: "inline-block", marginBottom: 8,
        }}>{exp.role}</span>

        <p style={{
          fontSize: 13, color: "var(--ink2)", lineHeight: 1.65,
        }}>{exp.body}</p>
      </div>
    </div>
  );
}
