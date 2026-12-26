import React, { useState } from "react";
import { FiArrowUpRight, FiCheckCircle, FiGlobe } from "react-icons/fi";
import { useLocale } from "../i18n";
export default function About() {
  const [active, setActive] = useState(0);
  const { t } = useLocale();
  return (
    <section id="about" className="section about-section">
      <div className="layout">
        <div className="about-grid">
          <div>
            <p className="eyebrow">{t.aboutLabel}</p>
            <h2>{t.aboutTitle}</h2>
            <p className="section-lead">{t.aboutSummary}</p>
            <p className="about-extension">{t.aboutExtension}</p>
          </div>
          <aside className="regional-panel">
            <div className="region-symbol" aria-hidden="true"><FiGlobe /></div>
            <p className="eyebrow">{t.regionKicker}</p>
            <h3>{t.regionTitle}</h3>
            <p>{t.regionLead}</p>
            <ul>{t.regionCountries.map(country=><li key={country}><FiCheckCircle aria-hidden="true"/>{country}</li>)}</ul>
            <a href="#contact">{t.regionAction}<FiArrowUpRight aria-hidden="true"/></a>
          </aside>
        </div>
        <div className="about-options" role="group" aria-label={t.aboutAreasLabel}>
          {t.aboutAreas.map(([title], i) => <button key={i} aria-pressed={active === i} onClick={() => setActive(i)}>{title}</button>)}
        </div>
        <div className="about-detail" aria-live="polite">
          <span className="detail-index" aria-hidden="true">0{active+1}</span>
          <div key={active} className="detail-copy"><h3>{t.aboutAreas[active][0]}</h3><p>{t.aboutAreas[active][1]}</p></div>
        </div>
        <div className="approach-strip">
          {t.approach.map(([title, desc], i)=><article key={title}><span className="approach-number">0{i+1}</span><h3>{title}</h3><p>{desc}</p></article>)}
        </div>
      </div>
    </section>
  );
}
