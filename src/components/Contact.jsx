import { useState } from "react";
import TechIcon from "./TechIcon.jsx";
import Reveal from "./Reveal.jsx";
import useVisitorCount from "../hooks/useVisitorCount.js";
import { profile } from "../data.js";
import layout from "../styles/section.module.css";
import styles from "./Contact.module.css";

function todayISO() {
  const d = new Date();
  return d.toISOString().slice(0, 10);
}

function parts(iso) {
  const d = new Date(iso + "T00:00:00");
  return {
    weekday: d.toLocaleDateString(undefined, { weekday: "long" }),
    month: d.toLocaleDateString(undefined, { month: "long" }),
    day: d.getDate(),
    year: d.getFullYear(),
  };
}

function googleMeetUrl(iso) {
  const start = iso.replace(/-/g, "") + "T100000Z";
  const end = iso.replace(/-/g, "") + "T103000Z";
  const text = encodeURIComponent(`Meeting with ${profile.name}`);
  const details = encodeURIComponent(
    "Portfolio meeting request — looking forward to connecting!",
  );
  // `add=` invites the organizer (Shreya) as a guest on the event, and also
  // nudges Google Calendar's "auto-attach conferencing when a guest is
  // added" behavior on personal accounts (not guaranteed on every account
  // type — if Meet isn't attached automatically, the "Add Google Meet
  // video conferencing" button in the event editor adds it in one click).
  return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${text}&dates=${start}/${end}&details=${details}&add=${encodeURIComponent(profile.email)}`;
}

function teamsMeetingUrl(iso) {
  const startdt = `${iso}T10:00:00`;
  const enddt = `${iso}T10:30:00`;
  const subject = encodeURIComponent(`Meeting with ${profile.name}`);
  const body = encodeURIComponent(
    "Portfolio meeting request — looking forward to connecting!",
  );
  // `to=` pre-fills Shreya as a required attendee. Microsoft doesn't expose
  // a link parameter that can flip the "Teams meeting" toggle on (that
  // requires a signed-in Graph API call), so that one small step is still
  // manual — see the caption under the buttons in the UI.
  return `https://outlook.office.com/calendar/0/deeplink/compose?subject=${subject}&startdt=${startdt}&enddt=${enddt}&allday=false&body=${body}&to=${encodeURIComponent(profile.email)}`;
}

export default function Contact() {
  const [date, setDate] = useState(todayISO());
  const p = parts(date);
  // Real, persistent count from a free public hit-counter API — starts at 0
  // for a fresh namespace/key and increments once per visitor session.
  // See src/hooks/useVisitorCount.js for details.
  const visitorCount = useVisitorCount();

  return (
    <section id="contact" className={layout.sectionTall}>
      <h6 className="section-kicker">Contact</h6>

      <div className={styles.grid}>
        {/* LEFT: intro + contact info + links */}
        <Reveal className={styles.intro}>
          <h2 className={styles.heading}>Let's talk</h2>
          <p className={styles.lead}>
            I'm actively looking for full-time software engineering roles. If
            there's a fit, or you just want to chat about a project, reach out —
            I'd love to hear from you.
          </p>

          <div className={styles.details}>
            <a
              href={`mailto:${profile.email}`}
              className={styles.detail}
              data-accent="terracotta"
            >
              <span className={styles.dot}>
                <TechIcon name="email" size={16} />
              </span>
              <span className={styles.breakable}>{profile.email}</span>
            </a>
            <a
              href={`tel:${profile.phone.replace(/[^+\d]/g, "")}`}
              className={styles.detail}
              data-accent="olive"
            >
              <span className={styles.dot}>
                <TechIcon name="phone" size={16} />
              </span>
              {profile.phone}
            </a>
          </div>

          <div>
            <div className={styles.onlineLabel}>Find me online</div>
            <div className={styles.socials}>
              <a href={profile.links.github} className="social" title="GitHub">
                <TechIcon name="github" size={20} />
              </a>
              <a
                href={profile.links.linkedin}
                className="social"
                title="LinkedIn"
              >
                <TechIcon name="linkedin" size={20} />
              </a>
              <a
                href={profile.links.leetcode}
                className="social"
                title="LeetCode"
              >
                <TechIcon name="leetcode" size={20} />
              </a>
            </div>
          </div>
        </Reveal>

        {/* RIGHT: calendar + scheduling + visitor count */}
        <Reveal delay={120}>
          <div className={styles.calendar}>
            <div className={styles.weekday}>{p.weekday}</div>
            <div className={`display ${styles.day}`}>{p.day}</div>
            <div className={styles.monthYear}>
              {p.month} {p.year}
            </div>

            <input
              type="date"
              value={date}
              min={todayISO()}
              onChange={(e) => setDate(e.target.value)}
              className={styles.dateInput}
            />

            <div className={styles.hint}>
              Pick a date and schedule a 30-minute intro call
            </div>
            <div className={styles.meetButtons}>
              <a
                href={googleMeetUrl(date)}
                target="_blank"
                rel="noreferrer"
                className="btn-primary"
              >
                Google Meet
              </a>
              <a
                href={teamsMeetingUrl(date)}
                target="_blank"
                rel="noreferrer"
                className="btn-teams"
              >
                MS Teams
              </a>
            </div>
            <div className={styles.caption}>
              Opens a pre-filled invite on your calendar — just flip on the
              video-call toggle before sending, since neither provider allows
              that step to be done automatically from a link.
            </div>
          </div>

          <div className={styles.visitors}>
            <div className={styles.visitorsLabel}>
              Portfolio visitors so far
            </div>
            <div className={`display ${styles.visitorsCount}`}>
              {visitorCount === null ? "—" : visitorCount.toLocaleString()}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
