"use client";

import { useRef, useEffect } from "react";
import styles from "./HowItWorks.module.css";

const STEPS = [
  {
    number: "01",
    title: "Book Appointment or Walk In",
    description: "Schedule online for your preferred slot, or drop by on Mondays for walk-in availability. We make it easy.",
  },
  {
    number: "02",
    title: "Visit the Salon",
    description: "Arrive at our premium space. Enjoy complimentary refreshments while you wait. Relax from the moment you step in.",
  },
  {
    number: "03",
    title: "Get Styled",
    description: "Our experts deliver precision cuts and styling tailored to you. Leave looking sharp and feeling confident.",
  },
];

export default function HowItWorks() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const items = el.querySelectorAll(`.${styles.step}`);
            items.forEach((item, i) => {
              const delay = prefersReducedMotion ? 0 : i * 150;
              setTimeout(() => item.setAttribute("data-visible", "true"), delay);
            });
          }
        });
      },
      { threshold: 0.2 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="how-it-works" className={styles.section} ref={ref}>
      <div className="container">
        <h2 className={styles.heading}>How It Works</h2>
        <p className={styles.subheading}>
          Three simple steps to your best look.
        </p>
        <div className={styles.steps}>
          {STEPS.map((step) => (
            <article key={step.number} className={styles.step}>
              <span className={styles.number}>{step.number}</span>
              <h3 className={styles.title}>{step.title}</h3>
              <p className={styles.description}>{step.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
