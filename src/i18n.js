import React, { createContext, useContext, useEffect, useState } from "react";

export const STORAGE_KEY = "mg-portfolio-language";
export const messages = {
  pt: {
    lang: "pt-BR",
    metaTitle: "Michaela Galbiati | Engenharia de software e inteligência artificial",
    metaDescription: "Portfólio de Michaela Galbiati: engenharia full stack, inteligência artificial, automação e gestão de projetos de tecnologia.",
    navLabel: "Navegação principal", brand: "Michaela Galbiati — início", skip: "Ir para o conteúdo",
    menu: "Abrir menu", closeMenu: "Fechar menu", language: "Idioma", portuguese: "Português", spanish: "Español",
    nav: ["Sobre", "Portfólio", "Tecnologias", "Experiência", "Contato"],
    heroKicker: "MICHAELA GALBIATI · DESENVOLVEDORA FULL-STACK SÊNIOR",
    heroTitle: "Tecnologia com propósito.",
    heroAccent: "Do problema à solução.",
    heroLead: "Da arquitetura ao código: desenvolvo produtos digitais, APIs e soluções de inteligência artificial. Conecto requisitos de negócio à engenharia para entregar software com qualidade, clareza e propósito.",
    heroProjects: "Explorar projetos", heroContact: "Conversar sobre um projeto",
    heroNote: "Brasil · Aberta a oportunidades remotas na América Latina", heroLanguages: "Português · Espanhol avançado",
    portraitCaption: "Desenvolvimento full stack • IA • Gestão de projetos",
    heroAreas: ["Sistemas e aplicações web", "Inteligência artificial e automação", "Gestão de projetos de tecnologia"],
    aboutLabel: "01 / PERFIL PROFISSIONAL", aboutTitle: "Olá, sou Michaela Galbiati.",
    aboutPhoto: "Retrato de Michaela Galbiati",
    aboutSummary: "Desenvolvedora Full-Stack Sênior e Analista de Soluções. Minha atuação combina desenvolvimento, integração de sistemas, inteligência artificial e engenharia de negócios. Transformo desafios técnicos e organizacionais em produtos e processos mais claros, conectando as necessidades de quem usa a tecnologia às decisões de quem a constrói.",
    aboutExtension: "Atuo da concepção à implementação de aplicações web, APIs e integrações, combinando liderança técnica, pensamento analítico, trabalho em equipe e atenção à qualidade. Minha experiência reúne Python, C#/.NET, Node.js, React, Angular e soluções de dados e IA.",
    regionKicker: "CONEXÃO INTERNACIONAL", regionTitle: "Tecnologia sem fronteiras.",
    regionLead: "No Brasil, aberta a colaborar remotamente com equipes da América Latina. Comunicação em português e espanhol avançado.",
    regionCountries: ["Brasil", "México", "Argentina", "Uruguai"], regionAction: "Vamos conversar",
    approach: [["Entender", "Traduzir requisitos e objetivos de negócio em uma arquitetura clara."], ["Construir", "Desenvolver, integrar e testar soluções com foco na experiência de uso."], ["Evoluir", "Acompanhar entregas, documentar decisões e aprimorar o produto em equipe."]],
    aboutAreasLabel: "Áreas de atuação",
    aboutAreas: [
      ["Engenharia de IA e ciência de dados", "Desenvolvimento de soluções com inteligência artificial e machine learning, análise de dados, visão computacional e automação. Aplicações orientadas a problemas concretos de negócio."],
      ["Engenharia de software", "Arquitetura e desenvolvimento full stack, APIs, integrações, testes, qualidade de código e boas práticas de entrega contínua."],
      ["Automação, robótica e sistemas embarcados", "Sistemas inteligentes, integração de software e hardware, telemetria, IoT e otimização de processos."],
      ["Estratégia de negócios e tecnologia", "Gestão de projetos de TI, requisitos, escopo, cronogramas, indicadores e alinhamento entre equipes técnicas e necessidades organizacionais."]
    ],
    projectLabel: "02 / PORTFÓLIO DE PRODUTOS", projectTitle: "Projetos para explorar",
    projectLead: "Cases autorais de IA aplicada, engenharia de software, automação e experiências digitais. Explore os modelos, testes e decisões técnicas de cada projeto; os dados de demonstração são ilustrativos e as limitações são documentadas.",
    searchLabel: "Buscar projetos", searchPlaceholder: "Nome, tecnologia ou segmento", filters: "Filtrar por área",
    all: "Todos", ai: "Inteligência artificial", web: "Sites e conteúdo", commerce: "Comércio e serviços", systems: "Sistemas e dados", creative: "Design e experiências", count: "projetos encontrados", countOne: "projeto encontrado", empty: "Nenhum projeto encontrado. Experimente outro termo ou filtro.", clear: "Limpar filtros",
    carouselLabel: "Carrossel de projetos", previous: "Projetos anteriores", next: "Próximos projetos", carouselHint: "Deslize ou use as setas para explorar", carouselPosition: "Posição no carrossel", gridView: "Ver todos", carouselView: "Ver carrossel", preview: "PROJETO DE SOFTWARE", visit: "Acessar projeto", source: "Código-fonte", altSite: "Versão estática", altSource: "Código da versão estática", demoVideo: "Apresentação do projeto", projectCategory: "Categoria",
    skillsLabel: "03 / TECNOLOGIAS", skillsTitle: "Ferramentas e fundamentos",
    skillsLead: "Tecnologias que utilizo e estudo na construção de soluções de software, dados e automação.",
    skillGroups: ["Desenvolvimento front-end", "Desenvolvimento back-end", "Bancos de dados", "Machine learning e IA", "Ciência e visualização de dados", "DevOps e MLOps", "Computação estatística"],
    workLabel: "04 / EXPERIÊNCIA", workTitle: "Tecnologia em diferentes contextos", workLead: "Áreas de atuação e desafios de engenharia e gestão de projetos.",
    careerOpen: "Minha trajetória", careerDetails: "Ver trajetória completa", careerModalTitle: "Minha trajetória profissional", careerClose: "Fechar trajetória", careerSpan: "2019 — presente · 6 etapas da carreira", careerIntro: "Da análise de dados à arquitetura de soluções, inteligência artificial e liderança técnica. Conheça as experiências que construíram minha atuação.", careerEnd: "Engenharia que conecta pessoas, negócios e tecnologia na América Latina.",
    experienceTitle: "Trajetória profissional", educationTitle: "Formação e idiomas",
    experience: [
      ["Junho/2026 até presente momento", "Analista de Soluções", "Sigcorp", ["Projeto UrbanAI — Plataforma de monitoramento urbano com visão computacional", "Conduzo o UrbanAI desde a concepção, coordenando as etapas de desenvolvimento e acompanhando as entregas. Defino a arquitetura da plataforma, oriento a equipe nas decisões técnicas e atuo diretamente na implementação full stack com Python e React.", "Desenvolvo o fluxo de análise de vídeo com OpenCV e YOLO para identificar 13 classes de ocorrências urbanas, incluindo condições de faixas de pedestres, placas veiculares encobertas e interferência da vegetação na fiação aérea.", "Integro EasyOCR e Tesseract à leitura de placas e às consultas de multas e irregularidades veiculares. O sistema também registra ocorrências de obstrução parcial ou total da placa.", "Defino as regras que associam as detecções à necessidade de manutenção, reparo ou ajuste.", "Implementei a abertura automática de chamados e o acompanhamento das ocorrências pela equipe responsável na interface web.", "Tecnologias e ferramentas — Python, React, OpenCV, YOLO, EasyOCR e Tesseract."]],
      ["Janeiro/2025 até Maio/2026", "Analista de Soluções", "Lotus ICT", ["Defini a arquitetura de aplicações e integrações com plataformas externas, considerando escalabilidade, desempenho e experiência do usuário.", "Conduzi o levantamento e a validação de requisitos com clientes, alinhei prioridades com a equipe de projetos e participei do desenvolvimento full stack com Scrum e Kanban.", "Documentei decisões de arquitetura, requisitos e relatórios executivos para stakeholders."]],
      ["Abril/2024 até Dezembro/2024", "Analista de Negócios", "Morning Star", ["No projeto YouSub, traduzi necessidades de negócio em interfaces e endpoints com React, C#/.NET, Python e PostgreSQL.", "Apliquei machine learning à análise de dados, desenvolvi testes unitários e contribuí para a validação e implantação com Sonar e Jenkins."]],
      ["Setembro/2023 até Abril/2024", "Analista de Desenvolvimento de Sistemas", "Seconci-Rio", ["Desenvolvi APIs para integração de OMIE, MKdata, SOC e SICS, conectando processos assistenciais e financeiros.", "Implementei um sistema de chamada de pacientes com Python, Tesseract OCR, Chromium e Windows Forms (.NET Core). Integrei SQL Server e Oracle ao Power BI, APIs e automações operacionais.", "Conduzi atualizações do MKdata e manutenção de bancos de dados, com backups programados."]],
      ["Maio/2021 até Setembro/2023", "Desenvolvedora Web Designer", "Tamandaré Technology", ["Desenvolvi e implantei uma plataforma de e-commerce full stack com React e Python/Flask, além de uma versão PHP/Laravel, integrando vendas, estoque e processos financeiros.", "Implementei autenticação, gestão de acessos, automação de campanhas, chatbot e modelos de análise de dados."]],
      ["Setembro/2019 até Março/2021", "Analista de Dados", "Centro de Ciências da Saúde — UFRJ", ["Colaborei com equipes de pesquisa em biologia molecular, organizando e processando dados laboratoriais de diferentes fontes com práticas de DataOps.", "Identifiquei padrões e variações nos dados para apoiar a interpretação dos resultados e a pesquisa de medicamentos."]]
    ],
    education: ["Engenharia de Prompt · Pós-graduação em andamento · Anhanguera (desde 2026)", "Automação, Controle e Robótica · Pós-graduação · Anhanguera (2025–2026)", "Engenharia de Negócios · Pós-graduação · Anhanguera (2025–2026)", "Inteligência Artificial e Machine Learning · Pós-graduação · Anhanguera (2024–2025)", "Análise e Desenvolvimento de Sistemas · Graduação · Estácio de Sá (2021–2023)"],
    languageLevels: ["Português", "Espanhol avançado", "Inglês intermediário"],
    workAreas: [
      ["Sistemas corporativos", "Cadeia de suprimentos", "Análise e desenvolvimento de sistemas para apoiar processos, automação, integração de dados e eficiência operacional."],
      ["Setor público", "Portais e serviços digitais", "Engenharia e manutenção de interfaces e sistemas digitais, com atenção à acessibilidade, disponibilidade e usabilidade."],
      ["Telecomunicações", "Automação de dados e analytics", "Apoio à integração, análise de indicadores e coordenação de entregas em contextos corporativos de telecomunicações."],
      ["Engenharia de ITSM", "BMC Helix e fluxos corporativos", "Customização de sistemas de gestão de serviços, automação de workflows e regras de negócio."],
      ["Integração de sistemas", "Saúde e ERP", "Integração de informações e sistemas administrativos, com atenção à consistência e interoperabilidade dos dados."],
      ["Monitoramento de redes", "Portais de monitoramento e analytics", "Experiências de monitoramento, indicadores e visualização de dados para apoio à gestão técnica."]
    ],
    contactLabel: "05 / CONTATO", contactTitle: "Vamos conversar?", contactLead: "Vamos conversar sobre desenvolvimento full stack, inteligência artificial, arquitetura ou liderança técnica. Estou aberta a oportunidades profissionais e projetos remotos no Brasil e na América Latina.",
    formTitle: "Enviar uma mensagem", formNote: "O formulário envia uma mensagem ao contato profissional. Não inclua senhas, documentos ou dados sensíveis.",
    name: "Nome", email: "E-mail", message: "Mensagem", namePlaceholder: "Seu nome", emailPlaceholder: "nome@exemplo.com", messagePlaceholder: "Olá, gostaria de conversar sobre…",
    send: "Enviar mensagem", sending: "Enviando…", success: "Mensagem enviada com sucesso.", error: "Não foi possível enviar a mensagem. Tente novamente ou utilize o e-mail.",
    contactDirect: "Outras formas de contato", footerLine: "Conectando tecnologia e negócios.", rights: "Todos os direitos reservados.", backTop: "Voltar ao início", phone: "Telefone", instagram: "Instagram", github: "GitHub", linkedin: "LinkedIn"
  },
  es: {
    lang: "es", metaTitle: "Michaela Galbiati | Ingeniería de software e inteligencia artificial",
    metaDescription: "Portafolio de Michaela Galbiati: ingeniería full stack, inteligencia artificial, automatización y gestión de proyectos tecnológicos.",
    navLabel: "Navegación principal", brand: "Michaela Galbiati — inicio", skip: "Ir al contenido",
    menu: "Abrir menú", closeMenu: "Cerrar menú", language: "Idioma", portuguese: "Português", spanish: "Español",
    nav: ["Sobre mí", "Portafolio", "Tecnologías", "Experiencia", "Contacto"],
    heroKicker: "MICHAELA GALBIATI · DESARROLLADORA FULL STACK SENIOR",
    heroTitle: "Tecnología con propósito.",
    heroAccent: "Del problema a la solución.",
    heroLead: "De la arquitectura al código: desarrollo productos digitales, APIs y soluciones de inteligencia artificial. Conecto las necesidades del negocio con la ingeniería para crear software con calidad, claridad y propósito.",
    heroProjects: "Explorar proyectos", heroContact: "Conversar sobre un proyecto",
    heroNote: "Brasil · Abierta a oportunidades remotas en América Latina", heroLanguages: "Portugués · Español avanzado",
    portraitCaption: "Desarrollo full stack • IA • Gestión de proyectos",
    heroAreas: ["Sistemas y aplicaciones web", "Inteligencia artificial y automatización", "Gestión de proyectos tecnológicos"],
    aboutLabel: "01 / PERFIL PROFESIONAL", aboutTitle: "Hola, soy Michaela Galbiati.",
    aboutPhoto: "Retrato de Michaela Galbiati",
    aboutSummary: "Desarrolladora Full Stack Senior y Analista de Soluciones. Mi trabajo combina desarrollo, integración de sistemas, inteligencia artificial e ingeniería de negocios. Transformo desafíos técnicos y organizacionales en productos y procesos más claros, conectando las necesidades de quienes utilizan la tecnología con las decisiones de quienes la construyen.",
    aboutExtension: "Trabajo desde la concepción hasta la implementación de aplicaciones web, APIs e integraciones, combinando liderazgo técnico, pensamiento analítico, colaboración y atención a la calidad. Mi experiencia reúne Python, C#/.NET, Node.js, React, Angular y soluciones de datos e IA.",
    regionKicker: "CONEXIÓN INTERNACIONAL", regionTitle: "Tecnología sin fronteras.",
    regionLead: "Desde Brasil, abierta a colaborar remotamente con equipos de América Latina. Comunicación en portugués y español avanzado.",
    regionCountries: ["Brasil", "México", "Argentina", "Uruguay"], regionAction: "Conversemos",
    approach: [["Entender", "Traducir requisitos y objetivos de negocio en una arquitectura clara."], ["Construir", "Desarrollar, integrar y probar soluciones centradas en la experiencia de usuario."], ["Evolucionar", "Coordinar entregas, documentar decisiones y mejorar el producto en equipo."]],
    aboutAreasLabel: "Áreas de trabajo",
    aboutAreas: [
      ["Ingeniería de IA y ciencia de datos", "Desarrollo de soluciones con inteligencia artificial y aprendizaje automático, análisis de datos, visión por computadora y automatización. Aplicaciones orientadas a problemas concretos de negocio."],
      ["Ingeniería de software", "Arquitectura y desarrollo full stack, API, integraciones, pruebas, calidad del código y buenas prácticas de entrega continua."],
      ["Automatización, robótica y sistemas embebidos", "Sistemas inteligentes, integración de software y hardware, telemetría, IoT y optimización de procesos."],
      ["Estrategia de negocios y tecnología", "Gestión de proyectos de TI, requisitos, alcance, cronogramas, indicadores y alineación entre equipos técnicos y necesidades organizacionales."]
    ],
    projectLabel: "02 / PORTAFOLIO DE PRODUCTOS", projectTitle: "Proyectos para explorar",
    projectLead: "Casos de autoría propia de IA aplicada, ingeniería de software, automatización y experiencias digitales. Explora los modelos, las pruebas y las decisiones técnicas de cada proyecto; los datos de demostración son ilustrativos y las limitaciones están documentadas.",
    searchLabel: "Buscar proyectos", searchPlaceholder: "Nombre, tecnología o sector", filters: "Filtrar por área",
    all: "Todos", ai: "Inteligencia artificial", web: "Sitios y contenido", commerce: "Comercio y servicios", systems: "Sistemas y datos", creative: "Diseño y experiencias", count: "proyectos encontrados", countOne: "proyecto encontrado", empty: "No se encontraron proyectos. Prueba con otro término o filtro.", clear: "Limpiar filtros",
    carouselLabel: "Carrusel de proyectos", previous: "Proyectos anteriores", next: "Siguientes proyectos", carouselHint: "Desliza o usa las flechas para explorar", carouselPosition: "Posición en el carrusel", gridView: "Ver todos", carouselView: "Ver carrusel", preview: "PROYECTO DE SOFTWARE", visit: "Abrir proyecto", source: "Código fuente", altSite: "Versión estática", altSource: "Código de la versión estática", demoVideo: "Presentación del proyecto", projectCategory: "Categoría",
    skillsLabel: "03 / TECNOLOGÍAS", skillsTitle: "Herramientas y fundamentos",
    skillsLead: "Tecnologías que utilizo y estudio al construir soluciones de software, datos y automatización.",
    skillGroups: ["Desarrollo front-end", "Desarrollo back-end", "Bases de datos", "Aprendizaje automático e IA", "Ciencia y visualización de datos", "DevOps y MLOps", "Computación estadística"],
    workLabel: "04 / EXPERIENCIA", workTitle: "Tecnología en distintos contextos", workLead: "Áreas de trabajo y desafíos de ingeniería y gestión de proyectos.",
    careerOpen: "Mi trayectoria", careerDetails: "Ver trayectoria completa", careerModalTitle: "Mi trayectoria profesional", careerClose: "Cerrar trayectoria", careerSpan: "2019 — actualidad · 6 etapas de la carrera", careerIntro: "Desde el análisis de datos hasta la arquitectura de soluciones, la inteligencia artificial y el liderazgo técnico. Conoce las experiencias que construyeron mi perfil.", careerEnd: "Ingeniería que conecta personas, negocios y tecnología en América Latina.",
    experienceTitle: "Trayectoria profesional", educationTitle: "Formación e idiomas",
    experience: [
      ["Junio de 2026 – Actualidad", "Analista de Soluciones", "Sigcorp", ["Proyecto UrbanAI", "Lidero el desarrollo de UrbanAI, plataforma de monitoreo urbano con visión por computadora; defino la arquitectura, coordino las entregas y desarrollo funcionalidades con Python y React.", "Desarrollo el procesamiento de video con OpenCV y YOLO para detectar 13 clases de incidencias urbanas; integro EasyOCR y Tesseract para la lectura de matrículas y consultas de irregularidades.", "Implemento reglas de mantenimiento, generación automática de tickets y seguimiento de incidencias desde la interfaz web."]],
      ["Enero de 2025 – Mayo de 2026", "Analista de Soluciones", "Lotus ICT", ["Definí la arquitectura de aplicaciones e integraciones con plataformas externas, considerando escalabilidad, rendimiento y experiencia de usuario.", "Validé requisitos con clientes, prioricé entregas con el equipo de proyectos y participé directamente en el desarrollo Full Stack bajo Scrum y Kanban.", "Documenté decisiones de arquitectura, requisitos y reportes ejecutivos para las partes interesadas."]],
      ["Abril de 2024 – Diciembre de 2024", "Analista de Negocios", "Morning Star", ["En el proyecto YouSub, traduje requisitos en interfaces y endpoints con React, C#/.NET, Python y PostgreSQL.", "Apliqué machine learning al análisis de datos, desarrollé pruebas unitarias y contribuí al flujo de validación y despliegue con Sonar y Jenkins."]],
      ["Septiembre de 2023 – Abril de 2024", "Analista de Desarrollo de Sistemas", "Seconci-Rio", ["Desarrollé APIs para integrar OMIE, MKdata y SOC con SICS, conectando procesos asistenciales y financieros.", "Implementé un sistema de llamado de pacientes con Python, Tesseract OCR, Chromium y Windows Forms (.NET Core). Integré SQL Server y Oracle con Power BI, APIs y automatizaciones operativas.", "Gestioné actualizaciones de MKdata y mantenimiento de bases de datos, incluidas copias de seguridad programadas."]],
      ["Mayo de 2021 – Septiembre de 2023", "Desarrolladora Web / Diseñadora Web", "Tamandaré Technology", ["Desarrollé e implementé una plataforma de comercio electrónico Full Stack con React y Python/Flask y una versión PHP/Laravel, integrando ventas, inventario y procesos financieros.", "Implementé autenticación, gestión de accesos, automatización de campañas, chatbot y modelos de análisis de datos para apoyar la operación."]],
      ["Septiembre de 2019 – Marzo de 2021", "Analista de Datos", "Centro de Ciencias de la Salud — UFRJ", ["Colaboré con equipos de investigación en biología molecular, organizando y procesando datos de laboratorio de múltiples fuentes mediante prácticas de DataOps.", "Identifiqué patrones y variaciones en los datos para apoyar la interpretación de resultados y la investigación de medicamentos."]]
    ],
    education: ["Ingeniería de Prompts · Posgrado en curso · Anhanguera (desde 2026)", "Automatización, Control y Robótica · Posgrado · Anhanguera (2025–2026)", "Ingeniería de Negocios · Posgrado · Anhanguera (2025–2026)", "Inteligencia Artificial y Aprendizaje Automático · Posgrado · Anhanguera (2024–2025)", "Análisis y Desarrollo de Sistemas · Título de tecnóloga · Estácio de Sá (2021–2023)"],
    languageLevels: ["Portugués", "Español avanzado", "Inglés intermedio"],
    workAreas: [
      ["Sistemas empresariales", "Cadena de suministro", "Análisis y desarrollo de sistemas para apoyar procesos, automatización, integración de datos y eficiencia operativa."],
      ["Sector público", "Portales y servicios digitales", "Ingeniería y mantenimiento de interfaces y sistemas digitales, con atención a la accesibilidad, disponibilidad y facilidad de uso."],
      ["Telecomunicaciones", "Automatización de datos y análisis", "Apoyo a la integración, el análisis de indicadores y la coordinación de entregas en contextos empresariales de telecomunicaciones."],
      ["Ingeniería de ITSM", "BMC Helix y flujos empresariales", "Personalización de sistemas de gestión de servicios, automatización de flujos de trabajo y reglas de negocio."],
      ["Integración de sistemas", "Salud y ERP", "Integración de información y sistemas administrativos, con atención a la consistencia e interoperabilidad de los datos."],
      ["Monitoreo de redes", "Portales de monitoreo y análisis", "Experiencias de monitoreo, indicadores y visualización de datos como apoyo a la gestión técnica."]
    ],
    contactLabel: "05 / CONTACTO", contactTitle: "¿Conversamos?", contactLead: "Conversemos sobre desarrollo full stack, inteligencia artificial, arquitectura o liderazgo técnico. Estoy abierta a oportunidades profesionales y proyectos remotos en Brasil y América Latina.",
    formTitle: "Enviar un mensaje", formNote: "El formulario envía un mensaje al contacto profesional. No incluyas contraseñas, documentos ni datos sensibles.",
    name: "Nombre", email: "Correo electrónico", message: "Mensaje", namePlaceholder: "Tu nombre", emailPlaceholder: "nombre@ejemplo.com", messagePlaceholder: "Hola, me gustaría conversar sobre…",
    send: "Enviar mensaje", sending: "Enviando…", success: "Mensaje enviado correctamente.", error: "No fue posible enviar el mensaje. Intenta de nuevo o utiliza el correo electrónico.",
    contactDirect: "Otras formas de contacto", footerLine: "Conectando tecnología y negocios.", rights: "Todos los derechos reservados.", backTop: "Volver al inicio", phone: "Teléfono", instagram: "Instagram", github: "GitHub", linkedin: "LinkedIn"
  }
};

export function readLanguage() {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === "pt" || saved === "es") return saved;
  } catch { /* A blocked storage API must never prevent rendering. */ }
  return typeof navigator !== "undefined" && /^es(?:-|$)/i.test(navigator.language || "") ? "es" : "pt";
}
const Locale = createContext({ language: "pt", t: messages.pt, setLanguage: () => {} });
export function LocaleProvider({ children }) {
  const [language, update] = useState(readLanguage);
  const t = messages[language];
  function setLanguage(value) {
    if (value !== "pt" && value !== "es") return;
    update(value);
    try { window.localStorage.setItem(STORAGE_KEY, value); } catch { /* still use session state */ }
  }
  useEffect(() => {
    document.documentElement.lang = t.lang;
    document.title = t.metaTitle;
    document.querySelector('meta[name="description"]')?.setAttribute("content", t.metaDescription);
  }, [t]);
  return <Locale.Provider value={{ language, t, setLanguage }}>{children}</Locale.Provider>;
}
export function useLocale() { return useContext(Locale); }
