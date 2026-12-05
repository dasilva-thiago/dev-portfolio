// Builds public/index.html from src/index.template.html.
// Usage: node services-site/tools/build.mjs
//
// Tokens in the template:
//   {{NAV}} / {{SOCIAL}}            nav pill and social icons, copied from cv-site/public/index.html
//   {{icon:name}}                   inline Font Awesome SVG (see ICONS below)
//   {{CTA:variant:label:topic}}     contact button (WhatsApp when WHATSAPP is set, email otherwise)
//   {{SERVICE:art:title:text:price}} service card; `art` names an inline SVG in src/art/
import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { faWhatsapp } from "@fortawesome/free-brands-svg-icons";
import {
  faArrowRight, faChartColumn, faComments, faEnvelope, faFileLines, faFileSignature,
  faRocket, faSchool, faServer, faStore, faTable,
} from "@fortawesome/free-solid-svg-icons";

// Business WhatsApp in international format, digits only (e.g. "5512999999999").
// While empty, every contact button falls back to email, so no fake number is ever published.
const WHATSAPP = "";
const EMAIL = "thiagosilva785@gmail.com";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const ICONS = {
  whatsapp: faWhatsapp, arrow: faArrowRight, chart: faChartColumn, comments: faComments, email: faEnvelope,
  paper: faFileLines, fileSignature: faFileSignature, rocket: faRocket, school: faSchool, server: faServer,
  store: faStore, table: faTable,
};

function icon(name) {
  const def = ICONS[name];
  if (!def) throw new Error(`Unknown icon: ${name}`);
  const [w, h, , , path] = def.icon;
  const d = Array.isArray(path) ? path.join(" ") : path;
  return `<svg class="icon" viewBox="0 0 ${w} ${h}" aria-hidden="true" focusable="false"><path fill="currentColor" d="${d}"/></svg>`;
}

function contactHref(topic) {
  const text = `Olá, Thiago! Vim pelo seu site e quero ${topic}.`;
  return WHATSAPP
    ? `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`
    : `mailto:${EMAIL}?subject=${encodeURIComponent("Pedido de orçamento")}&body=${encodeURIComponent(text)}`;
}

function cta(variant, label, topic) {
  const external = WHATSAPP ? ' target="_blank" rel="noopener noreferrer"' : "";
  const cls = { primary: "btn btn-wa", card: "btn btn-wa btn-small", sticky: "btn btn-wa btn-block" }[variant];
  return `<a class="${cls}" href="${contactHref(topic)}"${external}>${icon(WHATSAPP ? "whatsapp" : "email")} ${label}</a>`;
}

// Service art is inline SVG so it follows the light, dark and high-contrast tokens (classes styled in services.css).
const art = (name) => readFileSync(join(root, "src", "art", `${name}.svg`), "utf8").trim();

function service(name, title, text, price) {
  return `<li class="service">
            ${art(name)}
            <div class="service-body">
              <h3>${title}</h3>
              <p>${text}</p>
              <div class="service-foot">
                <span class="price">a partir de <strong>R$ ${price}</strong></span>
                ${cta("card", "Quero", `um orçamento de: ${title}`)}
              </div>
            </div>
          </li>`;
}

const cv = readFileSync(join(root, "..", "cv-site", "public", "index.html"), "utf8");
const nav = cv.match(/<header class="nav">[\s\S]*?<\/header>/)[0]
  .replace(/\s*<span class="nav-divider" aria-hidden="true"><\/span>\s*<button type="button" class="nav-icon" data-set-lang[\s\S]*?(?=\s*<\/nav>)/, "")
  .replace(/ data-aria-(pt|en|es)="[^"]*"/g, "")
  .replace('aria-label="Idioma"', 'aria-label="Preferências"');
const social = cv.match(/<ul class="social">[\s\S]*?<\/ul>/)[0].replace(/ data-aria-(pt|en|es)="[^"]*"/g, "");

const html = readFileSync(join(root, "src", "index.template.html"), "utf8")
  .replace("{{NAV}}", nav)
  .replace("{{SOCIAL}}", social)
  .replace(/\{\{SERVICE:([^:}]+):([^:}]+):([^:}]+):([^:}]+)\}\}/g, (_, a, b, c, d) => service(a, b, c, d))
  .replace(/\{\{CTA:([^:}]+):([^:}]+):([^:}]+)\}\}/g, (_, a, b, c) => cta(a, b, c))
  .replace(/\{\{icon:([^}]+)\}\}/g, (_, n) => icon(n));

if (html.includes("{{")) throw new Error("Unresolved token in template");
writeFileSync(join(root, "public", "index.html"), html);
console.log(`public/index.html written (${WHATSAPP ? "WhatsApp" : "email fallback"} contact)`);
