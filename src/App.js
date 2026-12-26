import React, { useEffect, useState } from "react";
import "./styles/portfolio.css";
import { LocaleProvider, useLocale } from "./i18n";
import CareerModal from "./components/CareerModal";
import Navbar from "./components/navbar";
import Hero from "./components/hero";
import About from "./components/about";
import Skills from "./components/skills";
import Contact from "./components/contact";
import Footer from "./components/footer";
import Projects from "./components/projects";
import AreasAtuacao from "./components/AreasAtuação";

function Portfolio() {
  const { t } = useLocale();
  const [careerOpen, setCareerOpen] = useState(false);
  useEffect(() => {
    if (typeof IntersectionObserver === "undefined" || window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return undefined;
    const elements = document.querySelectorAll("main .section h2, .regional-panel, .approach-strip, .career-grid, .skill-card, .work-card");
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add("reveal-now"); observer.unobserve(entry.target); }
    }), { threshold: .14 });
    elements.forEach(element => observer.observe(element));
    return () => observer.disconnect();
  }, []);
  return (
    <>
      <a className="skip-link" href="#main-content">{t.skip}</a>
      <Navbar />
      <main id="main-content" tabIndex="-1">
        <Hero onCareer={() => setCareerOpen(true)} />
        <About />
        <Projects />
        <Skills />
        <AreasAtuacao onCareer={() => setCareerOpen(true)} />
        <Contact />
      </main>
      <Footer />
      <CareerModal open={careerOpen} onClose={() => setCareerOpen(false)} />
    </>
  );
}
export default function App() {
  return <LocaleProvider><Portfolio /></LocaleProvider>;
}
