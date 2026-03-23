"use client";

import styles from "./CTA.module.css";

const WHATSAPP_URL = "https://wa.me/1234567890?text=Hi%2C%20I%27d%20like%20to%20book%20an%20appointment%20at%20DE%20HEAD%20OFFICE.";

export default function CTA() {
  return (
    <section id="cta" className={styles.section}>
      <div className="container">
        <div className={styles.wrapper}>
          <h2 className={styles.heading}>Ready for a Fresh Look?</h2>
          <p className={styles.subheading}>
            Book your appointment today or walk in on Mondays. Your best look is one visit away.
          </p>
          <div className={styles.buttons}>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.primaryCta}
            >
              Book Now
            </a>
            <a
              href="https://wa.me/1234567890?text=Hi%2C%20I%27d%20like%20to%20describe%20my%20preferred%20style%20and%20book%20at%20DE%20HEAD%20OFFICE."
              target="_blank"
              rel="noopener noreferrer"
              className={styles.secondaryCta}
            >
              Describe Your Style
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
