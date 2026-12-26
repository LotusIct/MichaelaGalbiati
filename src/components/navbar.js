import React, { useEffect, useRef, useState } from "react";
import { FiArrowUpRight, FiMenu, FiX } from "react-icons/fi";
import BrandMark from "./BrandMark";
import { useLocale } from "../i18n";

const anchors = ["about", "projects", "learn", "project", "contact"];
export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { language, setLanguage, t } = useLocale();
  const drawer = useRef(null);
  const toggle = useRef(null);
  const close = useRef(null);
  useEffect(() => {
    if (!open) return undefined;
    const el = drawer.current;
    const trigger = toggle.current;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    if (typeof el.showModal === "function") el.showModal();
    else el.setAttribute("open", "");
    close.current?.focus();
    const media = window.matchMedia?.("(max-width:1020px)");
    const onResize = e => { if (!e.matches) setOpen(false); };
    media?.addEventListener?.("change", onResize);
    return () => {
      if (typeof el.close === "function" && el.open) el.close();
      else el.removeAttribute("open");
      document.body.style.overflow = previousOverflow;
      media?.removeEventListener?.("change", onResize);
      if (!media || media.matches) trigger?.focus({ preventScroll: true });
    };
  }, [open]);
  return (
    <header className="site-header">
      <div className="header-inner">
        <a className="brand" href="#top" aria-label={t.brand}>
          <BrandMark className="brand-mark" />
          <span className="brand-name">Michaela <strong>Galbiati</strong></span>
        </a>
        <nav aria-label={t.navLabel} className="site-nav">
          {anchors.map((id, i) => <a key={id} href={`#${id}`}>{t.nav[i]}</a>)}
        </nav>
        <div className="header-actions">
          <div className="language-select" role="group" aria-label={t.language}>
            <button type="button" lang="pt-BR" aria-label={t.portuguese} aria-pressed={language === "pt"} onClick={() => setLanguage("pt")}>PT</button>
            <button type="button" lang="es" aria-label={t.spanish} aria-pressed={language === "es"} onClick={() => setLanguage("es")}>ES</button>
          </div>
          <button ref={toggle} type="button" className="menu-button" aria-controls="mobile-nav-drawer" aria-haspopup="dialog" aria-expanded={open} aria-label={t.menu} onClick={() => setOpen(true)}><FiMenu aria-hidden="true" /></button>
        </div>
      </div>
      {open && <dialog id="mobile-nav-drawer" ref={drawer} className="mobile-nav-drawer" aria-label={t.navLabel}
        onCancel={e=>{e.preventDefault();setOpen(false);}} onKeyDown={e=>{if(e.key==="Escape"){e.preventDefault();setOpen(false);}}}
        onClick={e=>{if(e.target===drawer.current){const rect=drawer.current.getBoundingClientRect();if(e.clientX<rect.left||e.clientX>rect.right||e.clientY<rect.top||e.clientY>rect.bottom)setOpen(false);}}}>
        <div className="mobile-nav-head">
          <BrandMark className="brand-mark" />
          <button ref={close} type="button" className="mobile-nav-close" aria-label={t.closeMenu} onClick={()=>setOpen(false)}><FiX aria-hidden="true" /></button>
        </div>
        <p className="mobile-nav-name">Michaela <strong>Galbiati</strong></p>
        <p className="eyebrow">{t.navLabel}</p>
        <nav className="mobile-nav-links" aria-label={t.navLabel}>
          {anchors.map((id,i)=><a key={id} href={`#${id}`} onClick={()=>setOpen(false)}><span>{t.nav[i]}</span><FiArrowUpRight aria-hidden="true"/></a>)}
        </nav>
        <div className="mobile-nav-foot"><p>Portfolio • PT / ES</p></div>
      </dialog>}
    </header>
  );
}
