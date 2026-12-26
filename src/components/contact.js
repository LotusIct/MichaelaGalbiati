import React, { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import { FiArrowUpRight, FiMail } from "react-icons/fi";
import { useLocale } from "../i18n";

export default function Contact() {
  const form = useRef(null);
  const [status, setStatus] = useState("idle");
  const { t } = useLocale();
  function sendEmail(event) {
    event.preventDefault();
    if (status === "loading") return;
    const node = form.current;
    setStatus("loading");
    // Keep the original public EmailJS client configuration and recipients.
    emailjs.sendForm("service_s9xo2jm", "template_c8urh4o", node, "yKXpqiv8R-PeNFAkz")
      .then(() => { node.reset(); setStatus("success"); })
      .catch(() => setStatus("error"));
  }
  return (
    <section id="contact" className="section contact-section">
      <div className="layout contact-grid">
        <div>
          <p className="eyebrow">{t.contactLabel}</p>
          <h2>{t.contactTitle}</h2><p className="section-lead">{t.contactLead}</p>
          <h3 className="contact-direct">{t.contactDirect}</h3>
          <a className="contact-link" href="mailto:michaela.galbiati@gmail.com"><FiMail aria-hidden="true" />michaela.galbiati@gmail.com</a>
          <a className="contact-link" href="https://www.linkedin.com/in/michaela-galbiati" target="_blank" rel="noopener noreferrer">{t.linkedin}<FiArrowUpRight aria-hidden="true" /></a>
        </div>
        <form ref={form} onSubmit={sendEmail} className="message-form" aria-label={t.formTitle}>
          <h3>{t.formTitle}</h3>
          <p className="form-note">{t.formNote}</p>
          <label htmlFor="name">{t.name}</label>
          <input id="name" name="user_name" type="text" autoComplete="name" placeholder={t.namePlaceholder} required maxLength="200" />
          <label htmlFor="email">{t.email}</label>
          <input id="email" name="user_email" type="email" autoComplete="email" placeholder={t.emailPlaceholder} required maxLength="254" />
          <label htmlFor="message">{t.message}</label>
          <textarea id="message" name="message" required rows="5" placeholder={t.messagePlaceholder} maxLength="4000" />
          <button className="action primary" type="submit" disabled={status === "loading"}>{status === "loading" ? t.sending : t.send}<FiArrowUpRight aria-hidden="true" /></button>
          <p role="status" aria-live="polite" className={`form-status ${status}`}>{status === "success" ? t.success : status === "error" ? t.error : ""}</p>
        </form>
      </div>
    </section>
  );
}
