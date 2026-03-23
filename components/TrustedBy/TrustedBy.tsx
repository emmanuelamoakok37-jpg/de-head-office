"use client";

import { useRef, useEffect } from "react";
import styles from "./TrustedBy.module.css";

export default function TrustedBy() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.setAttribute("data-visible", "true");
          }
        });
      },
      { threshold: 0.2 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="trusted-by" className={styles.section} ref={ref}>
      <div className="container">
        <p className={styles.label}>Trusted by hundreds of happy clients</p>
        <div className={styles.logos}>
          <div className={styles.marquee}>
            <div className={styles.logoItem}>
              <span className={styles.star}>5-star rated</span>
            </div>
            <div className={styles.logoItem}>
              <span className={styles.badge}>Premium Service</span>
            </div>
            <div className={styles.logoItem}>
              <span className={styles.badge}>Award Winning</span>
            </div>
            <div className={styles.logoItem}>
              <span className={styles.star}>5-star rated</span>
            </div>
            <div className={styles.logoItem}>
              <span className={styles.badge}>Premium Service</span>
            </div>
            <div className={styles.logoItem}>
              <span className={styles.badge}>Award Winning</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
