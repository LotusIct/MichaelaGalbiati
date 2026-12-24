import React, { useState, useEffect } from "react";
import "../styles/projects.css";

import blogDeepbit from "../assets/projects/mirai.mp4";
import labAromas from "../assets/projects/microarome.mp4";
import sneakerLab from "../assets/projects/solea.mp4";
import portfolioJuridico from "../assets/projects/portifólio.mp4";
import studioMGD from "../assets/projects/vibe.mp4";
import icr3 from "../assets/projects/icr3.mp4";

const projects = [
  {
    id: 15,
    title: "MicroBlog",
    description:
      "Revista digital de ciência e saúde com nove páginas, cinco pautas conceituais, busca, filtros e marcações de leitura. Conteúdo educacional, sem aconselhamento médico.",
    technologies: "HTML · CSS · JavaScript",
    link: "https://microblog-portfolio.vercel.app/",
    code: "https://github.com/Michaela-Galbiati/MicroBlog",
  },
  {
    id: 14,
    title: "Studio Now",
    description:
      "Laboratório criativo com sete páginas, três estudos de design, paletas e composição interativas, controle de animação e amostras salvas. Suporte a movimento reduzido.",
    technologies: "HTML · CSS · JavaScript",
    link: "https://studio-now-portfolio.vercel.app/",
    code: "https://github.com/Michaela-Galbiati/Now",
  },
  {
    id: 13,
    title: "Editorial Django",
    description:
      "Revista digital e CMS Django com 12 artigos demonstrativos, categorias, arquivo, paginação, busca e relacionados. Administração autenticada local; demo pública somente leitura.",
    technologies: "Python · Django · SQLite · WSGI",
    link: "https://editorial-django-portfolio.vercel.app/",
    code: "https://github.com/Michaela-Galbiati/Django",
  },
  {
    id: 12,
    title: "MKGoTrip",
    description:
      "Guia turístico com onze páginas, seis destinos, comparação lado a lado e planejador de viagem. Roteiros ilustrativos, sem reservas ou coleta de dados.",
    technologies: "HTML · CSS · JavaScript",
    link: "https://mkgotrip-portfolio.vercel.app/",
    code: "https://github.com/Michaela-Galbiati/MKGoTrip",
  },
  {
    id: 11,
    title: "MKStore",
    description:
      "Ateliê digital de painéis decorativos com catálogo, três modelos, 26 opções de acabamento, personalizador, carrinho e acompanhamento de pedidos fictícios. Sem pagamentos.",
    technologies: "Vue 3 · JavaScript · LocalStorage",
    link: "https://mkstore-portfolio.vercel.app/",
    code: "https://github.com/Michaela-Galbiati/MKStore",
  },
  {
    id: 10,
    title: "IModa",
    description:
      "Revista de moda com 12 lookbooks, 116 referências individuais, busca por coleção e estação, guia de estilo e favoritos locais. Angular, imagens otimizadas e navegação acessível.",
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
    title: "Mirai — Blog",
    description:
      "Plataforma de conteúdo estratégico com foco em Inteligência Artificial preditiva, inovação e tecnologia aplicada a negócios. Estruturada para integrar storytelling, branding e visão analítica orientada a dados.",
    video: blogDeepbit,
    link: "https://blog-teste-beta.vercel.app/",
  },
  {
    id: 2,
    title: "Patas pelo Brasil",
    description:
      "Aplicação React com nove páginas navegáveis para planejar viagens com pets: roteiros ilustrativos detalhados, comparação, orçamento editável e checklist com estado compartilhado. Sem reservas ou coleta de dados.",
    technologies: "React · JavaScript · CSS · Jest",
    link: "https://trip-green-zeta.vercel.app/",
    code: "https://github.com/LotusIct/trip",
  },
  {
    id: 3,
    title: "MicroAroma",
    description:
      "Dossiê científico conceitual em React com 13 páginas, três contextos detalhados, glossário, desafios e comparação interativa com exportação TXT. Versão estática anterior mantida como alternativa.",
    video: labAromas,
    link: "https://industrial-ecru.vercel.app/",
    alternateLink: "https://microarome-portfolio.vercel.app/",
    alternateCode: "https://github.com/Michaela-Galbiati/MicroArome",
  },
  {
    id: 4,
    title: "Solea",
    description:
      "E-commerce conceitual em React com 15 modelos, três categorias, filtros, páginas de produto, guia de tamanhos, sacola persistente e checkout demonstrativo sem pagamentos reais.",
    video: sneakerLab,
    link: "https://tenis-one.vercel.app/",
  },
  {
    id: 5,
    title: "Portfólio Profissional",
    description:
      "Site institucional com posicionamento estratégico voltado a Business Intelligence e consultoria. Estruturado para comunicar autoridade técnica, visão analítica e proposta de valor clara.",
    video: portfolioJuridico,
    link: "https://teste-landing-pages.vercel.app/",
  },
  {
    id: 6,
    title: "Vibe Studio",
    description:
      "Estúdio criativo conceitual em React com oito serviços, dez estudos autorais, metodologia de trabalho e briefing interativo que calcula escopo e exporta um rascunho TXT local.",
    video: studioMGD,
    link: "https://studio-gyy6.vercel.app/",
  },
  {
    id: 7,
    title: "Mirai — Empresa de IA",
    description:
      "Site empresarial focado em soluções de inteligência artificial, com 15 páginas, quatro áreas de atuação, cenários ilustrativos, metodologia e simulador local de briefing. Blog editorial independente.",
    technologies: "React · TypeScript · Vite · Testes",
    code: "https://github.com/LotusIct/new",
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

export default function Projects() {

  const [visibleSlides, setVisibleSlides] = useState(
    window.innerWidth <= 768 ? 1 : 3
  );

  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const handleResize = () => {
      setVisibleSlides(window.innerWidth <= 768 ? 1 : 3);
      setCurrentIndex(0); 
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const next = () => {
    setCurrentIndex((prev) =>
      prev + 1 > projects.length - visibleSlides ? 0 : prev + 1
    );
  };

  const prev = () => {
    setCurrentIndex((prev) =>
      prev === 0 ? projects.length - visibleSlides : prev - 1
    );
  };

  const visibleProjects = projects.slice(
    currentIndex,
    currentIndex + visibleSlides
  );

  return (
    <section id="projects" className="container">
      <h2>Side Projects</h2>

      <div className="projects-carousel">
        <button className="slider-btn left" aria-label="Projeto anterior" onClick={prev}>
          ◀
        </button>

        <div className="projects-track">
          {visibleProjects.map(({ id, title, description, video, link, technologies, code, alternateLink, alternateCode }) => (
            <div key={id} className="project-card">
              {video ? (
                <video
                  src={video}
                  autoPlay
                  loop
                  muted
                  playsInline
                  className="project-video"
                />
              ) : (
                <div className="project-preview" aria-label={technologies}>
                  <span className="project-preview-label">PROJETO DE SOFTWARE</span>
                  <strong>{title}</strong>
                  <span>{technologies}</span>
                </div>
              )}

              <h3>{title}</h3>
              <p>{description}</p>

              <a
                href={link}
                target="_blank"
                rel="noopener noreferrer"
                className="project-btn"
              >
                {code ? "Experimentar demo" : "Saiba mais"}
              </a>
              {code && (
                <a
                  href={code}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="project-btn"
                >
                  Código-fonte
                </a>
              )}
              {alternateLink && (
                <a href={alternateLink} target="_blank" rel="noopener noreferrer" className="project-btn">
                  Versão estática
                </a>
              )}
              {alternateCode && (
                <a href={alternateCode} target="_blank" rel="noopener noreferrer" className="project-btn">
                  Código da versão estática
                </a>
              )}
            </div>
          ))}
        </div>

        <button className="slider-btn right" aria-label="Próximo projeto" onClick={next}>
          ▶
        </button>
      </div>
    </section>
  );
}
