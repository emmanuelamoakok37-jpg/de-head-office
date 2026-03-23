"use client";

import Image from "next/image";
import { useRef, useEffect } from "react";
import styles from "./Showcase.module.css";

const GALLERY = [
  {
    src: "/images/interior.png",
    alt: "DE HEAD OFFICE premium interior with gold-accented barber chairs and modern lounge seating",
  },
  {
    src: "/images/stations.png",
    alt: "Professional barber stations with gold-framed mirrors and UV sterilizers",
  },
  {
    src: "/images/team.png",
    alt: "The DE HEAD OFFICE team in their studio",
  },
];

export default function Showcase() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const items = el.querySelectorAll(`.${styles.item}`);
            items.forEach((item, i) => {
              const delay = prefersReducedMotion ? 0 : i * 100;
              setTimeout(() => item.setAttribute("data-visible", "true"), delay);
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
    <section id="showcase" className={styles.section} ref={ref}>
      <div className="container">
        <h2 className={styles.heading}>The Experience</h2>
        <p className={styles.subheading}>
          A refined space designed for comfort. Premium equipment. Impeccable service.
        </p>
        <div className={styles.gallery}>
          {GALLERY.map((img, i) => (
            <div key={i} className={`${styles.item} ${i === 0 ? styles.wide : ""}`}>
              <div className={styles.imageWrapper}>
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
