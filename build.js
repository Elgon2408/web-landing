// Собирает /, /ru/, /en/ и страницы политики. Запуск: node build.js
// Шаблон — сам index.html: правьте разметку в нём, тексты — в i18n.js и privacy.js.
const fs = require("fs"), assert = require("assert");
process.chdir(__dirname);
globalThis.window = {};
require("./data.js"); require("./i18n.js");
const D = window.DATA, T = window.I18N, P = require("./privacy.js");

const SITE = "https://arkstom.kz";
const LANGS = { kk: "/", ru: "/ru/", en: "/en/" };
const LABEL = { kk: "ҚАЗ", ru: "РУС", en: "ENG" };
const OG_LOCALE = { kk: "kk_KZ", ru: "ru_RU", en: "en_US" };
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

for (const l in LANGS) assert.deepStrictEqual(Object.keys(T[l]).sort(), Object.keys(T.kk).sort(), `i18n.js: набор ключей ${l} отличается от kk`);
const text = (l, key) => { assert(T[l][key], `i18n.js: нет ${l}.${key}`); return esc(T[l][key]); };

// GitHub Pages не отдаёт свои заголовки, поэтому CSP и referrer заданы через meta (frame-ancestors и HSTS так не работают).
const CSP = "default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src https://fonts.gstatic.com; img-src 'self' data:; frame-src https://widgets.2gis.com; object-src 'none'; base-uri 'none'; form-action 'self'";

const head = (l, sub, title, desc) => `<!--head--><title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<meta http-equiv="Content-Security-Policy" content="${CSP}">
<meta name="referrer" content="strict-origin-when-cross-origin">
<meta name="theme-color" content="#0b1f2a">
<link rel="canonical" href="${SITE}${LANGS[l]}${sub}">
${Object.entries(LANGS).map(([k, p]) => `<link rel="alternate" hreflang="${k}" href="${SITE}${p}${sub}">`).join("\n")}
<link rel="alternate" hreflang="x-default" href="${SITE}/${sub}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="ArkStom">
<meta property="og:locale" content="${OG_LOCALE[l]}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${SITE}${LANGS[l]}${sub}">
<meta property="og:image" content="${SITE}/img/og.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap" rel="stylesheet">
<link rel="stylesheet" href="/styles.css"><!--/head-->`;

const langNav = (l, sub) => `<nav class="lang" aria-label="Language">${Object.entries(LANGS).map(([k, p]) =>
  `<a href="${p}${sub}" hreflang="${k}" lang="${k}"${k === l ? ' aria-current="page"' : ""}>${LABEL[k]}</a>`).join("")}</nav>`;

const tpl = fs.readFileSync("index.html", "utf8");
const logo = tpl.match(/<a href="#top" class="logo">[\s\S]*?<\/a>/)[0];

const page = l => tpl
  .replace(/<html lang="\w+">/, `<html lang="${l}">`)
  .replace(/<!--head-->[\s\S]*<!--\/head-->/, () => head(l, "", T[l]["meta.title"], T[l]["meta.desc"]))
  .replace(/<nav class="lang"[\s\S]*?<\/nav>/, () => langNav(l, ""))
  .replace(/data-privacy href="[^"]*"/g, `data-privacy href="${LANGS[l]}privacy/"`)
  .replace(/data-img="(\w+)" src="[^"]*" alt="[^"]*"/g, (_, k) => {
    assert(fs.existsSync(`img/${k}.webp`), `нет файла img/${k}.webp`);
    return `data-img="${k}" src="/img/${k}.webp" alt="${text(l, "alt." + k)}"`;
  })
  .replace(/(data-i18n="([^"]+)"[^>]*>)[^<]*/g, (_, tag, k) => tag + text(l, k))
  .replace(/data-i18n-ph="([^"]+)"(?: placeholder="[^"]*")?/g, (_, k) => `data-i18n-ph="${k}" placeholder="${text(l, k)}"`);

const block = b => Array.isArray(b) ? `<ul>${b.map(i => `<li>${esc(i)}</li>`).join("")}</ul>`
  : `<p>${esc(b).replace("{phone}", `<a href="tel:+${D.whatsapp}">${D.phone}</a>`)}</p>`;

const privacy = l => {
  const p = P[l];
  const legal = `\n<p>${esc(D.legal.name[l])}, ${p.bin} ${esc(D.legal.bin)}</p>`;
  return `<!DOCTYPE html>
<html lang="${l}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
${head(l, "privacy/", `${p.title} — ArkStom`, p.intro)}
</head>
<body>
<header class="nav nav--solid"><div class="wrap nav__in">${logo.replace("#top", LANGS[l])}<span style="margin-left:auto"></span>${langNav(l, "privacy/")}</div></header>
<main class="wrap doc">
<a href="${LANGS[l]}">${p.back}</a>
<h1>${esc(p.title)}</h1>
<p>${esc(p.updated)}</p>
<p>${esc(p.intro)}</p>
${p.sections.map(([h, blocks], i) => `<h2>${esc(h)}</h2>\n${blocks.map(block).join("\n")}${i === 0 ? legal : ""}`).join("\n")}
</main>
<footer class="foot"><div class="wrap foot__in"><span>© ArkStom · ${text(l, "foot.tag")}</span></div></footer>
</body>
</html>
`;
};

// Сначала собираем всё, потом пишем: ошибка в текстах не оставит сайт наполовину обновлённым.
const out = Object.keys(LANGS).flatMap(l => [[`.${LANGS[l]}`, page(l)], [`.${LANGS[l]}privacy/`, privacy(l)]]);
for (const [dir, html] of out) { fs.mkdirSync(dir, { recursive: true }); fs.writeFileSync(dir + "index.html", html); }
console.log(`Готово: ${out.length} страниц`);
