import React from "react";
import { FiArrowUpRight, FiBriefcase } from "react-icons/fi";
import { useLocale } from "../i18n";

export default function AreasAtuacao({ onCareer }) {
  const { t } = useLocale();
  return (
    <section className="section work-section" id="project">
      <div className="layout">
        <p className="eyebrow">{t.workLabel}</p>
        <h2>{t.workTitle}</h2><p className="section-lead">{t.workLead}</p>
        <div className="career-grid">
          <div className="career-column career-summary"><h3>{t.experienceTitle}</h3>
            <p className="career-span"><FiBriefcase aria-hidden="true"/> {t.careerSpan}</p>
            <ol className="career-list">{t.experience.map(([date, role, company], i) => <li key={i}><p className="career-date">{date}</p><h4>{role}</h4><p className="career-company">{company}</p></li>)}</ol>
            <button type="button" className="action career-action" onClick={onCareer}>{t.careerDetails}<FiArrowUpRight aria-hidden="true"/></button>
          </div>
          <div className="career-column"><h3>{t.educationTitle}</h3><ul className="education-list">{t.education.map(course => <li key={course}>{course}</li>)}</ul><ul className="skill-items">{t.languageLevels.map(item => <li key={item}>{item}</li>)}</ul></div>
        </div>
        <div className="work-grid">
          {t.workAreas.map(([category, title, description], i) => <article key={i} className="work-card"><span className="work-category">{category}</span><h3>{title}</h3><p>{description}</p></article>)}
        </div>
      </div>
    </section>
  );
}
