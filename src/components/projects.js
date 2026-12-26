import React, { useState, useRef, useEffect, useMemo, useCallback } from "react";
import { FiArrowUpRight, FiSearch, FiCode, FiArrowLeft, FiArrowRight, FiGrid, FiColumns, FiLayers, FiBookOpen, FiShoppingBag, FiMap, FiPenTool, FiCpu, FiActivity, FiFileText } from "react-icons/fi";
import { useLocale } from "../i18n";

// Legacy media paths are retained solely as historical source metadata. They are not imported, embedded, played or bundled.
const blogDeepbit = "../assets/projects/mirai.mp4";
const labAromas = "../assets/projects/microarome.mp4";
const sneakerLab = "../assets/projects/solea.mp4";
const portfolioJuridico = "../assets/projects/portifólio.mp4";
const studioMGD = "../assets/projects/vibe.mp4";
const icr3 = "../assets/projects/icr3.mp4";

export const projects = [
  {
    id: 20,
    title: "DocuSense",
    description: "Inteligência documental com classificação NLP supervisionada por Naive Bayes, extração rastreável de campos, validação de divergências, revisão humana e exportação CSV/JSON. Modelo local treinado e avaliado com exemplos sintéticos.",
    technologies: "JavaScript · NLP · Naive Bayes · Testes",
    link: "https://docusense-mg.vercel.app/",
  },
  {
    id: 21,
    title: "OpsPulse AI",
    description: "Observabilidade preditiva com regressão temporal OLS e detecção de anomalias por MAD, validação cronológica, alertas explicáveis, revisão humana e exportação CSV, com telemetria sintética.",
    technologies: "JavaScript · Machine Learning · Estatística · Testes",
    link: "https://opspulse-ai-mg.vercel.app/",
  },
  {
    id: 22,
    title: "PromptBench",
    description: "Laboratório de engenharia de prompts com comparação de versões e respostas, avaliação NLP por TF-IDF e cosseno, critérios auditáveis, cobertura, falhas críticas e exportação. Avalia respostas inseridas, sem gerar respostas de LLM.",
    technologies: "JavaScript · NLP · TF-IDF · Prompt Engineering · Testes",
    link: "https://promptbench-mg.vercel.app/",
  },
  {
    id: 16,
    title: "MStar",
    description:
      "Sistema demonstrativo de controle de estoque com sete páginas, catálogo, cadastro, entradas e saídas, histórico de movimentos e relatórios CSV. Dados fictícios e operações locais.",
    technologies: "React · JavaScript · CSS · Testes",
    link: "https://mstar-inventory-demo.vercel.app/",
    code: "https://github.com/Michaela-Galbiati/Mstar-React",
  },
  {
    id: 15,
    title: "MicroBlog",
    description:
      "Revista digital de microbiologia com 18 artigos referenciados, oito temas, atlas e galeria de cinco micrografias reais com ampliação em modal. Busca, filtros e progresso de leitura.",
    technologies: "Python · HTML · CSS · JavaScript",
    link: "https://microblog-portfolio.vercel.app/",
    code: "https://github.com/Michaela-Galbiati/MicroBlog",
  },
  {
    id: 14,
    title: "Studio Now",
    description:
      "Estúdio experimental com 20 páginas e 12 estudos autorais de design, de embalagens a interfaces e motion. Experimentos de cor, forma e movimento, comparação de amostras e modais de ampliação.",
    technologies: "Python · HTML · CSS · JavaScript",
    link: "https://studio-now-portfolio.vercel.app/",
    code: "https://github.com/Michaela-Galbiati/Now",
  },
  {
    id: 13,
    title: "Editorial Django",
    description:
      "Revista digital e CMS Django com 12 artigos referenciados, 12 ilustrações originais, citações atribuídas, carrossel de destaques e animações tipográficas. Busca, categorias, arquivo e administração autenticada local.",
    technologies: "Python · Django · SQLite · WSGI",
    link: "https://editorial-django-portfolio.vercel.app/",
    code: "https://github.com/Michaela-Galbiati/Django",
  },
  {
    id: 12,
    title: "MKGoTrip",
    description:
      "Guia turístico com 18 páginas, 12 destinos, oito cenários de viagem, carrossel e comparação. Simula orçamento por categoria, viajantes, roteiro diário e exportação TXT. Hipóteses editáveis, sem reservas.",
    technologies: "HTML · CSS · JavaScript",
    link: "https://mkgotrip-portfolio.vercel.app/",
    code: "https://github.com/Michaela-Galbiati/MKGoTrip",
  },
  {
    id: 11,
    title: "MKStore",
    description:
      "Showroom premium de interiores com quatro estilos, três ambientes interativos e 33 acabamentos com filtros e ampliação. Configurador, carrinho e acompanhamento de pedidos demonstrativos.",
    technologies: "Vue 3 · JavaScript · LocalStorage",
    link: "https://mkstore-portfolio.vercel.app/",
    code: "https://github.com/Michaela-Galbiati/MKStore",
  },
  {
    id: 10,
    title: "IModa",
    description:
      "The Season Edit: quatro edições com identidade sazonal, 116 looks com imagens conceituais exclusivas, atelier interativo, 12 lookbooks e favoritos locais.",
    technologies: "Angular · TypeScript · Jasmine/Karma",
    link: "https://imoda-portfolio.vercel.app/",
    code: "https://github.com/Michaela-Galbiati/IModa",
  },
  {
    id: 9,
    title: "Marquei",
    description:
      "Agenda full stack para serviços, com reserva, histórico do cliente, calendário profissional e painel gerencial semanal. Autenticação por perfil, Vue 3, NestJS, PostgreSQL e Prisma.",
    technologies: "Vue 3 · NestJS · PostgreSQL",
    link: "https://marquei-demo.vercel.app/",
    code: "https://github.com/Michaela-Galbiati/Marquei",
  },
  {
    id: 1,
    title: "Mirai Insights",
    description:
      "Mirai Insights: revista tecnológica com oito artigos referenciados em quatro frentes de atuação da mirAI. Busca, filtros, leitura e biblioteca de salvos; identidade azul da empresa.",
    video: blogDeepbit,
    technologies: "HTML · CSS · JavaScript",
    link: "https://blog-teste-beta.vercel.app/",
  },
  {
    id: 2,
    title: "Patas pelo Brasil",
    description:
      "Planejador pet-friendly em React com dez rotas, quatro cidades reais, cinco fotos documentais licenciadas e fontes municipais. Roteiros ilustrativos, comparação, simulador multipet, checklist e exportação TXT; sem reservas.",
    technologies: "React · JavaScript · CSS · Jest",
    link: "https://trip-green-zeta.vercel.app/",
  },
  {
    id: 3,
    title: "MicroAroma",
    description:
      "Dossiê conceitual de pesquisa com 14 rotas, menu lateral, contexto científico, quatro marcos, simulador de orçamento para pesquisa, comparação interativa e exportação TXT. Versão estática mantida como alternativa.",
    video: labAromas,
    technologies: "React · CSS · JavaScript · Testes",
    link: "https://industrial-ecru.vercel.app/",
    alternateLink: "https://microarome-portfolio.vercel.app/",
    alternateCode: "https://github.com/Michaela-Galbiati/MicroArome",
  },
  {
    id: 4,
    title: "Solea",
    description:
      "E-commerce full stack demonstrativo com 15 modelos, filtros, guia de tamanhos e sacola. API Node.js, PostgreSQL Neon, estoque transacional e pedidos persistentes por sessão anônima, sem cobrança real.",
    video: sneakerLab,
    technologies: "React · Node.js · PostgreSQL · Neon",
    link: "https://tenis-one.vercel.app/",
  },
  {
    id: 5,
    title: "Casa do Sentido",
    description:
      "Portal cultural de psicanálise e liberdade de consciência com oito ensaios originais, referências sobre Freud, Lacan e Jung, bibliografia real, e uma coleção editorial fictícia de seis obras. Busca e guias; sem atendimento clínico.",
    video: portfolioJuridico,
    technologies: "React · CSS · JavaScript · Testes",
    link: "https://teste-landing-pages.vercel.app/",
  },
  {
    id: 6,
    title: "Vibe Studio",
    description:
      "Estúdio criativo com oito serviços, dez estudos autorais e portal demonstrativo do cliente: briefing ampliado, comparação de três propostas, acompanhamento, mensagens e exportação de rascunho. Operações locais.",
    video: studioMGD,
    technologies: "React · JavaScript · LocalStorage",
    link: "https://studio-gyy6.vercel.app/",
  },
  {
    id: 7,
    title: "mirAI",
    description:
      "Identidade corporativa e plataforma de IA empresarial proposta: marketing, produto, UX, dados, ciclo de projetos, processos e recursos. Diagnóstico interativo de cenários, cálculo de esforço e proposta exportável. Aplicações em logística, educação e saúde; diagnóstico baseado em regras, com blog independente.",
    technologies: "HTML · CSS · JavaScript · Testes",
    link: "https://new-tau-taupe.vercel.app/",
  },
  {
    id: 8,
    title: "ICR3",
    description:
      "Website institucional voltado à apresentação de produtos e soluções. Estrutura focada em clareza, credibilidade técnica e comunicação objetiva com o mercado.",
    video: icr3,
    link: "https://www.icr3.com.br/",
  },
];

// Each project stays linked to its existing deployment. New verified deployments
// can be added to projects with a unique ID and a corresponding metadata entry.
export const projectMeta = {
  20: { group: "ai", tone: "document", es: "Inteligencia documental con clasificación NLP supervisada mediante Naive Bayes, extracción trazable de campos, validación de discrepancias, revisión humana y exportación CSV/JSON. Modelo local entrenado y evaluado con ejemplos sintéticos." },
  21: { group: "ai", tone: "predictive", es: "Observabilidad predictiva con regresión temporal OLS y detección de anomalías mediante MAD, validación cronológica, alertas explicables, revisión humana y exportación CSV, con telemetría sintética." },
  22: { group: "ai", tone: "evaluation", es: "Laboratorio de ingeniería de prompts con comparación de versiones y respuestas, evaluación NLP mediante TF-IDF y coseno, criterios auditables, cobertura, fallos críticos y exportación. Evalúa respuestas introducidas sin generar respuestas de un LLM." },
  16: { group: "systems", tone: "systems", es: "Sistema demostrativo de control de inventario con siete páginas, catálogo, registro, entradas y salidas, historial de movimientos e informes CSV. Datos ficticios y operaciones locales." },
  15: { group: "web", tone: "editorial", es: "Revista digital de microbiología con 18 artículos con referencias, ocho temas, atlas y galería de cinco micrografías reales con ampliación en modal. Búsqueda, filtros y progreso de lectura." },
  14: { group: "creative", tone: "creative", es: "Estudio experimental con 20 páginas y 12 estudios de diseño de autoría propia, desde envases hasta interfaces y motion. Experimentos de color, forma y movimiento, comparación de muestras y modales de ampliación." },
  13: { group: "web", tone: "editorial", es: "Revista digital y CMS Django con 12 artículos con referencias, 12 ilustraciones originales, citas atribuidas, carrusel de destacados y animaciones tipográficas. Búsqueda, categorías, archivo y administración autenticada local." },
  12: { group: "commerce", tone: "travel", es: "Guía turística con 18 páginas, 12 destinos, ocho escenarios de viaje, carrusel y comparación. Simula presupuesto por categoría, viajeros, itinerario diario y exportación TXT. Supuestos editables, sin reservas." },
  11: { group: "commerce", tone: "commerce", es: "Showroom premium de interiores con cuatro estilos, tres ambientes interactivos y 33 acabados con filtros y ampliación. Configurador, carrito y seguimiento de pedidos de demostración." },
  10: { group: "web", tone: "creative", es: "The Season Edit: cuatro ediciones con identidad estacional, 116 looks con imágenes conceptuales exclusivas, atelier interactivo, 12 lookbooks y favoritos locales." },
  9: { group: "systems", tone: "systems", es: "Agenda full stack para servicios con reservas, historial del cliente, calendario profesional y panel de gestión semanal. Autenticación por perfil, Vue 3, NestJS, PostgreSQL y Prisma." },
  1: { group: "web", tone: "editorial", es: "Mirai Insights: revista tecnológica con ocho artículos referenciados en cuatro áreas de actuación de mirAI. Búsqueda, filtros, lectura y biblioteca de favoritos; identidad azul de la empresa." },
  2: { group: "commerce", tone: "travel", es: "Planificador pet-friendly en React con diez rutas, cuatro ciudades reales, cinco fotografías documentales con licencia y fuentes municipales. Itinerarios ilustrativos, comparación, simulación para varias mascotas, lista de verificación y exportación TXT; sin reservas." },
  3: { group: "systems", tone: "systems", es: "Dossier conceptual de investigación con 14 rutas, menú lateral, contexto científico, cuatro hitos, simulación de presupuesto, comparación interactiva y exportación TXT. Se mantiene la versión estática como alternativa." },
  4: { group: "commerce", tone: "commerce", es: "Comercio electrónico full stack de demostración con 15 modelos, filtros, guía de tallas y carrito. API Node.js, PostgreSQL Neon, inventario transaccional y pedidos persistentes por sesión anónima, sin cobros reales." },
  5: { group: "web", tone: "editorial", titleEs: "Casa do Sentido", es: "Portal cultural de psicoanálisis y libertad de conciencia con ocho ensayos originales, referencias sobre Freud, Lacan y Jung, bibliografía real y colección editorial ficticia de seis obras. Búsqueda y guías; sin atención clínica." },
  6: { group: "creative", tone: "creative", es: "Estudio creativo con ocho servicios, diez proyectos de autoría propia y portal demostrativo del cliente: briefing ampliado, comparación de tres propuestas, seguimiento, mensajes y exportación de borrador. Operaciones locales." },
  7: { group: "ai", tone: "systems", titleEs: "mirAI", es: "Identidad corporativa y plataforma de IA empresarial propuesta: marketing, producto, UX, datos, ciclo de proyectos, procesos y recursos. Diagnóstico interactivo de escenarios, cálculo de esfuerzo y propuesta exportable. Aplicaciones en logística, educación y salud; diagnóstico basado en reglas, con blog independiente." },
  // ICR3 source data and link remain unchanged; no localized claim is added.
  8: { group: "web", tone: "editorial" },
};

export function normalizeSearch(value) {
  return String(value || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
}
export function localProject(project, language) {
  const meta = projectMeta[project.id] || {};
  const es = language === "es";
  return { ...project, title: es && meta.titleEs ? meta.titleEs : project.title,
    description: es && meta.es ? meta.es : project.description,
    group: meta.group || "web", tone: meta.tone || "systems", descriptionLang: es && !meta.es ? "pt-BR" : undefined };
}
export default function Projects() {
  const { t, language } = useLocale();
  const [filter, setFilter] = useState("all");
  const [query, setQuery] = useState("");
  const [view, setView] = useState("carousel");
  const track = useRef(null);
  const [position, setPosition] = useState({ progress: 0, atStart: true, atEnd: false, active: 1 });
  const updatePosition = useCallback(() => {
    const node = track.current;
    if (!node) return;
    const max = Math.max(0, node.scrollWidth - node.clientWidth);
    const left = node.scrollLeft;
    const cards = Array.from(node.children);
    const firstOffset = cards[0]?.offsetLeft || 0;
    const index = cards.reduce((best, card, i) =>
      Math.abs(card.offsetLeft - firstOffset - left) < Math.abs(cards[best].offsetLeft - firstOffset - left) ? i : best, 0);
    setPosition({ progress: max ? left / max : 1, atStart: left <= 2, atEnd: max - left <= 2, active: cards.length ? index + 1 : 0 });
  }, []);
  const step = (direction) => {
    const node = track.current;
    if (!node) return;
    const cards = Array.from(node.children);
    const firstOffset = cards[0]?.offsetLeft || 0;
    const max = Math.max(0, node.scrollWidth - node.clientWidth);
    const stops = [...new Set(cards.map(card => Math.min(max, card.offsetLeft - firstOffset)))];
    const target = direction > 0 ? stops.find(value => value > node.scrollLeft + 2) ?? max
      : stops.slice().reverse().find(value => value < node.scrollLeft - 2) ?? 0;
    const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    node.scrollTo({ left: target, behavior: reduce ? "auto" : "smooth" });
  };
  const tones = { editorial: FiBookOpen, commerce: FiShoppingBag, travel: FiMap, creative: FiPenTool, systems: FiLayers, document: FiFileText, predictive: FiActivity, evaluation: FiCpu };

  const filters = ["all", "ai", "systems", "web", "commerce", "creative"];
  const visible = useMemo(() => projects.map(project => localProject(project, language)).filter(project =>
    (filter === "all" || project.group === filter) &&
    normalizeSearch([project.title, project.description, project.technologies, t[project.group]].join(" ")).includes(normalizeSearch(query))
  ), [filter, query, language, t]);
  useEffect(() => {
    const node = track.current;
    if (!node) return undefined;
    node.scrollLeft = 0;
    updatePosition();
    const observer = typeof ResizeObserver !== "undefined" ? new ResizeObserver(updatePosition) : null;
    observer?.observe(node);
    window.addEventListener("resize", updatePosition);
    return () => { observer?.disconnect(); window.removeEventListener("resize", updatePosition); };
  }, [filter, query, language, view, updatePosition]);
  const clear = () => { setQuery(""); setFilter("all"); };
  return (
    <section id="projects" className="section projects-section">
      <div className="layout">
        <p className="eyebrow">{t.projectLabel}</p>
        <h2>{t.projectTitle}</h2>
        <p className="section-lead">{t.projectLead}</p>
        <div className="project-tools">
          <div className="search-field"><label htmlFor="project-search">{t.searchLabel}</label><div className="search-box"><FiSearch aria-hidden="true"/><input id="project-search" type="search" value={query} onChange={event => setQuery(event.target.value)} placeholder={t.searchPlaceholder}/></div></div>
          <div className="project-filters" role="group" aria-label={t.filters}>{filters.map(value => <button key={value} type="button" aria-pressed={filter === value} onClick={() => setFilter(value)}>{t[value]}</button>)}</div>
        </div>
        <div className="carousel-toolbar">
          <p className="project-count" role="status">{visible.length} {visible.length === 1 ? t.countOne : t.count}</p>
          <div className="carousel-controls">
            {visible.length > 1 && <button type="button" className="view-switch" onClick={() => setView(view === "carousel" ? "grid" : "carousel")}>{view === "carousel" ? <FiGrid aria-hidden="true"/> : <FiColumns aria-hidden="true"/>}{view === "carousel" ? t.gridView : t.carouselView}</button>}
            {view === "carousel" && visible.length > 1 && <>
              <button type="button" className="carousel-arrow" aria-label={t.previous} disabled={position.atStart} onClick={() => step(-1)}><FiArrowLeft aria-hidden="true"/></button>
              <button type="button" className="carousel-arrow" aria-label={t.next} disabled={position.atEnd} onClick={() => step(1)}><FiArrowRight aria-hidden="true"/></button>
            </>}
          </div>
        </div>
        {visible.length ? <div ref={track} className={view === "carousel" ? "projects-carousel" : "projects-grid"} role={view === "carousel" ? "region" : undefined} aria-label={view === "carousel" ? t.carouselLabel : undefined} tabIndex={view === "carousel" ? 0 : undefined} onScroll={view === "carousel" ? updatePosition : undefined} onKeyDown={event => {
          if (view !== "carousel" || event.target !== event.currentTarget) return;
          if (event.key === "ArrowLeft" || event.key === "ArrowRight") { event.preventDefault(); step(event.key === "ArrowRight" ? 1 : -1); }
        }}>{visible.map(project => {
          const Icon = tones[project.tone] || FiLayers;
          return (
          <article key={project.id} className="project-card" data-project-id={project.id}>
            <div className={`project-cover tone-${project.tone}`}><div className="cover-grid" aria-hidden="true"/><div className="cover-motif" aria-hidden="true"><Icon /></div><span className="cover-label">{t.preview}</span><span className="cover-title">{project.title}</span><span className="cover-index" aria-hidden="true">{String(project.id).padStart(2, "0")}</span></div>
            <div className="project-body">
              <span className="card-category">{t[project.group]}</span>
              {project.id !== 8 && <span className="project-authorship">Michaela Galbiati</span>}
              <h3>{project.title}</h3>
              <p lang={project.descriptionLang}>{project.description}</p>
              {project.technologies && <div className="tech-line">{project.technologies.replace("Testes", language === "es" ? "Pruebas" : "Testes")}</div>}
              <div className="project-actions">
                <a href={project.link} target="_blank" rel="noopener noreferrer">{t.visit}<FiArrowUpRight aria-hidden="true" /></a>
                {project.code && <a href={project.code} target="_blank" rel="noopener noreferrer"><FiCode aria-hidden="true" />{t.source}</a>}
                {project.alternateLink && <a href={project.alternateLink} target="_blank" rel="noopener noreferrer">{t.altSite}<FiArrowUpRight aria-hidden="true" /></a>}
                {project.alternateCode && <a href={project.alternateCode} target="_blank" rel="noopener noreferrer"><FiCode aria-hidden="true" />{t.altSource}</a>}
              </div>
            </div>
          </article>
        ); })}</div> : <div className="empty-projects"><p>{t.empty}</p><button onClick={clear}>{t.clear}</button></div>}
        {view === "carousel" && visible.length > 1 && <div className="carousel-footer">
          <span>{t.carouselHint}</span>
          <div className="carousel-progress" role="progressbar" aria-label={t.carouselPosition} aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(position.progress * 100)}><span style={{width: `${Math.max(6, position.progress * 100)}%`}}/></div>
          <span className="carousel-fraction">{String(position.active).padStart(2, "0")} / {String(visible.length).padStart(2, "0")}</span>
        </div>}
      </div>
    </section>
  );
}
