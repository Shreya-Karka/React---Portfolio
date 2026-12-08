import TechIcon from "./TechIcon.jsx";
import Reveal from "./Reveal.jsx";
import { projects, profile } from "../data.js";
import layout from "../styles/section.module.css";
import styles from "./Projects.module.css";

export default function Projects() {
  return (
    <section id="projects" className={layout.section}>
      <h6 className="section-kicker">Projects</h6>
      <h2 className="section-title">Things I've built</h2>

      <div className={styles.grid}>
        {projects.map((p, i) => (
          <Reveal
            key={i}
            delay={i * 70}
            className={`liftcard ${styles.card}`}
            data-accent={p.accent}
          >
            <div className={styles.icon}>
              <TechIcon name={p.icon} size={20} />
            </div>
            <div className={`display ${styles.title}`}>{p.title}</div>
            <p className={styles.description}>{p.description}</p>
            <div className={styles.stack}>
              {p.stack.map((s) => (
                <span key={s} className={styles.tag}>
                  {s}
                </span>
              ))}
            </div>
            <div className={styles.links}>
              <a href={p.codeUrl} target="_blank" rel="noreferrer">
                Code →
              </a>
              {p.demoUrl && (
                <a href={p.demoUrl} target="_blank" rel="noreferrer">
                  Live Demo →
                </a>
              )}
            </div>
          </Reveal>
        ))}
      </div>

      <Reveal delay={projects.length * 70} className={styles.more}>
        <a
          href={profile.links.github}
          target="_blank"
          rel="noreferrer"
          className={`btn-ghost ${styles.moreLink}`}
        >
          <TechIcon name="github" size={15} />
          View More on GitHub
        </a>
      </Reveal>
    </section>
  );
}
