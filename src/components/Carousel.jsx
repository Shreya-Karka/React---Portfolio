import { useEffect, useState } from "react";
import styles from "./Carousel.module.css";

// Lightweight auto-advancing carousel with fade transitions and dot nav.
// No external library — plain interval + CSS opacity crossfade.
export default function Carousel({ photos, height = 340, interval = 3500 }) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((i) => (i + 1) % photos.length);
    }, interval);
    return () => clearInterval(timer);
  }, [photos.length, interval]);

  return (
    <div className={styles.wrap}>
      {/* height is a prop, so it stays dynamic */}
      <div className={styles.frame} style={{ height }}>
        {photos.map((p, i) => (
          <img
            key={p.src}
            src={p.src}
            alt="Shreya Karka with colleagues"
            className={`${styles.photo}${i === index ? ` ${styles.photoActive}` : ""}`}
            style={{ objectPosition: p.pos || "50% 25%" }}
          />
        ))}
      </div>
      <div className={styles.dots}>
        {photos.map((p, i) => (
          <button
            key={p.src}
            onClick={() => setIndex(i)}
            aria-label={`Show photo ${i + 1}`}
            className={`${styles.dot}${i === index ? ` ${styles.dotActive}` : ""}`}
          />
        ))}
      </div>
    </div>
  );
}
