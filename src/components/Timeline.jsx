import useReveal from "../hooks/useReveal.js";

const milestones = [
  {
    date: "2023",
    title: "Started BSc Software Engineering",
    org: "University of Jeddah",
    note: "Began my degree focused on building real software and solving real problems.",
  },
  {
    date: "Feb 2025",
    title: "Joined Electronic Games & VR Club + Drone Club",
    org: "PM Member · PR Member",
    note: "First steps into project management and team coordination across two active clubs.",
  },
 {
    date: "Sep 2025 – Jun 2026",
    title: "Stepped up to Lead across Two Clubs",
    org: "Electronic Games & VR Club · Drone Club",
    note: "Led a 16-member committee with over 90% task completion and three technical workshops, while co-leading planning and event operations for 20+ Drone Club members and two workshops.",
  },
  {
    date: "Nov 2025 – Jul 2026",
    title: "Joined Google Developer Groups on Campus UJ",
    org: "Project Management Committee",
    note: "Supported workshop logistics, quality documentation, and event delivery.",
  },
  {
    date: "Jan – May 2026",
    title: "Built TechPath, VidToCode & Sanadk",
    org: "Development Team Lead · Research Contributor · UX Research",
    note: "Led a three-member team on an eight-page learning platform, contributed to a four-member research team working with 36 tutorials, and conducted accessibility research with 77 participants.",
  },
  {
    date: "Jun – Aug 2026",
    title: "Interned at the Ministry of Hajj and Umrah",
    org: "Data Analysis & Web Development Intern",
    note: "Analyzed data covering 1.5M+ pilgrims, cross-referenced 120K+ insurance records, and developed an interactive Arabic dashboard.",
  },
  {
    date: "Aug 2026 – Present",
    title: "Moved into Data and Public Relations",
    org: "Google Developer Groups on Campus UJ",
    note: "Built a financial Power BI dashboard and supported event reception, attendance, preparation, and organization.",
  },
  {
    date: "June 2027",
    title: "Graduating",
    org: "University of Jeddah",
    note: "Completing my BSc Software Engineering — ready for what's next.",
  },
];

export default function Timeline() {
  const [refLabel, styleLabel] = useReveal(0, true);

  return (
    <section id="journey" className="section-pad">
      <p ref={refLabel} className="section-label" style={styleLabel}>Journey</p>
      <div className="timeline">
        {milestones.map((m, i) => (
          <TimelineItem key={m.title} item={m} delay={i * 0.08} />
        ))}
      </div>
    </section>
  );
}

function TimelineItem({ item, delay }) {
  const [r, s] = useReveal(delay, true);
  return (
    <div ref={r} className="tl-item" style={s}>
      <div className="tl-dot" />
      <p className="tl-date">{item.date}</p>
      <p className="tl-title">{item.title}</p>
      <p className="tl-org">{item.org}</p>
      <p className="tl-note">{item.note}</p>
    </div>
  );
}
