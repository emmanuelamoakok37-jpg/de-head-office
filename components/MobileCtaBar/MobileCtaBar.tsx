"use client";

import styles from "./MobileCtaBar.module.css";

function scrollToCta() {
  document.getElementById("cta")?.scrollIntoView({ behavior: "smooth" });
}

export default function MobileCtaBar() {
  return (
    <div className={styles.bar}>
      <button type="button" className={styles.button} onClick={scrollToCta}>
        Book Now
      </button>
    </div>
  );
}
