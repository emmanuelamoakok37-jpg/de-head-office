"use client";

import Image from "next/image";
import styles from "./Hero.module.css";

function scrollToSection(e: React.MouseEvent<HTMLAnchorElement>, href: string) {
  e.preventDefault();
  document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
}

export default function Hero() {
  return (
    <section id="hero" className={styles.hero}>
      <div className={styles.bgImage}>
        <Image
          src="/images/interior.png"
          alt="DE HEAD OFFICE premium barbershop interior with gold-accented barber chairs and modern lounge"
          fill
          priority
          sizes="100vw"
          className={styles.heroImage}
        />
        <div className={styles.overlay} />
      </div>

      <div className={styles.content}>
        <div className={styles.textPanel}>
          <div className={styles.textBlock}>
            <h1 className={styles.headline}>Look Sharp. Feel Confident.</h1>
            <p className={styles.subheadline}>
              Premium grooming and beauty services tailored for both men and women.
            </p>
            <div className={styles.ctaGroup}>
            <a
              href="#cta"
              className={styles.primaryCta}
              onClick={(e) => scrollToSection(e, "#cta")}
            >
              Book Your Appointment
            </a>
            <a
              href="#features"
              className={styles.secondaryCta}
              onClick={(e) => scrollToSection(e, "#features")}
            >
              View Services
            </a>
          </div>
          </div>
        </div>

        <div className={styles.visualBlock}>
          <div className={styles.imageWrapper}>
            <Image
              src="/images/stations.png"
              alt="Premium barber stations with gold-framed mirrors and professional grooming equipment"
              fill
              className={styles.visualImage}
              sizes="(max-width: 768px) 100vw, 500px"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
