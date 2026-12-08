import { useState, useEffect } from "react";
import styles from "./Nav.module.css";

const links = [
  ["#about", "About"],
  ["#experience", "Experience"],
  ["#tech", "Tech"],
  ["#projects", "Projects"],
  ["#education", "Education"],
  ["#recognitions", "Recognitions"],
  ["#certifications", "Certifications"],
];

export default function Nav() {
  const [open, setOpen] = useState(false);

  // Close the menu on Escape, and when the window grows back to desktop width.
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    const onResize = () => window.innerWidth > 1100 && setOpen(false);
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return (
    <nav className={`${styles.nav}${open ? ` ${styles.menuOpen}` : ""}`}>
      <a
        href="#home"
        onClick={(e) => {
          e.preventDefault();
          window.scrollTo({ top: 0, behavior: "smooth" });
        }}
        aria-label="Back to top"
        className={`display ${styles.logo}`}
      >
        SK
      </a>
      <ul
        id="nav-links"
        className={`${styles.links}${open ? ` ${styles.open}` : ""}`}
      >
        {links.map(([href, label]) => (
          <li key={href}>
            <a
              href={href}
              className={styles.link}
              onClick={() => setOpen(false)}
            >
              {label}
            </a>
          </li>
        ))}
      </ul>
      <a
        href="#contact"
        className={styles.contact}
        onClick={() => setOpen(false)}
      >
        Contact
      </a>
      <button
        type="button"
        className={styles.toggle}
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        aria-controls="nav-links"
        onClick={() => setOpen((v) => !v)}
      >
        <span />
        <span />
        <span />
      </button>
    </nav>
  );
}
