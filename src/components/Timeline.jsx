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
    note: "Promoted to PM Lead and Co-Lead simultaneously. Responsible workshops coordinator, managed 20+ members, and maintained 100% team accountability.",
  },
  {
    date: "Nov 2025 – Jul 2026",
    title: "Joined Google Developer Groups on Campus UJ",
    org: "Project Management Committee",
    note: "Supported workshop logistics, quality documentation, and event delivery.",
  },
  {
    date: "Jan – May 2026",
    title: "Built TechPath, Sanadk & VidToCode",
    org: "Project Lead · UX Researcher · Research Team",
    note: "Shipped three projects in one semester — a full-stack AI app, a 77-person accessibility study, and an AI code-generation research pipeline.",
  },
  {
    date: "Jun – Aug 2026",
    title: "Interned at the Ministry of Hajj and Umrah",
    org: "Data Analyst · Web Developer",
    note: "Worked with large operational datasets and contributed to internal web tools for the Data Analytics and Business Intelligence Center.",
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
