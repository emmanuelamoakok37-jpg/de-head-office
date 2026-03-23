"use client";

import { useState, useEffect } from "react";

const SECTION_IDS = [
  "hero",
  "trusted-by",
  "features",
  "how-it-works",
  "meet-the-team",
  "showcase",
  "testimonials",
  "stats",
  "pricing",
  "faq",
  "cta",
];

export function useActiveSection() {
  const [activeSection, setActiveSection] = useState("hero");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      {
        threshold: 0.3,
        rootMargin: "-20% 0px -60% 0px",
      }
    );

    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return activeSection;
}
