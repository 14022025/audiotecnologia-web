/* =========================================================
   Audio Tecnología · Santa Marta
   ========================================================= */

// TODO: poner el número real de WhatsApp de la tienda (formato 57 + número, sin espacios ni +).
const WHATSAPP = "570000000000";

const img = (id, w = 800) =>
  `https://images.unsplash.com/photo-${id}?w=${w}&q=80&auto=format&fit=crop`;

// ---------- Categorías ----------
const CATEGORIES = [
  { name: "Neveras", note: "Nofrost y side by side", photo: "1484154218962-a197022b5858" },
  { name: "Lavadoras", note: "Carga superior y frontal", photo: "1626806787461-102c1bfaaea1" },
  { name: "Aires acondicionados", note: "Inverter y convencionales", photo: "1617104678098-de229db51175" },
  { name: "Televisores", note: "Smart TV 4K", photo: "1593359677879-a4bb92f829d1" },
  { name: "Celulares", note: "Gama media y alta", photo: "1592899677977-9c10ca588bbd" },
  { name: "Tablets y audio", note: "Para estudiar y jugar", photo: "1505740420928-5e560c06d30e" },
];

// ---------- Productos destacados (precios de referencia en COP) ----------
// TODO: reemplazar por referencias y precios reales de la tienda.
const PRODUCTS = [
  {
    name: "Lavadora carga superior 18 kg",
    cat: "Lavadoras", group: "hogar",
    price: 1899900, before: 2199900, tag: "Oferta",
    feats: ["Garantía", "Ahorro de agua"],
    photo: "1610557892470-55d9e80c0bce",
  },
  {
    name: "Smart TV 55\" 4K UHD",
    cat: "Televisores", group: "tecnologia",
    price: 2149900, before: null, tag: "Más vendido",
    feats: ["Garantía", "Apps incluidas"],
    photo: "1593359677879-a4bb92f829d1",
  },
  {
    name: "Celular 128 GB · cámara triple",
    cat: "Celulares", group: "tecnologia",
    price: 899900, before: 1049900, tag: "Oferta",
    feats: ["Original", "Garantía"],
    photo: "1511707171634-5f897ff02aa9",
  },
  {
    name: "Nevera No Frost 360 L",
    cat: "Neveras", group: "hogar",
    price: 2499900, before: null, tag: null,
    feats: ["Garantía", "Bajo consumo"],
    photo: "1571175443880-49e1d25b2bc5",
  },
  {
    name: "Tablet 10\" para estudio y trabajo",
    cat: "Tablets", group: "tecnologia",
    price: 749900, before: null, tag: "Diciembre",
    feats: ["Original", "Garantía"],
    photo: "1544244015-0df4b3ffc6b0",
  },
  {
    name: "Audífonos inalámbricos over-ear",
    cat: "Audio", group: "tecnologia",
    price: 189900, before: 239900, tag: "Oferta",
    feats: ["Bluetooth", "Garantía"],
    photo: "1505740420928-5e560c06d30e",
  },
  {
    name: "Parlante Bluetooth resistente al agua",
    cat: "Audio", group: "tecnologia",
    price: 329900, before: null, tag: null,
    feats: ["Bluetooth", "Garantía"],
    photo: "1608043152269-423dbba4e7e1",
  },
  {
    name: "Horno eléctrico 30 L",
    cat: "Cocina", group: "hogar",
    price: 359900, before: null, tag: null,
    feats: ["Garantía", "Temporizador"],
    photo: "1574269909862-7e1d70bb8078",
  },
];

const cop = (n) => "$" + n.toLocaleString("es-CO");

const waLink = (msg) =>
  `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`;

const svgUse = (id) => `<svg viewBox="0 0 24 24" aria-hidden="true"><use href="#${id}"/></svg>`;

// ---------- Render ----------
function renderCategories() {
  const el = document.getElementById("cats");
  el.innerHTML = CATEGORIES.map((c) => `
    <a class="cat reveal js-whatsapp" href="#" data-msg="Hola, quiero ver opciones de ${c.name.toLowerCase()}.">
      <img src="${img(c.photo, 600)}" alt="${c.name}" loading="lazy">
      <div class="cat__body">
        <div><h3>${c.name}</h3><span>${c.note}</span></div>
        <span class="cat__go">${svgUse("i-arrow")}</span>
      </div>
    </a>`).join("");
}

function renderProducts() {
  const el = document.getElementById("products");
  el.innerHTML = PRODUCTS.map((p) => `
    <article class="product reveal" data-group="${p.group}">
      <div class="product__media">
        <img src="${img(p.photo, 700)}" alt="${p.name}" loading="lazy">
        ${p.tag ? `<span class="product__tag">${p.tag}</span>` : ""}
        <button class="product__fav" aria-label="Guardar ${p.name}" aria-pressed="false">
          <svg viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="1.8" d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10Z"/></svg>
        </button>
      </div>
      <div class="product__body">
        <span class="product__cat">${p.cat}</span>
        <h3>${p.name}</h3>
        <div class="product__price">
          <strong>${cop(p.price)}</strong>
          ${p.before ? `<s>${cop(p.before)}</s>` : ""}
        </div>
        <ul class="product__feats">
          ${p.feats.map((f) => `<li>${svgUse("i-check")}${f}</li>`).join("")}
        </ul>
        <a class="btn btn--dark js-whatsapp" href="#" data-msg="Hola, me interesa: ${p.name} (${cop(p.price)}). ¿Está disponible?">
          <svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><use href="#i-whatsapp"/></svg>
          Lo quiero
        </a>
      </div>
    </article>`).join("");
}

// ---------- Interacciones ----------
function setupWhatsapp() {
  document.querySelectorAll(".js-whatsapp").forEach((a) => {
    a.href = waLink(a.dataset.msg || "Hola, quiero información.");
    a.target = "_blank";
    a.rel = "noopener";
  });
}

function setupFilters() {
  const chips = document.querySelectorAll("#filters .chip");
  chips.forEach((chip) => {
    chip.addEventListener("click", () => {
      chips.forEach((c) => c.classList.toggle("is-active", c === chip));
      const f = chip.dataset.filter;
      document.querySelectorAll(".product").forEach((p) => {
        p.classList.toggle("is-hidden", f !== "todos" && p.dataset.group !== f);
      });
    });
  });
}

function setupFavs() {
  document.getElementById("products").addEventListener("click", (e) => {
    const btn = e.target.closest(".product__fav");
    if (!btn) return;
    const on = btn.classList.toggle("is-on");
    btn.setAttribute("aria-pressed", String(on));
  });
}

function setupHeader() {
  const header = document.querySelector(".header");
  const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 40);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  const toggle = document.getElementById("navToggle");
  toggle.addEventListener("click", () => {
    const open = document.body.classList.toggle("nav-open");
    toggle.setAttribute("aria-expanded", String(open));
  });
  document.querySelectorAll("#nav a").forEach((a) =>
    a.addEventListener("click", () => {
      document.body.classList.remove("nav-open");
      toggle.setAttribute("aria-expanded", "false");
    })
  );
}

function setupReveal() {
  const targets = document.querySelectorAll(".reveal, .section__head, .promo, .why, .tip, .trust, .visit");
  if (!("IntersectionObserver" in window)) return;
  targets.forEach((t) => t.classList.add("reveal"));
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (en.isIntersecting) {
        en.target.classList.add("is-in");
        io.unobserve(en.target);
      }
    });
  }, { threshold: 0.12 });
  targets.forEach((t) => io.observe(t));
}

renderCategories();
renderProducts();
setupWhatsapp();
setupFilters();
setupFavs();
setupHeader();
setupReveal();
document.getElementById("year").textContent = new Date().getFullYear();
