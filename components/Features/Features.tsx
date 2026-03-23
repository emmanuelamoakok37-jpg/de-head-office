"use client";

import { useRef, useEffect } from "react";
import styles from "./Features.module.css";

const FEATURES = [
  {
    title: "Precision Haircuts",
    description: "Expert cuts tailored to your face shape and lifestyle. From classic to contemporary.",
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M12 2v20M4 8h16M4 16h16" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    title: "Professional Styling",
    description: "Whether it is a special occasion or everyday polish, we have you covered.",
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <circle cx="12" cy="12" r="3" />
        <path d="M12 2v4M12 18v4M2 12h4M18 12h4" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    title: "Beard Grooming",
    description: "Sharpen your look with precision beard trims, shaping, and conditioning treatments.",
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M4 12h16M4 16h12M8 8h8" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    title: "Hair Treatments",
    description: "Nourishing treatments that restore shine, strength, and vitality to your hair.",
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M12 3v18M8 8l4-4 4 4M8 16l4 4 4-4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    title: "Makeup & Beauty",
    description: "Professional makeup application and beauty services for any occasion.",
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <circle cx="12" cy="10" r="4" />
        <path d="M4 20c0-4 4-6 8-6s8 2 8 6" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    title: "Relaxing Environment",
    description: "A refined space designed for comfort. Unwind while we take care of you.",
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M4 12h16M4 8h16M4 16h12" strokeLinecap="round" />
      </svg>
    ),
  },
];

export default function Features() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const cards = el.querySelectorAll(`.${styles.card}`);
            cards.forEach((card, i) => {
              const delay = prefersReducedMotion ? 0 : i * 100;
              setTimeout(() => card.setAttribute("data-visible", "true"), delay);
            });
          }
        });
      },
      { threshold: 0.1 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="features" className={styles.section} ref={ref}>
      <div className="container">
        <h2 className={styles.heading}>Services We Offer</h2>
        <p className={styles.subheading}>
          From precision cuts to full grooming experiences, we deliver excellence at every step.
        </p>
        <div className={styles.grid}>
          {FEATURES.map((feature) => (
            <article key={feature.title} className={styles.card}>
              <div className={styles.icon}>{feature.icon}</div>
              <h3 className={styles.title}>{feature.title}</h3>
              <p className={styles.description}>{feature.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
