import React from "react";
import { FiArrowDownRight, FiArrowUpRight, FiGlobe, FiCode, FiCpu, FiLayers, FiArrowRight } from "react-icons/fi";
import { useLocale } from "../i18n";
import BrandMark from "./BrandMark";
import portrait from "../assets/michaela.png";

export default function Hero({ onCareer }) {
  const { t } = useLocale();
  const icons = [FiCode, FiCpu, FiLayers];
  return (
    <section id="top" className="hero">
      <div className="hero-atmosphere" aria-hidden="true"><span/><span/><span/></div>
      <div className="hero-inner layout">
        <div className="hero-content">
          <p className="eyebrow">{t.heroKicker}</p>
          <h1>{t.heroTitle}<br /><span>{t.heroAccent}</span></h1>
          <p className="hero-lead">{t.heroLead}</p>
          <div className="hero-actions">
            <a href="#projects" className="action primary">{t.heroProjects}<FiArrowDownRight aria-hidden="true" /></a>
            <a href="#contact" className="action secondary">{t.heroContact}<FiArrowUpRight aria-hidden="true" /></a>
            <button type="button" className="hero-career-link" onClick={onCareer}>{t.careerOpen}<FiArrowRight aria-hidden="true"/></button>
          </div>
          <div className="hero-note"><span className="availability-dot" aria-hidden="true"/><FiGlobe aria-hidden="true" /><span>{t.heroNote}</span><span className="dot" aria-hidden="true">·</span><span>{t.heroLanguages}</span></div>
        </div>
        <aside className="hero-stack" aria-label={t.heroKicker}>
          <figure className="hero-portrait"><img src={portrait} alt={t.aboutPhoto} /><figcaption>{t.portraitCaption}</figcaption></figure>
          <div className="hero-stack-head"><BrandMark className="stack-symbol"/><span>Michaela Galbiati<br /><small>Full Stack · AI · IT</small></span></div>
          {t.heroAreas.map((value, i) => {
            const Icon = icons[i]; return <div className="stack-row" key={i}><Icon aria-hidden="true" /><span>{value}</span><span aria-hidden="true" className="stack-number">0{i+1}</span></div>;
          })}
        </aside>
      </div>
    </section>
  );
}
