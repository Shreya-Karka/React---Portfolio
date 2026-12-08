import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      Made with ♥ by Shreya Karka — © {new Date().getFullYear()}
    </footer>
  );
}
