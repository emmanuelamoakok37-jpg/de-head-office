import type { Metadata } from "next";
import Hero from "@/components/Hero/Hero";
import TrustedBy from "@/components/TrustedBy/TrustedBy";
import Features from "@/components/Features/Features";
import HowItWorks from "@/components/HowItWorks/HowItWorks";
import MeetTheTeam from "@/components/MeetTheTeam/MeetTheTeam";
import Showcase from "@/components/Showcase/Showcase";
import Testimonials from "@/components/Testimonials/Testimonials";
import Stats from "@/components/Stats/Stats";
import Pricing from "@/components/Pricing/Pricing";
import FAQ from "@/components/FAQ/FAQ";
import CTA from "@/components/CTA/CTA";
import Footer from "@/components/Footer/Footer";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "DE HEAD OFFICE | Premium Grooming & Beauty for Everyone",
  description:
    "Where style meets precision. Premium unisex salon offering haircuts, styling, grooming, beauty treatments, and personal care. Book your appointment or walk in.",
};

export default function Home() {
  return (
    <div className={styles.page}>
      <Hero />
      <TrustedBy />
      <Features />
      <HowItWorks />
      <MeetTheTeam />
      <Showcase />
      <Testimonials />
      <Stats />
      <Pricing />
      <FAQ />
      <CTA />
      <Footer />
    </div>
  );
}
