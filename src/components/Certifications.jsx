import TechIcon from "./TechIcon.jsx";
import Reveal from "./Reveal.jsx";
import { certifications } from "../data.js";
import layout from "../styles/section.module.css";
import styles from "./Certifications.module.css";

export default function Certifications() {
  return (
    <section id="certifications" className={layout.section}>
      <h6 className="section-kicker">Certifications</h6>
      <h2 className={styles.heading}>Credentials</h2>
      <div className={styles.grid}>
        {certifications.map((cert, i) => (
          <Reveal
            key={i}
            delay={i * 60}
            as="a"
            href={cert.credentialUrl}
            target="_blank"
            rel="noreferrer"
            className={`liftcard ${styles.card}`}
            data-accent={cert.accent}
          >
            <div className={styles.icon}>
              <TechIcon name="check" size={18} />
            </div>
            <div className={`display ${styles.title}`}>{cert.title}</div>
            <div className={styles.issuer}>{cert.issuer}</div>
            <div className={styles.description}>{cert.description}</div>
            <div className={styles.link}>View Credential →</div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
