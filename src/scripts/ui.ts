// Mobile menu and the bottom action bar. Everything works as plain links without this script.
const root = document.documentElement;
const toggle = document.querySelector<HTMLButtonElement>("[data-menu-toggle]");
const menu = document.getElementById("menu");

function setMenu(open: boolean): void {
  if (!toggle || !menu) return;
  menu.hidden = !open;
  toggle.setAttribute("aria-expanded", String(open));
  toggle.setAttribute("aria-label", open ? "Закрити меню" : "Відкрити меню");
  root.classList.toggle("menu-open", open);
}

if (toggle && menu) {
  toggle.addEventListener("click", () => setMenu(menu.hidden));
  menu.querySelectorAll("[data-menu-close]").forEach((a) => a.addEventListener("click", () => setMenu(false)));
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !menu.hidden) { setMenu(false); toggle.focus(); }
  });
  window.matchMedia("(min-width: 1200px)").addEventListener("change", (e) => { if (e.matches) setMenu(false); });
}

// Bottom bar: shown after the first screen, hidden while the contacts block is on screen.
const bar = document.querySelector<HTMLElement>("[data-mbar]");
const hero = document.getElementById("top");
const contacts = document.getElementById("kontakty");
const footer = document.querySelector<HTMLElement>(".ftr");
if (bar && hero && contacts && "IntersectionObserver" in window) {
  let pastHero = false;
  let atContacts = false;
  let atFooter = false;
  const update = () => bar.classList.toggle("is-shown", pastHero && !atContacts && !atFooter);
  new IntersectionObserver(([e]) => { pastHero = !e.isIntersecting; update(); }, { threshold: 0 }).observe(hero);
  new IntersectionObserver(([e]) => { atContacts = e.isIntersecting; update(); }, { threshold: 0 }).observe(contacts);
  if (footer) new IntersectionObserver(([e]) => { atFooter = e.isIntersecting; update(); }, { threshold: 0 }).observe(footer);
}
