"use client";

import { useRef, useEffect } from "react";
import styles from "./Pricing.module.css";

function scrollToCta() {
  document.getElementById("cta")?.scrollIntoView({ behavior: "smooth" });
}

const PLANS = [
  {
    name: "Basic Cut",
    price: "35",
    description: "Precision haircut with wash and styling",
    features: ["Consultation", "Shampoo & condition", "Cut & style"],
    featured: false,
  },
  {
    name: "Premium Styling",
    price: "65",
    description: "Full styling experience with treatments",
    features: ["Everything in Basic", "Hair treatment", "Premium products", "Blow dry"],
    featured: true,
  },
  {
    name: "Full Grooming Package",
    price: "95",
    description: "The complete head-to-toe experience",
    features: ["Everything in Premium", "Beard grooming", "Facial treatment", "Relaxation add-on"],
    featured: false,
  },
];

export default function Pricing() {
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
    <section id="pricing" className={styles.section} ref={ref}>
      <div className="container">
        <h2 className={styles.heading}>Services & Pricing</h2>
        <p className={styles.subheading}>
          Transparent pricing. No surprises.
        </p>
        <div className={styles.grid}>
          {PLANS.map((plan) => (
            <article
              key={plan.name}
              className={`${styles.card} ${plan.featured ? styles.featured : ""}`}
            >
              <h3 className={styles.name}>{plan.name}</h3>
              <div className={styles.price}>
                <span className={styles.currency}>$</span>
                {plan.price}
              </div>
              <p className={styles.description}>{plan.description}</p>
              <ul className={styles.features}>
                {plan.features.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
              <button
                type="button"
                className={styles.button}
                onClick={scrollToCta}
              >
                Book Now
              </button>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
