import React from "react";
import { useLocale } from "../i18n";

const skills = [
  ["HTML5", "CSS3", "JavaScript", "TypeScript", "React", "Angular", "Vue.js", "Bootstrap"],
  ["Python", ".NET", "C#", "Java", "PHP"],
  ["MySQL", "PostgreSQL", "Oracle"],
  ["TensorFlow", "PyTorch", "Scikit-learn", "Keras", "Hugging Face"],
  ["Pandas", "NumPy", "Matplotlib", "Seaborn", "OpenCV", "NLTK", "spaCy"],
  ["Docker", "Kubernetes", "MLflow"],
  ["R"],
];
export default function Skills() {
  const { t } = useLocale();
  return (
    <section id="learn" className="section skills-section">
      <div className="layout">
        <p className="eyebrow">{t.skillsLabel}</p>
        <h2>{t.skillsTitle}</h2><p className="section-lead">{t.skillsLead}</p>
        <div className="skills-grid">
          {skills.map((group, i) => <article className="skill-card" key={i}><span className="card-index">0{i+1}</span><h3>{t.skillGroups[i]}</h3><ul className="skill-items">{group.map(name => <li key={name}>{name}</li>)}</ul></article>)}
        </div>
      </div>
    </section>
  );
}
