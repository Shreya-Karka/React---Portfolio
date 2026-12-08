import TechIcon from "./TechIcon.jsx";
import Reveal from "./Reveal.jsx";
import { education } from "../data.js";
import layout from "../styles/section.module.css";
import styles from "./Education.module.css";

export default function Education() {
  return (
    <section id="education" className={`${layout.section} ${layout.panel}`}>
      <h6 className="section-kicker">Education</h6>
      <h2 className={styles.heading}>Academic background</h2>
      <div className={styles.list}>
        {education.map((e, i) => (
          <Reveal
            key={e.degree}
            delay={i * 80}
            className={styles.row}
            data-accent={e.accent}
          >
            <div className={styles.icon}>
              <TechIcon name="gradcap" size={26} />
            </div>
            <div className={`card ${styles.card}`}>
              <h3 className={styles.degree}>{e.degree}</h3>
              <div className={styles.meta}>
                <div className={styles.school}>{e.school}</div>
                <span className={styles.period}>{e.period}</span>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
