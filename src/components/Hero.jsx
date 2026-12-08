import TechIcon from "./TechIcon.jsx";
import Typewriter from "./Typewriter.jsx";
import { profile } from "../data.js";
import styles from "./Hero.module.css";

export default function Hero() {
  return (
    <section id="home" className={styles.hero}>
      <div>
        <div className={styles.badge}>Open to full-time opportunities</div>
        <h1 className={styles.name}>{profile.name}</h1>
        <div className={styles.role}>
          <Typewriter words={profile.roles} />
        </div>
        <p className={styles.tagline}>{profile.tagline}</p>
        <div className={styles.actions}>
          <a href={`mailto:${profile.email}`} className="btn-primary">
            Get in Touch
          </a>
          <a href="#projects" className="btn-ghost">
            View Projects
          </a>
        </div>
        <div className={styles.socials}>
          <a
            href={profile.links.github}
            className="social"
            title="GitHub"
            aria-label="GitHub"
          >
            <TechIcon name="github" size={18} />
          </a>
          <a
            href={profile.links.linkedin}
            className="social"
            title="LinkedIn"
            aria-label="LinkedIn"
          >
            <TechIcon name="linkedin" size={18} />
          </a>
          <a
            href={profile.links.leetcode}
            className="social"
            title="LeetCode"
            aria-label="LeetCode"
          >
            <TechIcon name="leetcode" size={18} />
          </a>
        </div>
        <div className={styles.stats}>
          {profile.stats.map((s) => (
            <div key={s.label}>
              <div className={`display ${styles.statValue} ${styles[s.color]}`}>
                {s.value}
              </div>
              <div className={styles.statLabel}>{s.label}</div>
            </div>
          ))}
        </div>
      </div>
      <div className={styles.photoWrap}>
        <div className={styles.halo} />
        <img
          className={styles.photo}
          src="/images/hero.jpg"
          alt="Shreya Karka"
        />
      </div>
    </section>
  );
}
