"use client";

import { useState, useEffect } from "react";
import { useActiveSection } from "@/hooks/useActiveSection";
import { useScrollPosition } from "@/hooks/useScrollPosition";
import styles from "./Navbar.module.css";

const NAV_LINKS = [
  { href: "#hero", label: "Home" },
  { href: "#features", label: "Services" },
  { href: "#how-it-works", label: "How It Works" },
  { href: "#meet-the-team", label: "Our Team" },
  { href: "#testimonials", label: "Testimonials" },
  { href: "#faq", label: "FAQ" },
  { href: "#cta", label: "Contact" },
];

function scrollToSection(e: React.MouseEvent<HTMLAnchorElement>, href: string) {
  e.preventDefault();
  const target = document.querySelector(href);
  target?.scrollIntoView({ behavior: "smooth" });
}

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const activeSection = useActiveSection();
  const scrollY = useScrollPosition();
  const isScrolled = scrollY > 50;

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
  }, [menuOpen]);

  return (
    <header
      className={`${styles.navbar} ${isScrolled ? styles.scrolled : ""} ${menuOpen ? styles.menuOpen : ""}`}
    >
      <div className={styles.bar}>
        <a
          href="#hero"
          className={styles.logoWrap}
          onClick={(e) => scrollToSection(e, "#hero")}
        >
          <span className={styles.logo}>DE HEAD OFFICE</span>
        </a>

        <div className={styles.container}>
        <nav className={styles.nav}>
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`${styles.navLink} ${activeSection === link.href.slice(1) ? styles.active : ""}`}
              onClick={(e) => {
                scrollToSection(e, link.href);
                setMenuOpen(false);
              }}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <a
          href="#cta"
          className={styles.cta}
          onClick={(e) => {
            scrollToSection(e, "#cta");
            setMenuOpen(false);
          }}
        >
          Book Now
        </a>

        <button
          type="button"
          className={styles.hamburger}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-expanded={menuOpen}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
        >
          <span className={styles.hamburgerLine} />
          <span className={styles.hamburgerLine} />
          <span className={styles.hamburgerLine} />
        </button>
        </div>
      </div>

      <div className={styles.mobileMenu}>
        <nav className={styles.mobileNav}>
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`${styles.mobileNavLink} ${activeSection === link.href.slice(1) ? styles.active : ""}`}
              onClick={(e) => {
                scrollToSection(e, link.href);
                setMenuOpen(false);
              }}
            >
              {link.label}
            </a>
          ))}
          <a
            href="#cta"
            className={styles.mobileCta}
            onClick={(e) => {
              scrollToSection(e, "#cta");
              setMenuOpen(false);
            }}
          >
            Book Now
          </a>
        </nav>
      </div>
    </header>
  );
}
