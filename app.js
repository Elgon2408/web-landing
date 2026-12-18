const D = window.DATA;

const T = window.I18N;

const LOCALE = { ru: "ru-RU", kk: "kk-KZ", en: "en-GB" };
const lang = document.documentElement.lang; // each language has its own URL, see build.js
let cat = 0, topic = 0;
const $ = s => document.querySelector(s), $$ = s => document.querySelectorAll(s);
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------- static bindings ---------- */
$$("[data-gallery-link]").forEach(a => a.href = D.galleryUrl);
$("#gallery-grid").insertAdjacentHTML("beforeend", D.gallery.map((k, i) =>
  `<button class="gal reveal" style="--d:${(i % 4) * .06}s" data-lb="${i}"><img src="/img/${k}.webp" alt="${esc(T[lang]["alt." + k])}" loading="lazy"></button>`).join(""));
$$("[data-gis]").forEach(a => a.href = D.gisUrl);
$$("[data-gis-reviews]").forEach(a => a.href = D.gisReviewsUrl);
$$("[data-phone]").forEach(a => { a.href = "tel:+" + D.whatsapp; a.textContent = D.phone; });
$$("[data-phone-icon]").forEach(a => a.href = "tel:+" + D.whatsapp);

// Mobile → wa.me (app); desktop → WhatsApp Web
const waLink = (text = "") => (matchMedia("(pointer: coarse)").matches
  ? `https://wa.me/${D.whatsapp}?text=` : `https://web.whatsapp.com/send?phone=${D.whatsapp}&text=`) + encodeURIComponent(text);
$$("[data-wa]").forEach(a => a.href = waLink());

$("#brands").innerHTML = [...D.brands, ...D.brands].map(b => `<span>${esc(b)}</span>`).join("");
$("#trustAvas").innerHTML = D.reviews.slice(0, 4).map(r => `<span>${esc(r.author[0])}</span>`).join("");

/* ---------- open-now status (Astana time) ---------- */
function openStatus() {
  const now = new Date(new Date().toLocaleString("en-US", { timeZone: "Asia/Almaty" }));
  const hm = now.toTimeString().slice(0, 5);
  const { open, close, days } = D.hours;
  const isOpen = days.includes(now.getDay()) && hm >= open && hm < close;
  $$("[data-open-status]").forEach(e => {
    e.textContent = T[lang][isOpen ? "open.now" : "open.closed"].replace("{c}", close).replace("{o}", open);
    e.parentElement.classList.toggle("is-closed", !isOpen);
  });
}

/* ---------- renderers ---------- */
function splitTitle() {
  const h = $(".split");
  h.innerHTML = T[lang]["hero.title"].split(" ").map((w, i) => `<span class="w"><span style="--i:${i}">${esc(w)}</span></span>`).join(" ");
}

function renderReviews() {
  const KK = ["қаңтар", "ақпан", "наурыз", "сәуір", "мамыр", "маусым", "шілде", "тамыз", "қыркүйек", "қазан", "қараша", "желтоқсан"];
  // Chrome has no Kazakh month names in Intl ("2026 M10 29"), so kk is formatted by hand
  const fmt = lang === "kk" ? { format: d => `${d.getFullYear()} ж. ${d.getDate()} ${KK[d.getMonth()]}` }
    : new Intl.DateTimeFormat(LOCALE[lang], { day: "numeric", month: "long", year: "numeric" });
  const card = r => `<figure class="rev"><div class="stars">★★★★★</div><blockquote>${esc(r.text)}</blockquote>
    <figcaption><span class="ava">${esc(r.author[0])}</span><b>${esc(r.author)}</b><span>${fmt.format(new Date(r.date))} · ${T[lang]["rev.src"]}</span></figcaption></figure>`;
  const half = Math.ceil(D.reviews.length / 2);
  // each row duplicated for a seamless loop
  [[$("#revA"), D.reviews.slice(0, half)], [$("#revB"), D.reviews.slice(half)]].forEach(([el, list]) => {
    const html = list.map(card).join("");
    el.innerHTML = html + `<div class="dup" aria-hidden="true">${html}</div>`;
  });
  $("#tags").innerHTML = T[lang]["rev.tags"].map(t => `<span>${esc(t)}</span>`).join("");
}

function renderPrices() {
  const q = $("#priceSearch").value.trim().toLowerCase();
  $("#priceTabs").innerHTML = D.prices.map((c, i) =>
    `<button role="tab" aria-selected="${!q && i === cat}" data-cat="${i}">${esc(c.cat[lang])}<small>${c.items.length}</small></button>`).join("");
  const items = q
    ? D.prices.flatMap(c => c.items).filter(it => [it.kk, it.ru, it.en].some(s => s.toLowerCase().includes(q)))
    : D.prices[cat].items;
  const nf = new Intl.NumberFormat("ru-RU");
  $("#priceList").innerHTML = items.length ? items.map((it, i) => `
    <li style="--i:${i}"><span>${esc(it[lang])}</span><i></i>${it.price != null
      ? `<b>${T[lang]["pr.from"].replace("{p}", nf.format(it.price))}</b>`
      : `<a class="ask" target="_blank" rel="noopener" href="${waLink(T[lang]["pr.askMsg"] + " " + it[lang] + "?")}">${T[lang]["pr.ask"]}<svg width="14" height="14" viewBox="0 0 24 24"><use href="#wa"/></svg></a>`}</li>`).join("")
    : `<li class="empty">${T[lang]["pr.empty"]}</li>`;
}

function renderTopics() {
  $("#topicChips").innerHTML = T[lang]["con.topics"].map((t, i) =>
    `<button type="button" role="radio" aria-checked="${i === topic}" data-topic="${i}">${esc(t)}</button>`).join("");
}

function buildMessage() {
  const f = $("#waForm"), t = T[lang];
  const name = f.name.value.trim(), msg = f.msg.value.trim();
  return [name ? `${t["con.hello"]} ${name}.` : t["con.hello"].split("!")[0] + "!", `${t["con.q"]}: ${t["con.topics"][topic]}`, msg].filter(Boolean).join("\n");
}
const updatePreview = () => $("#preview").textContent = buildMessage();

/* ---------- events ---------- */
$("#priceTabs").addEventListener("click", e => {
  const b = e.target.closest("[data-cat]");
  if (b) { cat = +b.dataset.cat; $("#priceSearch").value = ""; renderPrices(); }
});
$("#priceSearch").addEventListener("input", renderPrices);
$$("[data-cat-link]").forEach(a => a.addEventListener("click", () => { cat = +a.dataset.catLink; $("#priceSearch").value = ""; renderPrices(); }));
$("#topicChips").addEventListener("click", e => {
  const b = e.target.closest("[data-topic]");
  if (b) { topic = +b.dataset.topic; renderTopics(); updatePreview(); }
});
$("#waForm").addEventListener("input", updatePreview);
$("#waForm").addEventListener("submit", e => { e.preventDefault(); window.open(waLink(buildMessage()), "_blank", "noopener"); });

const burger = $("#burger");
burger.addEventListener("click", () => {
  const open = document.body.classList.toggle("menu-open");
  burger.setAttribute("aria-expanded", open);
});
$("#menu").addEventListener("click", e => e.target.closest("a") && document.body.classList.remove("menu-open"));

/* ---------- lightbox ---------- */
const lb = $("#lightbox");
let lbI = 0;
const lbShow = i => { lbI = (i + D.gallery.length) % D.gallery.length; const k = D.gallery[lbI], img = lb.querySelector("img"); img.src = `/img/${k}.webp`; img.alt = T[lang]["alt." + k]; };
$("#gallery-grid").addEventListener("click", e => {
  const b = e.target.closest("[data-lb]");
  if (b) { lbShow(+b.dataset.lb); lb.showModal(); }
});
lb.addEventListener("click", e => {
  if (e.target.closest(".lb__prev")) lbShow(lbI - 1);
  else if (e.target.closest(".lb__next")) lbShow(lbI + 1);
  else if (e.target === lb || e.target.closest(".lb__x")) lb.close();
});
lb.addEventListener("keydown", e => { if (e.key === "ArrowLeft") lbShow(lbI - 1); if (e.key === "ArrowRight") lbShow(lbI + 1); });

/* ---------- motion ---------- */
// reveal on scroll + number counters
const io = new IntersectionObserver(entries => entries.forEach(en => {
  if (!en.isIntersecting) return;
  en.target.classList.add("in");
  en.target.querySelectorAll?.("[data-count]").forEach(countUp);
  io.unobserve(en.target);
}), { threshold: .15, rootMargin: "0px 0px -40px 0px" });
$$(".reveal, .hero, .stats__in").forEach(el => io.observe(el));

function countUp(el) {
  if (el.dataset.done) return;
  el.dataset.done = 1;
  const to = +el.dataset.count, dec = +(el.dataset.dec || 0), t0 = performance.now(), dur = reduced ? 0 : 1400;
  const tick = now => {
    const p = dur ? Math.min((now - t0) / dur, 1) : 1;
    el.textContent = (to * (1 - Math.pow(1 - p, 3))).toFixed(dec);
    if (p < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}

// scroll-driven: progress bar, sticky header, parallax, timeline fill
const par = [...$$("[data-parallax]")], tl = $("#timeline");
function onScroll() {
  const y = scrollY, h = document.documentElement.scrollHeight - innerHeight;
  $("#progress").style.transform = `scaleX(${h > 0 ? y / h : 0})`;
  $("#nav").classList.toggle("nav--solid", y > 20);
  if (!reduced) par.forEach(el => el.style.transform = `translate3d(0,${y * +el.dataset.parallax}px,0)`);
  const r = tl.getBoundingClientRect();
  tl.style.setProperty("--fill", Math.min(Math.max((innerHeight * .6 - r.top) / r.height, 0), 1));
}
addEventListener("scroll", () => requestAnimationFrame(onScroll), { passive: true });

// Official 2GIS map widget, embedded directly over https (its loader picks http inside a srcdoc frame)
$("#map").src = "https://widgets.2gis.com/widget?type=firmsonmap&options=" + encodeURIComponent(JSON.stringify({
  pos: { lat: D.coords.lat, lon: D.coords.lon, zoom: 16 }, opt: { city: "astana" }, org: "70000001051693380"
}));

splitTitle(); renderReviews(); renderPrices(); renderTopics(); updatePreview(); openStatus();
onScroll();
setInterval(openStatus, 60000);
