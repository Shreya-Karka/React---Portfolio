import TechIcon from "./TechIcon.jsx";
import Reveal from "./Reveal.jsx";
import CodingIllustration from "./CodingIllustration.jsx";
import { techGroups } from "../data.js";
import layout from "../styles/section.module.css";
import styles from "./Tech.module.css";

export default function Tech() {
  return (
    <section id="tech" className={layout.section}>
      <h6 className="section-kicker">Tech</h6>
      <h2 className="section-title">Tools I reach for</h2>
      <div className={styles.layout}>
        <div className={styles.groups}>
          {techGroups.map((group, groupIndex) => (
            <Reveal
              key={group.title}
              delay={groupIndex * 40}
              data-accent={group.accent}
            >
              <h5 className={styles.groupTitle}>{group.title}</h5>
              <div className={styles.chips}>
                {group.skills.map((skill, skillIndex) => (
                  <Reveal
                    key={skill.name}
                    as="span"
                    delay={skillIndex * 45}
                    className={`chip ${styles.chip}`}
                  >
                    <TechIcon name={skill.icon} size={15} />
                    {skill.name}
                  </Reveal>
                ))}
              </div>
            </Reveal>
          ))}
        </div>
        <div className={styles.aside}>
          <CodingIllustration className={styles.illustration} />
        </div>
      </div>
    </section>
  );
}
