import useReveal from "../hooks/useReveal.js";
import Btn from "./Btn.jsx";

const EMAIL = "yazeed.bafaqih@gmail.com";

export default function Contact() {
  const [rLeft, sLeft] = useReveal(0);

  return (
    <section id="contact" className="section-pad section-pad--last">
      <div>
        <div ref={rLeft} style={sLeft}>
          <p className="section-label">Contact</p>
          <h2 className="heading-lg" style={{ marginBottom: 12 }}>
              Open to opportunities. Ready to contribute.
          </h2>

          <p style={{ fontSize: 15, color: "var(--ink2)", lineHeight: 1.7, marginBottom: 28, maxWidth: 360 }}>
            I'm open to software engineering internships and graduate
            opportunities where I can contribute, learn, and build useful
            products with a strong team.
          </p>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            <Btn href={`mailto:${EMAIL}`} dark>Send an email</Btn>
            <Btn href="https://linkedin.com/in/yazeed-bafaqih-b1a449349">LinkedIn</Btn>
            <Btn href="https://github.com/Yazeed-Bafaqih">GitHub</Btn>
          </div>
        </div>
      </div>
    </section>
  );
}
