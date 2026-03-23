"use client";

import { useState, useEffect, useCallback } from "react";
import styles from "./Testimonials.module.css";

const TESTIMONIALS = [
  {
    quote: "Best haircut I have had in years. The attention to detail is unmatched. I will definitely be back.",
    name: "Marcus Johnson",
    role: "Entrepreneur",
  },
  {
    quote: "I bring my whole family here. The stylists are skilled, the atmosphere is relaxing, and the results speak for themselves.",
    name: "Sarah Chen",
    role: "Marketing Director",
  },
  {
    quote: "From beard trims to full grooming, DE HEAD OFFICE has become my go-to. Professional, consistent, and worth every penny.",
    name: "David Okonkwo",
    role: "Software Engineer",
  },
  {
    quote: "The makeup and beauty services are incredible. I felt like a million dollars for my wedding. Highly recommend.",
    name: "Emily Rodriguez",
    role: "Event Planner",
  },
];

export default function Testimonials() {
  const [active, setActive] = useState(0);

  const goNext = useCallback(() => {
    setActive((prev) => (prev + 1) % TESTIMONIALS.length);
  }, []);

  const goPrev = useCallback(() => {
    setActive((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  }, []);

  useEffect(() => {
    const timer = setInterval(goNext, 5000);
    return () => clearInterval(timer);
  }, [goNext]);

  return (
    <section id="testimonials" className={styles.section}>
      <div className="container">
        <h2 className={styles.heading}>What Our Clients Say</h2>
        <p className={styles.subheading}>
          Join hundreds of satisfied clients who trust us with their look.
        </p>

        <div className={styles.slider}>
          {TESTIMONIALS.map((t, i) => (
            <blockquote
              key={i}
              className={`${styles.slide} ${i === active ? styles.active : ""}`}
            >
              <p className={styles.quote}>{t.quote}</p>
              <footer className={styles.footer}>
                <cite className={styles.name}>{t.name}</cite>
                <span className={styles.role}>{t.role}</span>
              </footer>
            </blockquote>
          ))}
        </div>

        <div className={styles.nav}>
          <button
            type="button"
            onClick={goPrev}
            aria-label="Previous testimonial"
            className={styles.navButton}
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M15 18l-6-6 6-6" />
            </svg>
          </button>
          <div className={styles.dots}>
            {TESTIMONIALS.map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setActive(i)}
                aria-label={`Go to testimonial ${i + 1}`}
                className={`${styles.dot} ${i === active ? styles.dotActive : ""}`}
              />
            ))}
          </div>
          <button
            type="button"
            onClick={goNext}
            aria-label="Next testimonial"
            className={styles.navButton}
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M9 18l6-6-6-6" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}
