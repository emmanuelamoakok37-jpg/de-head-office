"use client";

import Image from "next/image";
import { useRef, useEffect } from "react";
import styles from "./MeetTheTeam.module.css";

export default function MeetTheTeam() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            el.setAttribute("data-visible", "true");
          }
        });
      },
      { threshold: 0.2 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="meet-the-team" className={styles.section} ref={ref}>
      <div className="container">
        <div className={styles.content}>
          <div className={styles.textBlock}>
            <h2 className={styles.heading}>Meet the Team</h2>
            <p className={styles.subheading}>
              Skilled professionals who take pride in their craft. We bring passion, precision, and a commitment to excellence to every client.
            </p>
            <p className={styles.body}>
              From precision cuts to full grooming experiences, our team is trained to deliver the results you deserve. Authentic craftsmanship. Real expertise.
            </p>
          </div>
          <div className={styles.imageBlock}>
            <div className={styles.imageWrapper}>
              <Image
                src="/images/team.png"
                alt="The DE HEAD OFFICE team - skilled barbers and stylists in their studio"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
