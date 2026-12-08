import { useEffect, useState } from "react";
import styles from "./Loader.module.css";

export default function Loader({ onDone }) {
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    const exitTimer = setTimeout(() => setExiting(true), 900);
    const doneTimer = setTimeout(() => onDone(), 1300);
    return () => {
      clearTimeout(exitTimer);
      clearTimeout(doneTimer);
    };
  }, [onDone]);

  return (
    <div className={`${styles.overlay}${exiting ? ` ${styles.exiting}` : ""}`}>
      <div className={`display ${styles.logo}`}>SK</div>
      <div className={styles.track}>
        <div className={styles.bar} />
      </div>
    </div>
  );
}
