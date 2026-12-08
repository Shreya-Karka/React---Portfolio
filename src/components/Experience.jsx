import TechIcon from "./TechIcon.jsx";
import Reveal from "./Reveal.jsx";
import { experience } from "../data.js";
import layout from "../styles/section.module.css";
import styles from "./Experience.module.css";

export default function Experience() {
  return (
    <section id="experience" className={`${layout.section} ${layout.panel}`}>
      <h6 className="section-kicker">Experience</h6>
      <h2 className="section-title">Where I've worked</h2>

      <div className={styles.timeline}>
        <div className={styles.line} />

        {experience.map((job, jobIndex) => (
          <Reveal
            key={job.role}
            delay={jobIndex * 60}
            className={styles.row}
            data-accent={job.accent}
          >
            <div className={styles.icon}>
              <TechIcon name={job.icon} size={24} />
            </div>
            <div className={`card ${styles.card}`}>
              <div className={styles.header}>
                <h3 className={styles.role}>{job.role}</h3>
                <span className={styles.period}>{job.period}</span>
              </div>
              <div className={styles.company}>
                {job.company} · {job.location}
              </div>
              <ul className={styles.bullets}>
                {job.bullets.map((b, i) => (
                  <Reveal key={i} as="li" delay={i * 70}>
                    {b}
                  </Reveal>
                ))}
              </ul>
              {job.stack && (
                <div className={styles.stack}>
                  {job.stack.map((s) => (
                    <span key={s} className={styles.tag}>
                      {s}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
