import Reveal from "./Reveal.jsx";
import TechIcon from "./TechIcon.jsx";
import Carousel from "./Carousel.jsx";
import { about } from "../data.js";
import layout from "../styles/section.module.css";
import styles from "./About.module.css";

const groupPhotos = [
  { src: "/images/collage4.jpg", pos: "50% 10%" },
  { src: "/images/collage1.jpg", pos: "50% 25%" },
  { src: "/images/about.jpg", pos: "50% 30%" },
  { src: "/images/collage3.jpg", pos: "50% 22%" },
  { src: "/images/collage2.jpg", pos: "50% 35%" },
];

export default function About() {
  return (
    <section id="about" className={`${layout.section} ${styles.about}`}>
      <Reveal>
        <Carousel photos={groupPhotos} />
      </Reveal>
      <div className={styles.text}>
        <Reveal>
          <h6 className="section-kicker">About</h6>
        </Reveal>
        <Reveal delay={80}>
          <h2 className={styles.heading}>A little about me</h2>
        </Reveal>
        <div className={styles.body}>
          {about.paragraphs.map((p, i) => (
            <Reveal key={i} delay={160 + i * 100}>
              <p>{p}</p>
            </Reveal>
          ))}
        </div>
        <Reveal delay={160 + about.paragraphs.length * 100}>
          <a
            href={about.resumeUrl}
            download
            className={`btn-primary ${styles.resume}`}
          >
            <TechIcon name="download" size={15} />
            Download Resume
          </a>
        </Reveal>
      </div>
    </section>
  );
}
