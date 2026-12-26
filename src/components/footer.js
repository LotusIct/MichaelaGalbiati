import React from "react";
import { FiMail, FiPhone, FiLinkedin, FiGithub, FiInstagram, FiArrowUp } from "react-icons/fi";
import BrandMark from "./BrandMark";
import { useLocale } from "../i18n";

export default function Footer() {
  const { t } = useLocale();
  return (
    <footer className="site-footer">
      <div className="layout footer-inner">
        <div><span className="footer-brand"><BrandMark className="footer-logo"/>Michaela Galbiati</span><p>{t.footerLine}</p><small>© {new Date().getFullYear()} Michaela Galbiati. {t.rights}</small></div>
        <div className="footer-links">
          <a href="tel:+55021978128888"><FiPhone aria-hidden="true" />+55 (21) 97812-8888</a>
          <a href="mailto:michaela.galbiati@gmail.com"><FiMail aria-hidden="true" />{t.email}</a>
          <a href="https://www.linkedin.com/in/michaela-galbiati" target="_blank" rel="noopener noreferrer"><FiLinkedin aria-hidden="true" />{t.linkedin}</a>
          <a href="https://github.com/Michaela-Galbiati" target="_blank" rel="noopener noreferrer"><FiGithub aria-hidden="true" />{t.github}</a>
          <a href="https://www.instagram.com/michaelagalbiati/" target="_blank" rel="noopener noreferrer"><FiInstagram aria-hidden="true" />{t.instagram}</a>
          <a href="#top"><FiArrowUp aria-hidden="true" />{t.backTop}</a>
        </div>
      </div>
    </footer>
  );
}
