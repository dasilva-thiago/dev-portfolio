// Builds the services page in three languages from src/index.template.html and src/i18n/*.json:
//   public/index.html (pt, served at /), public/en/index.html (/en) and public/es/index.html (/es).
// Usage: node services-site/tools/build.mjs
//
// Tokens in the template:
//   {{t:path.to.key}}             text from the page's locale file (HTML-escaped)
//   {{NAV}} / {{SOCIAL}}          nav pill and social icons from cv-site/public/index.html, localized, plus a language menu
//   {{icon:name}}                 inline Font Awesome SVG (see ICONS below)
//   {{CTA:variant:labelKey:topic}} contact button (WhatsApp when WHATSAPP is set, email otherwise)
//   {{SERVICE:name}}              service card: inline SVG from src/art/<name>.svg ({{a:key}} = locale `art` text)
//   {{LOCALE}} {{URL}} {{PORTFOLIO}} {{ALTERNATES}}  per-locale paths and hreflang links
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { faWhatsapp } from "@fortawesome/free-brands-svg-icons";
import {
  faArrowRight, faChartColumn, faComments, faEnvelope, faFileLines, faFileSignature,
  faRocket, faSchool, faServer, faStore, faTable, faHouse, faBriefcase, faCode, faRoute, faCircleQuestion, faUser,
} from "@fortawesome/free-solid-svg-icons";


// Business WhatsApp in international format, digits only (e.g. "5512999999999").
// While empty, every contact button falls back to email, so no fake number is ever published.
const WHATSAPP = "";
const EMAIL = "thiagosilva785@gmail.com";
const SITE = "https://services.dasilva-thiago.dev";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
// pt is the main audience, so it owns "/".
const LOCALES = {
  pt: { path: "/", file: "index.html", hreflang: "pt-BR", name: "Português", flag: "br", portfolio: "https://www.dasilva-thiago.dev/pt" },
  en: { path: "/en", file: "en/index.html", hreflang: "en", name: "English", flag: "us", portfolio: "https://www.dasilva-thiago.dev" },
  es: { path: "/es", file: "es/index.html", hreflang: "es", name: "Español", flag: "es", portfolio: "https://www.dasilva-thiago.dev/es" },
};

const ICONS = {
  whatsapp: faWhatsapp, arrow: faArrowRight, chart: faChartColumn, comments: faComments, email: faEnvelope,
  paper: faFileLines, fileSignature: faFileSignature, rocket: faRocket, school: faSchool, server: faServer,
  store: faStore, table: faTable, house: faHouse, briefcase: faBriefcase, code: faCode, route: faRoute,
  question: faCircleQuestion, user: faUser,
};

// Page sections in the nav, in reading order: [anchor, locale key under `nav`, icon].
const SECTIONS = [
  ["#inicio", "top", "house"],
  ["#servicos", "services", "briefcase"],
  ["#projetos", "projects", "code"],
  ["#como-funciona", "steps", "route"],
  ["#duvidas", "faq", "question"],
  ["#contato", "contact", "email"],
];

function icon(name) {
  const def = ICONS[name];
  if (!def) throw new Error(`Unknown icon: ${name}`);
  const [w, h, , , path] = def.icon;
  const d = Array.isArray(path) ? path.join(" ") : path;
  return `<svg class="icon" viewBox="0 0 ${w} ${h}" aria-hidden="true" focusable="false"><path fill="currentColor" d="${d}"/></svg>`;
}

const escape = (value) =>
  String(value).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

function lookup(dict, path) {
  const value = path.split(".").reduce((node, key) => (node == null ? undefined : node[key]), dict);
  if (typeof value !== "string") throw new Error(`Missing text: ${path}`);
  return value;
}

const cv = readFileSync(join(root, "..", "cv-site", "public", "index.html"), "utf8");
const art = (name) => readFileSync(join(root, "src", "art", `${name}.svg`), "utf8").trim();

function build(locale) {
  const dict = JSON.parse(readFileSync(join(root, "src", "i18n", `${locale}.json`), "utf8"));
  const meta = LOCALES[locale];
  const t = (path) => escape(lookup(dict, path));

  const contactHref = (topic) => {
    const text = dict.contact.greeting.replace("{topic}", topic);
    return WHATSAPP
      ? `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`
      : `mailto:${EMAIL}?subject=${encodeURIComponent(dict.contact.subject)}&body=${encodeURIComponent(text)}`;
  };

  const cta = (variant, label, topic) => {
    const external = WHATSAPP ? ' target="_blank" rel="noopener noreferrer"' : "";
    const cls = { primary: "btn btn-wa", card: "btn btn-wa btn-small", sticky: "btn btn-wa btn-block" }[variant];
    return `<a class="${cls}" href="${escape(contactHref(topic))}"${external}>${icon(WHATSAPP ? "whatsapp" : "email")} ${escape(label)}</a>`;
  };

  const service = (name) => {
    const item = dict.services.items[name];
    if (!item) throw new Error(`Missing service: ${name}`);
    const svg = art(name).replace(/\{\{a:([^}]+)\}\}/g, (_, key) => t(`art.${key}`));
    return `<li class="service">
            ${svg}
            <div class="service-body">
              <h3>${escape(item.title)}</h3>
              <p>${escape(item.text)}</p>
              <div class="service-foot">
                <span class="price">${t("services.priceFrom")} <strong>${escape(t("services.currency"))} ${escape(item.price)}</strong></span>
                ${cta("card", dict.services.want, dict.contact.topicService.replace("{title}", item.title))}
              </div>
            </div>
          </li>`;
  };

  // Same navigation as the portfolio: a pill of section icons, theme toggles, portfolio/resume and languages on wide
  // screens; a hamburger that opens an ink-blue panel on phones. The theme buttons (sun/moon) come from cv-site.
  const localize = (markup) =>
    markup
      .replace(/aria-label="[^"]*"((?:\s+data-aria-(?:pt|en|es)="[^"]*")+)/g, (_, attrs) => {
        const label = attrs.match(new RegExp(`data-aria-${locale}="([^"]*)"`))?.[1];
        return `aria-label="${label}"`;
      })
      .replace(/ data-aria-(pt|en|es)="[^"]*"/g, "")
      .replace("https://www.dasilva-thiago.dev/pt", meta.portfolio);
  const cvNav = localize(cv.match(/<header class="nav">[\s\S]*?<\/header>/)[0]);
  const darkToggle = cvNav.match(/<button type="button" class="nav-icon theme-toggle" data-toggle="dark"[\s\S]*?<\/button>/)[0];
  const contrastToggle = cvNav.match(/<button type="button" class="nav-icon" data-toggle="contrast"[\s\S]*?<\/button>/)[0];
  const cvUrl = `https://cv.dasilva-thiago.dev/${locale}`;
  const flags = (cls) =>
    Object.entries(LOCALES)
      .map(([code, l]) =>
        `<a class="${cls}" href="${l.path}" hreflang="${l.hreflang}" lang="${l.hreflang}" data-lang-link="${code}" aria-label="${l.name}"${code === locale ? ' aria-current="page"' : ""}><img class="flag" src="/assets/flags/${l.flag}.svg" alt="" width="20" height="15"></a>`)
      .join(" ");
  const divider = '<span class="nav-divider" aria-hidden="true"></span>';
  const nav = `<div class="nav-zone" aria-hidden="true"></div>
    <header class="nav">
      <nav class="nav-pill" aria-label="${t("nav.label")}">
          ${SECTIONS.map(([href, key, name]) => `<a class="nav-icon" href="${href}" aria-label="${t(`nav.${key}`)}">${icon(name)}</a>`).join(" ")}
          ${divider}
          ${darkToggle}
          ${contrastToggle}
          ${divider}
          <a class="nav-icon" href="${meta.portfolio}" aria-label="${t("nav.portfolio")}">${icon("user")}</a>
          <a class="nav-icon" href="${cvUrl}" aria-label="${t("nav.cv")}">${icon("paper")}</a>
          ${divider}
          ${flags("nav-icon")}
      </nav>
    </header>`;
  const menu = `<button type="button" class="menu-btn" id="menu-btn" aria-label="${t("nav.menu")}" aria-controls="menu" aria-expanded="false"><span class="menu-bars"><span class="hamburger-inner"></span></span></button>
    <div class="menu" id="menu" inert>
      <div class="menu-panel tone-blue" data-drawer>
        <div class="menu-links">
          ${SECTIONS.map(([href, key]) => `<a class="menu-link" href="${href}"><span>${t(`nav.${key}`)}</span>${icon("arrow")}</a>`).join(" ")}
        </div>
        <div class="menu-foot">
          ${cta("sticky", dict.hero.cta, dict.contact.topic)}
          <div class="menu-row"><span class="menu-label">${t("nav.theme")}</span><div class="menu-group">${darkToggle.replace('class="nav-icon theme-toggle"', 'class="menu-icon theme-toggle"')}${contrastToggle.replace('class="nav-icon"', 'class="menu-icon"')}</div></div>
          <div class="menu-row"><span class="menu-label">${t("nav.language")}</span><div class="menu-group">${flags("menu-icon")}</div></div>
          <p class="menu-more"><a href="${meta.portfolio}">${t("nav.portfolio")}</a> · <a href="${cvUrl}">${t("nav.cv")}</a></p>
        </div>
      </div>
    </div>`;
  const social = localize(cv.match(/<ul class="social">[\s\S]*?<\/ul>/)[0]);

  const alternates = [
    ...Object.values(LOCALES).map((l) => `<link rel="alternate" hreflang="${l.hreflang}" href="${SITE}${l.path}">`),
    `<link rel="alternate" hreflang="x-default" href="${SITE}/">`,
  ].join("\n    ");

  const html = readFileSync(join(root, "src", "index.template.html"), "utf8")
    .replace("{{NAV}}", nav)
    .replace("{{MENU}}", menu)
    .replace("{{SOCIAL}}", social)
    .replace("{{ALTERNATES}}", alternates)
    .replace(/\{\{SERVICE:([^}]+)\}\}/g, (_, name) => service(name))
    .replace(/\{\{CTA:([^:}]+):([^:}]+):([^:}]+)\}\}/g, (_, variant, labelKey, topicKey) =>
      cta(variant, lookup(dict, labelKey), lookup(dict.contact, topicKey)))
    .replace(/\{\{icon:([^}]+)\}\}/g, (_, name) => icon(name))
    .replace(/\{\{t:([^}]+)\}\}/g, (_, path) => t(path))
    .replaceAll("{{LOCALE}}", locale)
    .replaceAll("{{URL}}", `${SITE}${meta.path}`)
    .replaceAll("{{PORTFOLIO}}", meta.portfolio);

  if (html.includes("{{")) throw new Error(`Unresolved token in ${locale}: ${html.match(/\{\{[^}]*\}\}/)[0]}`);
  mkdirSync(dirname(join(root, "public", meta.file)), { recursive: true });
  writeFileSync(join(root, "public", meta.file), html);
  return meta.file;
}

const files = Object.keys(LOCALES).map(build);
console.log(`${files.join(", ")} written (${WHATSAPP ? "WhatsApp" : "email fallback"} contact)`);
