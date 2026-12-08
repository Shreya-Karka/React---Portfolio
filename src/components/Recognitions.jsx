import TechIcon from "./TechIcon.jsx";
import Reveal from "./Reveal.jsx";
import { recognitions } from "../data.js";
import layout from "../styles/section.module.css";
import styles from "./Recognitions.module.css";

export default function Recognitions() {
  return (
    <section id="recognitions" className={layout.section}>
      <h6 className="section-kicker">Recognitions</h6>
      <h2 className="section-title">From my managers</h2>
      <div className={styles.grid}>
        {recognitions.map((r, i) => (
          <Reveal
            key={r.title}
            delay={i * 80}
            className={`liftcard ${styles.card}`}
            data-accent={r.accent}
          >
            <div className={styles.icon}>
              <TechIcon name={r.icon} size={20} />
            </div>
            <div className={`display ${styles.title}`}>{r.title}</div>
            <p className={styles.description}>{r.description}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
