import React, { useState, useEffect } from "react";
import "../styles/projects.css";

import blogDeepbit from "../assets/projects/mirai.mp4";
import labAromas from "../assets/projects/microarome.mp4";
import sneakerLab from "../assets/projects/solea.mp4";
import portfolioJuridico from "../assets/projects/portifólio.mp4";
import studioMGD from "../assets/projects/vibe.mp4";
import empresariosMG from "../assets/projects/imbas.mp4";
import icr3 from "../assets/projects/icr3.mp4";

const projects = [
  {
    id: 15,
    title: "MicroBlog",
    description:
      "Protótipo editorial responsivo de ciência e saúde com cinco pautas conceituais, busca sem acentos, filtros por seção e marcações temporárias de leitura. Sem coleta de dados ou aconselhamento médico.",
    technologies: "HTML · CSS · JavaScript",
    link: "https://microblog-portfolio.vercel.app/",
    code: "https://github.com/Michaela-Galbiati/MicroBlog",
  },
  {
    id: 14,
    title: "Studio Now",
    description:
      "Laboratório visual de design gráfico com três estudos conceituais em CSS, paletas interativas e animação controlada pelo usuário. Interface responsiva e suporte a movimento reduzido.",
    technologies: "HTML · CSS · JavaScript",
    link: "https://studio-now-portfolio.vercel.app/",
    code: "https://github.com/Michaela-Galbiati/Now",
  },
  {
    id: 13,
    title: "Editorial Django",
    description:
      "CMS educacional com catálogo, busca, categorias e artigos. Django ORM e administração autenticada no ambiente local; demonstração pública somente leitura com conteúdo fictício.",
    technologies: "Python · Django · SQLite · WSGI",
    link: "https://editorial-django-portfolio.vercel.app/",
    code: "https://github.com/Michaela-Galbiati/Django",
  },
  {
    id: 12,
    title: "MKGoTrip",
    description:
      "Protótipo de catálogo de viagens com seis destinos, busca sem acentos, filtros combináveis e simulação local de interesse sem coleta de dados. Interface responsiva.",
    technologies: "HTML · CSS · JavaScript",
    link: "https://mkgotrip-portfolio.vercel.app/",
    code: "https://github.com/Michaela-Galbiati/MKGoTrip",
  },
  {
    id: 11,
    title: "MKStore",
    description:
      "Configurador interativo de painéis decorativos, com prévia da composição, registro demonstrativo e acompanhamento de pedidos. Vue 3, JavaScript e armazenamento local; JSON Server opcional.",
    technologies: "Vue 3 · JavaScript · LocalStorage",
    link: "https://mkstore-portfolio.vercel.app/",
    code: "https://github.com/Michaela-Galbiati/MKStore",
  },
  {
    id: 10,
    title: "IModa",
    description:
      "Catálogo editorial de moda com três coleções, galerias sazonais e interface responsiva. Aplicação Angular com navegação, acessibilidade e imagens otimizadas.",
    technologies: "Angular · TypeScript · Jasmine/Karma",
    link: "https://imoda-portfolio.vercel.app/",
    code: "https://github.com/Michaela-Galbiati/IModa",
  },
  {
    id: 9,
    title: "Marquei",
    description:
      "Aplicação full stack para agendamento de serviços, com painel por perfil, consulta de disponibilidade e gestão de horários. Vue 3, NestJS, PostgreSQL e Prisma.",
    technologies: "Vue 3 · NestJS · PostgreSQL",
    link: "https://marquei-demo.vercel.app/",
    code: "https://github.com/Michaela-Galbiati/Marquei",
  },
  {
    id: 1,
    title: "Mirai",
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
      "Website institucional para projeto de pesquisa laboratorial, estruturado para transmitir credibilidade técnica, organização científica e clareza na apresentação de dados e objetivos.",
    video: labAromas,
    link: "https://industrial-ecru.vercel.app/",
    alternateLink: "https://microarome-portfolio.vercel.app/",
    alternateCode: "https://github.com/Michaela-Galbiati/MicroArome",
  },
  {
    id: 4,
    title: "Solea",
    description:
      "E-commerce conceitual voltado ao mercado de sneakers exclusivos. Implementação de layout moderno, foco em branding, navegação fluida e arquitetura escalável para expansão futura.",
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
      "Website para estúdio criativo especializado em marketing digital. Design orientado à identidade visual, experiência do usuário e comunicação estratégica de serviços.",
    video: studioMGD,
    link: "https://studio-gyy6.vercel.app/",
  },
  {
    id: 7,
    title: "Imbas",
    description:
      "Plataforma institucional para conexão de empresários e networking estratégico. Estruturada para apresentar visão de negócios, autoridade e posicionamento de marca.",
    video: empresariosMG,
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
