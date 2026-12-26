"""Local-only browser acceptance checks; the contact form is never submitted."""
import os
from pathlib import Path
from playwright.sync_api import sync_playwright, expect

BASE = os.environ.get("BASE_URL", "http://127.0.0.1:8796/")
BIN = os.environ.get("CHROMIUM_PATH")
OUT = Path(os.environ.get("SCREENSHOT_DIR", "../screenshots"))
OUT.mkdir(parents=True, exist_ok=True)
with sync_playwright() as p:
    kwargs = {"headless": True, "args": ["--no-sandbox", "--disable-dev-shm-usage", "--disable-gpu"]}
    if BIN: kwargs["executable_path"] = BIN
    browser = p.chromium.launch(**kwargs)
    checks = 0
    for width in [1440, 1024, 768, 375, 320]:
        context = browser.new_context(viewport={"width": width, "height": 900}, locale="pt-BR", reduced_motion="reduce")
        page = context.new_page()
        errors, external = [], []
        page.on("pageerror", lambda err: errors.append(str(err)))
        page.on("request", lambda req: external.append(req.url) if not req.url.startswith(BASE) and not req.url.startswith("data:") else None)
        page.goto(BASE)
        expect(page.get_by_role("heading", name="Tecnologia com propósito. Do problema à solução.")).to_be_visible()
        assert page.evaluate("document.documentElement.scrollWidth <= window.innerWidth"), ("PT", width)
        assert page.locator("html").get_attribute("lang") == "pt-BR"
        expect(page.get_by_role("button", name="Português")).to_have_attribute("aria-pressed", "true")
        assert page.locator("img").count() == 1
        assert page.evaluate("Array.from(document.images).every(img => !img.complete || img.naturalWidth > 0)")
        assert page.locator("video,audio").count() == 0
        if width in [1440, 375]:
            page.screenshot(path=str(OUT / f"home-pt-{width}.png"), full_page=False, animations="disabled")
        page.get_by_role("button", name="Español").focus()
        page.keyboard.press("Enter")
        expect(page.get_by_role("heading", name="Tecnología con propósito. Del problema a la solución.")).to_be_visible()
        expect(page.get_by_role("heading", name="Proyectos para explorar")).to_be_visible()
        assert page.locator("html").get_attribute("lang") == "es"
        assert "Ingeniería de software" in page.title()
        assert page.evaluate("document.documentElement.scrollWidth <= window.innerWidth"), ("ES", width)
        if width in [1440, 375]:
            page.screenshot(path=str(OUT / f"home-es-{width}.png"), full_page=False, animations="disabled")
        page.get_by_role("link", name="Explorar proyectos").click()
        expect(page.get_by_role("heading", name="Proyectos para explorar")).to_be_visible()
        total = page.locator("article[data-project-id]").count()
        assert total >= 15
        expect(page.get_by_text(f"{total} proyectos encontrados")).to_be_visible()
        expect(page.locator('[data-project-id="8"] a')).to_have_attribute("href", "https://www.icr3.com.br/")
        if width in [1440, 375]:
            page.screenshot(path=str(OUT / f"projects-es-{width}.png"), full_page=False, animations="disabled")
        page.get_by_label("Buscar proyectos").fill("Marquei")
        expect(page.get_by_text("1 proyecto encontrado")).to_be_visible()
        expect(page.get_by_role("heading", name="Marquei")).to_be_visible()
        page.get_by_label("Buscar proyectos").fill("zzzzzz")
        expect(page.get_by_text("No se encontraron proyectos.", exact=False)).to_be_visible()
        page.get_by_role("button", name="Limpiar filtros").click()
        page.get_by_role("button", name="Comercio y servicios").click()
        expect(page.get_by_role("heading", name="MKStore")).to_be_visible()
        assert page.get_by_role("heading", name="Mirai — Empresa de IA").count() == 0
        page.get_by_role("button", name="Todos").click()
        page.reload()
        expect(page.get_by_role("heading", name="Proyectos para explorar")).to_be_visible()
        assert page.locator("html").get_attribute("lang") == "es"
        if width <= 1020:
            page.get_by_role("button", name="Abrir menú").click()
            expect(page.get_by_role("navigation").get_by_role("link", name="Contacto")).to_be_visible()
            page.get_by_role("navigation").get_by_role("link", name="Contacto").click()
            expect(page.get_by_role("button", name="Abrir menú")).to_have_attribute("aria-expanded", "false")
        else:
            page.get_by_role("navigation").get_by_role("link", name="Contacto").click()
        expect(page.get_by_role("heading", name="¿Conversamos?")).to_be_visible()
        expect(page.get_by_label("Correo electrónico")).to_be_visible()
        if width in [1440, 375]:
            page.screenshot(path=str(OUT / f"contact-es-{width}.png"), full_page=False, animations="disabled")
        expect(page.get_by_role("link", name="michaela.galbiati@gmail.com")).to_have_attribute("href", "mailto:michaela.galbiati@gmail.com")
        page.get_by_role("button", name="Português").click()
        expect(page.get_by_role("heading", name="Vamos conversar?")).to_be_visible()
        assert page.locator("html").get_attribute("lang") == "pt-BR"
        assert not errors, errors
        assert not external, external
        checks += 10
        context.close()
    context = browser.new_context(locale="es-UY")
    page = context.new_page()
    page.goto(BASE)
    expect(page.get_by_role("heading", name="Tecnología con propósito. Del problema a la solución.")).to_be_visible()
    context.close()
    browser.close()
    print(f"PASS: {checks} responsive interaction groups across 5 viewports; Spanish browser default, no external requests or media, no contact submission.")
