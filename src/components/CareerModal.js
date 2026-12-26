import React, { useEffect, useRef } from "react";
import { FiX, FiBriefcase, FiBookOpen, FiGlobe } from "react-icons/fi";
import { useLocale } from "../i18n";

export default function CareerModal({ open, onClose }) {
  const { t } = useLocale();
  const dialog = useRef(null);
  const closeButton = useRef(null);
  useEffect(() => {
    if (!open) return undefined;
    const element = dialog.current;
    const previous = document.activeElement;
    const overflow = document.body.style.overflow;
    if (typeof element.showModal === "function") element.showModal();
    else element.setAttribute("open", "");
    document.body.style.overflow = "hidden";
    closeButton.current?.focus();
    return () => {
      if (element.open && typeof element.close === "function") element.close();
      else element.removeAttribute("open");
      document.body.style.overflow = overflow;
      previous?.focus?.();
    };
  }, [open]);
  if (!open) return null;
  return <dialog ref={dialog} className="career-modal" aria-labelledby="career-modal-title" onCancel={event=>{event.preventDefault();onClose();}} onKeyDown={event=>{
    if(event.key==="Escape"){event.preventDefault();onClose();}
  }} onClick={event=>{if(event.target===dialog.current) { const rect=dialog.current.getBoundingClientRect(); if(event.clientX<rect.left||event.clientX>rect.right||event.clientY<rect.top||event.clientY>rect.bottom)onClose(); }}}>
        <button type="button" className="modal-close" aria-label={t.careerClose} ref={closeButton} onClick={onClose}><FiX aria-hidden="true"/></button>
    <div className="modal-scroll" tabIndex={0}>
      <div className="modal-head">
        <div><p className="eyebrow"><FiBriefcase aria-hidden="true"/> {t.workLabel}</p><h2 id="career-modal-title">{t.careerModalTitle}</h2><p>{t.careerIntro}</p></div>
      </div>
      <ol className="full-timeline">
        {t.experience.map(([date,role,company,desc], index)=><li key={company}>
          <div className="timeline-index" aria-hidden="true">{String(t.experience.length-index).padStart(2,"0")}</div>
          <div><p className="career-date">{date}</p><h3>{role}</h3><p className="career-company">{company}</p><div className="career-description">{(Array.isArray(desc)?desc:[desc]).map((paragraph,i)=><p key={i}>{paragraph}</p>)}</div></div>
        </li>)}
      </ol>
      <div className="modal-education"><h3><FiBookOpen aria-hidden="true"/> {t.educationTitle}</h3><ul className="education-list">{t.education.map(course=><li key={course}>{course}</li>)}</ul><p className="modal-languages"><FiGlobe aria-hidden="true"/> {t.languageLevels.join(" · ")}</p></div>
      <p className="modal-end">{t.careerEnd}</p>
    </div>
  </dialog>;
}
