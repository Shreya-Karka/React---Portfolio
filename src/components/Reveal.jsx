import { useEffect, useRef, useState } from "react";
import styles from "./Reveal.module.css";

// Fades + slides content up into place the first time it scrolls into view.
// Pure CSS transition driven by an IntersectionObserver — no animation library.
// Once the entrance has finished the animation styles switch off ("done"), so
// hover effects on the same element (cards lifting, chips nudging) work normally.
export default function Reveal({
  children,
  delay = 0,
  as: Tag = "div",
  className = "",
  style,
  ...rest
}) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(node);
        }
      },
      { threshold: 0.1, rootMargin: "0px 0px -120px 0px" },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const classes = [
    styles.reveal,
    visible && styles.visible,
    done && styles.done,
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <Tag
      ref={ref}
      className={classes}
      // transitionend also bubbles up from children, so only react to our own transform.
      onTransitionEnd={(e) => {
        if (e.target === e.currentTarget && e.propertyName === "transform")
          setDone(true);
      }}
      style={{ "--reveal-delay": `${delay}ms`, ...style }}
      {...rest}
    >
      {children}
    </Tag>
  );
}
