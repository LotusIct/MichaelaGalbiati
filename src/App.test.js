import { render, screen, fireEvent, within } from "@testing-library/react";
import App from "./App";
import emailjs from "@emailjs/browser";
import { STORAGE_KEY } from "./i18n";
import { projects, localProject, normalizeSearch } from "./components/projects";

jest.mock("@emailjs/browser", () => ({ sendForm: jest.fn() }));
beforeEach(() => {
  window.localStorage.clear();
  document.documentElement.lang = "pt-BR";
  Object.defineProperty(window.navigator, "language", { configurable: true, value: "pt-BR" });
  emailjs.sendForm.mockReset();
});

test("Portuguese is default and Spanish toggle translates interface, categories and metadata", () => {
  render(<App />);
  expect(screen.getByRole("heading", { name: /Tecnologia com propósito/ })).toBeInTheDocument();
  expect(document.documentElement.lang).toBe("pt-BR");
  fireEvent.click(screen.getByRole("button", { name: "Español" }));
  expect(screen.getByRole("heading", { name: /Tecnología con propósito/ })).toBeInTheDocument();
  expect(screen.getByRole("heading", { name: "Proyectos para explorar" })).toBeInTheDocument();
  expect(screen.getByRole("heading", { name: "Trayectoria profesional" })).toBeInTheDocument();
  expect(screen.getByLabelText("Buscar proyectos")).toBeInTheDocument();
  expect(screen.getByLabelText("Correo electrónico")).toBeInTheDocument();
  expect(document.documentElement.lang).toBe("es");
  expect(document.title).toMatch(/Ingeniería de software/);
  expect(window.localStorage.getItem(STORAGE_KEY)).toBe("es");
  expect(emailjs.sendForm).not.toHaveBeenCalled();
});

test("persisted language and browser locale are respected; keyboard buttons carry pressed state", () => {
  window.localStorage.setItem(STORAGE_KEY, "es");
  const first = render(<App />);
  expect(screen.getByRole("button", { name: "Español" })).toHaveAttribute("aria-pressed", "true");
  fireEvent.click(screen.getByRole("button", { name: "Português" }));
  expect(screen.getByRole("button", { name: "Português" })).toHaveAttribute("aria-pressed", "true");
  first.unmount();
  window.localStorage.clear();
  Object.defineProperty(window.navigator, "language", { configurable: true, value: "es-MX" });
  render(<App />);
  expect(screen.getByRole("heading", { name: /Tecnología con propósito/ })).toBeInTheDocument();
});

test("project filter/search, link preservation and original ICR3 data", () => {
  render(<App />);
  expect(screen.getByText(`${projects.length} projetos encontrados`)).toBeInTheDocument();
  const icr = screen.getByRole("heading", { name: "ICR3" }).closest("article");
  expect(within(icr).getByRole("link")).toHaveAttribute("href", "https://www.icr3.com.br/");
  expect(icr).toHaveTextContent(projects.find(p => p.id === 8).description);
  fireEvent.change(screen.getByLabelText("Buscar projetos"), { target: { value: "marquei" } });
  expect(screen.getByText("1 projeto encontrado")).toBeInTheDocument();
  expect(screen.getByRole("heading", { name: "Marquei" })).toBeInTheDocument();
  expect(screen.queryByRole("heading", { name: "ICR3" })).not.toBeInTheDocument();
  fireEvent.click(screen.getByRole("button", { name: "Español" }));
  expect(screen.getByText("1 proyecto encontrado")).toBeInTheDocument();
  expect(screen.getByLabelText("Buscar proyectos")).toHaveValue("marquei");
  expect(screen.getByRole("link", { name: "Abrir proyecto" })).toHaveAttribute("href", "https://marquei-demo.vercel.app/");
  fireEvent.change(screen.getByLabelText("Buscar proyectos"), { target: { value: "ninguna coincidencia" } });
  expect(screen.getByText(/No se encontraron proyectos/)).toBeInTheDocument();
  fireEvent.click(screen.getByRole("button", { name: "Limpiar filtros" }));
  fireEvent.click(screen.getByRole("button", { name: "Comercio y servicios" }));
  expect(screen.getByRole("heading", { name: "MKStore" })).toBeInTheDocument();
  expect(screen.queryByRole("heading", { name: "mirAI" })).not.toBeInTheDocument();
  expect(normalizeSearch("Tecnología")).toBe("tecnologia");
  projects.forEach(project => {
    const es = localProject(project, "es");
    expect(es.link).toBe(project.link);
    expect(es.code).toBe(project.code);
    expect(es.alternateLink).toBe(project.alternateLink);
  });
});

test("personal project attribution is Michaela Galbiati and old account links are absent", () => {
  render(<App />);
  const cards = document.querySelectorAll(".project-card");
  expect(cards.length).toBe(projects.length);
  for (const card of cards) {
    if (card.dataset.projectId === "8") {
      expect(card.querySelector(".project-authorship")).toBeNull();
    } else {
      expect(card.querySelector(".project-authorship")).toHaveTextContent("Michaela Galbiati");
    }
    for (const link of card.querySelectorAll("a")) {
      expect(link.getAttribute("href")).not.toMatch(/github\.com\/lotusict/i);
    }
  }
});

test("language change preserves active area and single current project data", () => {
  render(<App />);
  fireEvent.click(screen.getByRole("button", { name: "Estratégia de negócios e tecnologia" }));
  expect(screen.getByRole("heading", { name: "Estratégia de negócios e tecnologia" })).toBeInTheDocument();
  fireEvent.click(screen.getByRole("button", { name: "Español" }));
  expect(screen.getByRole("heading", { name: "Estrategia de negocios y tecnología" })).toBeInTheDocument();
  expect(new Set(projects.map(p => p.id)).size).toBe(projects.length);
  expect(document.querySelectorAll("video,audio")).toHaveLength(0);
  expect(emailjs.sendForm).not.toHaveBeenCalled();
});

test("menu opens and closes with anchor navigation", () => {
  render(<App />);
  const toggle = screen.getByRole("button", { name: "Abrir menu" });
  fireEvent.click(toggle);
  expect(toggle).toHaveAttribute("aria-expanded", "true");
  fireEvent.click(within(screen.getByRole("dialog")).getByRole("link", { name: "Sobre" }));
  expect(toggle).toHaveAttribute("aria-expanded", "false");
});

test("contact validates and shows localized status with mocked delivery only", async () => {
  emailjs.sendForm.mockResolvedValue({ status: 200 });
  render(<App />);
  fireEvent.click(screen.getByRole("button", { name: "Español" }));
  fireEvent.change(screen.getByLabelText("Nombre"), { target: { value: "Persona fictícia" } });
  fireEvent.change(screen.getByLabelText("Correo electrónico"), { target: { value: "example@example.invalid" } });
  fireEvent.change(screen.getByLabelText("Mensaje"), { target: { value: "Prueba local simulada" } });
  expect(emailjs.sendForm).not.toHaveBeenCalled();
  fireEvent.submit(screen.getByRole("form", { name: "Enviar un mensaje" }));
  expect(await screen.findByText("Mensaje enviado correctamente.")).toBeInTheDocument();
  expect(emailjs.sendForm).toHaveBeenCalledTimes(1);
  expect(screen.getByLabelText("Mensaje")).toHaveValue("");
  fireEvent.click(screen.getByRole("button", { name: "Português" }));
  expect(screen.getByText("Mensagem enviada com sucesso.")).toBeInTheDocument();
});

test("Sigcorp experience matches the supplied CV in both languages", () => {
  render(<App />);
  expect(screen.getByText("Sigcorp")).toBeInTheDocument();
  expect(screen.getByText("Junho/2026 até presente momento")).toBeInTheDocument();
  fireEvent.click(screen.getByRole("button", {name:"Ver trajetória completa"}));
  expect(within(screen.getByRole("dialog")).getByText("Projeto UrbanAI — Plataforma de monitoramento urbano com visão computacional")).toBeInTheDocument();
  fireEvent.click(screen.getByRole("button", {name:"Fechar trajetória"}));
  expect(screen.queryByRole("heading", { name: "Gerente de projetos de TI" })).not.toBeInTheDocument();
  fireEvent.click(screen.getByRole("button", { name: "Español" }));
  expect(screen.getByText("Junio de 2026 – Actualidad")).toBeInTheDocument();
  fireEvent.click(screen.getByRole("button", {name:"Ver trayectoria completa"}));
  expect(within(screen.getByRole("dialog")).getByText("Proyecto UrbanAI")).toBeInTheDocument();
  expect(screen.queryByRole("heading", { name: "Gerente de proyectos de TI" })).not.toBeInTheDocument();
});

test("horizontal carousel is accessible, navigates, filters and supports grid view", () => {
  render(<App />);
  expect(document.querySelectorAll("img")).toHaveLength(1);
  const track = screen.getByRole("region", { name: "Carrossel de projetos" });
  Object.defineProperties(track,{clientWidth:{value:320, configurable:true},scrollWidth:{value:320 * projects.length, configurable:true}});
  Array.from(track.children).forEach((card,i)=>Object.defineProperty(card,"offsetLeft",{value:i*320,configurable:true}));
  track.scrollTo = jest.fn(({left}) => { track.scrollLeft=left; fireEvent.scroll(track); });
  fireEvent.scroll(track);
  expect(screen.getByRole("button",{name:"Projetos anteriores"})).toBeDisabled();
  fireEvent.click(screen.getByRole("button",{name:"Próximos projetos"}));
  expect(track.scrollLeft).toBe(320);
  fireEvent.keyDown(track,{key:"ArrowRight"});
  expect(track.scrollLeft).toBe(640);
  fireEvent.click(screen.getByRole("button",{name:"Projetos anteriores"}));
  expect(track.scrollLeft).toBe(320);
  fireEvent.click(screen.getByRole("button",{name:"Ver todos"}));
  expect(screen.queryByRole("region",{name:"Carrossel de projetos"})).not.toBeInTheDocument();
  expect(screen.getByRole("heading",{name:"MStar"})).toBeInTheDocument();
  fireEvent.click(screen.getByRole("button",{name:"Ver carrossel"}));
  expect(screen.getByRole("region",{name:"Carrossel de projetos"})).toBeInTheDocument();
  fireEvent.change(screen.getByLabelText("Buscar projetos"),{target:{value:"MStar"}});
  expect(screen.getByText("1 projeto encontrado")).toBeInTheDocument();
  expect(screen.queryByRole("button",{name:"Próximos projetos"})).not.toBeInTheDocument();
  fireEvent.click(screen.getByRole("button",{name:"Español"}));
  expect(screen.getByText("Uruguay",{exact:true})).toBeInTheDocument();
  expect(screen.getByRole("heading",{name:"Tecnología sin fronteras."})).toBeInTheDocument();
});

test("full career opens in accessible modal, shows all six positions and closes by Escape", () => {
  render(<App />);
  const trigger=screen.getByRole("button", {name:"Minha trajetória"});
  trigger.focus();
  fireEvent.click(trigger);
  const modal=screen.getByRole("dialog",{name:"Minha trajetória profissional"});
  expect(within(modal).getByText("Morning Star")).toBeInTheDocument();
  expect(within(modal).getByText("Seconci-Rio")).toBeInTheDocument();
  expect(within(modal).getByText("Tamandaré Technology")).toBeInTheDocument();
  expect(within(modal).getByText("Centro de Ciências da Saúde — UFRJ")).toBeInTheDocument();
  expect(within(modal).getByText(/Engenharia de Prompt/)).toBeInTheDocument();
  expect(document.body.style.overflow).toBe("hidden");
  fireEvent.keyDown(modal, {key:"Escape"});
  expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  expect(document.body.style.overflow).toBe("");
  expect(trigger).toHaveFocus();
});

test("mobile drawer supports focus, Escape, scroll lock and Spanish close", () => {
  render(<App />);
  const toggle = screen.getByRole("button", { name: "Abrir menu" });
  fireEvent.click(toggle);
  const dialog = screen.getByRole("dialog");
  expect(document.body.style.overflow).toBe("hidden");
  expect(within(dialog).getByRole("button", {name:"Fechar menu"})).toHaveFocus();
  fireEvent.keyDown(dialog,{key:"Escape"});
  expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  expect(document.body.style.overflow).toBe("");
  expect(toggle).toHaveFocus();
  fireEvent.click(screen.getByRole("button",{name:"Español"}));
  fireEvent.click(screen.getByRole("button",{name:"Abrir menú"}));
  fireEvent.click(within(screen.getByRole("dialog")).getByRole("button",{name:"Cerrar menú"}));
  expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
});

test("AI filter and removed project entries remain correct in PT/ES", () => {
  render(<App />);
  expect(projects.slice(0,3).map(project=>project.title)).toEqual(["DocuSense","OpsPulse AI","PromptBench"]);
  for (const name of ["YunWei","Hugo","MG Lab"]) expect(screen.queryByRole("heading",{name})).not.toBeInTheDocument();
  fireEvent.click(screen.getByRole("button",{name:"Inteligência artificial"}));
  expect(screen.getByRole("heading",{name:"mirAI"})).toBeInTheDocument();
  for (const name of ["DocuSense","OpsPulse AI","PromptBench"]) expect(screen.getByRole("heading",{name})).toBeInTheDocument();
  expect(screen.queryByRole("heading",{name:"Marquei"})).not.toBeInTheDocument();
  fireEvent.click(screen.getByRole("button",{name:"Español"}));
  expect(screen.getByRole("button",{name:"Inteligencia artificial"})).toHaveAttribute("aria-pressed","true");
  expect(screen.getByRole("heading",{name:"mirAI"})).toBeInTheDocument();
});
