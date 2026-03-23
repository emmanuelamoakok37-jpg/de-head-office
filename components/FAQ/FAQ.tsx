"use client";

import { useState } from "react";
import styles from "./FAQ.module.css";

const ITEMS = [
  {
    id: "faq-1",
    question: "Do I need to book in advance?",
    answer: "We recommend booking in advance to secure your preferred time slot. However, we welcome walk-ins on Mondays based on availability.",
  },
  {
    id: "faq-2",
    question: "Do you accept walk-ins?",
    answer: "Yes. Walk-ins are welcome every Monday. For other days, we suggest making an appointment to avoid wait times.",
  },
  {
    id: "faq-3",
    question: "What services do you offer?",
    answer: "We offer precision haircuts, professional styling, beard grooming, hair treatments, makeup and beauty services, and more. See our Services section for the full list.",
  },
  {
    id: "faq-4",
    question: "Do you serve both men and women?",
    answer: "Absolutely. DE HEAD OFFICE is a premium unisex salon. We welcome everyone - men, women, and kids - with tailored services for each.",
  },
  {
    id: "faq-5",
    question: "What are your opening hours?",
    answer: "Our hours vary by day. Please contact us or check our booking page for the most up-to-date schedule.",
  },
  {
    id: "faq-6",
    question: "Can I bring my children?",
    answer: "Yes. We offer services for kids as well. Let us know when booking if you will be bringing children.",
  },
];

export default function FAQ() {
  const [openId, setOpenId] = useState<string | null>(null);

  return (
    <section id="faq" className={styles.section}>
      <div className="container">
        <h2 className={styles.heading}>Frequently Asked Questions</h2>
        <p className={styles.subheading}>
          Everything you need to know before your visit.
        </p>
        <div className={styles.accordion}>
          {ITEMS.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div key={item.id} className={styles.item}>
                <button
                  type="button"
                  className={styles.trigger}
                  onClick={() => setOpenId(isOpen ? null : item.id)}
                  aria-expanded={isOpen}
                  aria-controls={item.id}
                  id={`${item.id}-button`}
                >
                  <span>{item.question}</span>
                  <span className={`${styles.icon} ${isOpen ? styles.iconOpen : ""}`}>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M6 9l6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </span>
                </button>
                <div
                  id={item.id}
                  className={styles.panel}
                  role="region"
                  aria-labelledby={`${item.id}-button`}
                  data-open={isOpen}
                >
                  <div className={styles.content}>
                    <p>{item.answer}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
