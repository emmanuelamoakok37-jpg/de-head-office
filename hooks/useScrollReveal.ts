"use client";

import { useEffect, useRef, RefObject } from "react";

type AnimationType = "fadeUp" | "fadeIn" | "scaleUp" | "fadeLeft" | "fadeRight";

interface UseScrollRevealOptions {
  threshold?: number;
  rootMargin?: string;
  triggerOnce?: boolean;
  animation?: AnimationType;
  delay?: number;
}

export function useScrollReveal<T extends HTMLElement = HTMLDivElement>(
  options: UseScrollRevealOptions = {}
): RefObject<T | null> {
  const {
    threshold = 0.1,
    rootMargin = "0px 0px -80px 0px",
    triggerOnce = true,
    animation = "fadeUp",
    delay = 0,
  } = options;

  const ref = useRef<T>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) {
      element.setAttribute("data-visible", "true");
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;

          const el = entry.target as HTMLElement;
          const timer = setTimeout(() => {
            el.setAttribute("data-visible", "true");
            el.setAttribute("data-animation", animation);
          }, delay);

          if (triggerOnce) {
            observer.unobserve(el);
          } else {
            el.addEventListener("transitionend", () => {
              if (!entry.isIntersecting) {
                el.removeAttribute("data-visible");
              }
            });
          }

          return () => clearTimeout(timer);
        });
      },
      { threshold, rootMargin }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [threshold, rootMargin, triggerOnce, animation, delay]);

  return ref as RefObject<T | null>;
}

export function useScrollRevealChildren(
  parentRef: RefObject<HTMLElement | null>,
  options: UseScrollRevealOptions & { staggerDelay?: number } = {}
) {
  const { staggerDelay = 100, ...rest } = options;

  useEffect(() => {
    const parent = parentRef.current;
    if (!parent) return;

    const children = parent.querySelectorAll("[data-reveal]");
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReducedMotion) {
      children.forEach((child) => child.setAttribute("data-visible", "true"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;

          const parentEl = entry.target;
          const revealChildren = parentEl.querySelectorAll("[data-reveal]");

          revealChildren.forEach((child, index) => {
            const el = child as HTMLElement;
            const timer = setTimeout(() => {
              el.setAttribute("data-visible", "true");
            }, index * staggerDelay);
            return () => clearTimeout(timer);
          });

          observer.unobserve(parentEl);
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -80px 0px" }
    );

    observer.observe(parent);
    return () => observer.disconnect();
  }, [parentRef, staggerDelay]);
}
