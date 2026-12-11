/* =========================================================
   Audio Tecnología · Santa Marta
   ========================================================= */

// TODO: poner el número real de WhatsApp de la tienda (57 + número, sin espacios ni +).
const WHATSAPP = "570000000000";

const unsplash = (id, w = 900) =>
  `https://images.unsplash.com/photo-${id}?w=${w}&q=80&auto=format&fit=crop`;

// ---------- Categorías (fotos de producto sin fondo en img/productos) ----------
const CATEGORIES = [
  { name: "Neveras", img: "img/productos/nevera.png" },
  { name: "Lavadoras", img: "img/productos/lavadora.png" },
  { name: "Aires<br>acondicionados", img: "img/productos/aire.png" },
  { name: "Televisores", img: "img/productos/televisor.png" },
  { name: "Celulares", img: "img/productos/celular.png" },
];

// ---------- Productos populares (precios de referencia en COP) ----------
// TODO: reemplazar por referencias, fotos y precios reales de la tienda.
const PRODUCTS = [
  {
    name: "Horno microondas 30 L",
    price: 459900,
    img: "img/productos/microondas.png", cutout: true,
    feats: [["i-check", "Disponible"], ["i-shield", "Garantía 1 año"], ["i-sparkle", "Panel digital"]],
  },
  {
    name: "Robot aspiradora Smart Clean",
    price: 899900,
    img: unsplash("1653990480360-31a12ce9723e"),
    feats: [["i-check", "Disponible"], ["i-shield", "Garantía 1 año"], ["i-sparkle", "Control por app"]],
  },
  {
    name: "Nevera French Door 520 L",
    price: 4299900,
    img: unsplash("1588854337115-1c67d9247e4d"),
    feats: [["i-check", "Disponible"], ["i-shield", "Garantía 2 años"], ["i-sparkle", "Inverter"]],
  },
];

const cop = (n) => "$" + n.toLocaleString("es-CO");
const waLink = (msg) => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`;
const icon = (id) => `<svg viewBox="0 0 24 24" aria-hidden="true"><use href="#${id}"/></svg>`;

// ---------- Render ----------
function renderCategories() {
  document.getElementById("cats").innerHTML = CATEGORIES.map((c) => {
    const plain = c.name.replace("<br>", " ");
    return `
    <a class="cat reveal js-whatsapp" href="#" data-msg="Hola, quiero ver opciones de ${plain.toLowerCase()}.">
      <div class="cat__img"><img src="${c.img}" alt="${plain}" loading="lazy"></div>
      <div class="cat__foot">
        <div><h3>${c.name}</h3><span class="cat__meta">Ver modelos</span></div>
        <span class="cat__go">${icon("i-arrow")}</span>
      </div>
    </a>`;
  }).join("");
}

function renderProducts() {
  document.getElementById("products").innerHTML = PRODUCTS.map((p) => `
    <article class="product reveal">
      <div class="product__media${p.cutout ? " product__media--cutout" : ""}">
        <img src="${p.img}" alt="${p.name}" loading="lazy">
        <button class="product__fav" aria-label="Guardar ${p.name}" aria-pressed="false">${icon("i-heart")}</button>
      </div>
      <div class="product__body">
        <h3>${p.name}</h3>
        <div class="product__price">${cop(p.price)}</div>
        <ul class="product__feats">
          ${p.feats.map(([ic, t]) => `<li>${icon(ic)}${t}</li>`).join("")}
        </ul>
        <button class="btn btn--dark js-add" data-name="${p.name}">
          <svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><use href="#i-cart"/></svg>
          <span>Al carrito</span>
        </button>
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

function setupCart() {
  const badge = document.getElementById("cartCount");
  let count = 0;
  document.getElementById("products").addEventListener("click", (e) => {
    const fav = e.target.closest(".product__fav");
    if (fav) {
      const on = fav.classList.toggle("is-on");
      fav.setAttribute("aria-pressed", String(on));
      return;
    }
    const add = e.target.closest(".js-add");
    if (!add) return;
    count += 1;
    badge.textContent = count;
    badge.classList.add("is-bump");
    setTimeout(() => badge.classList.remove("is-bump"), 200);
    add.classList.add("is-added");
    add.querySelector("span").textContent = "Agregado";
    setTimeout(() => {
      add.classList.remove("is-added");
      add.querySelector("span").textContent = "Al carrito";
    }, 1400);
  });
}

function setupNav() {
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
  const targets = document.querySelectorAll(".reveal, .section__head, .perks-bar");
  if (!("IntersectionObserver" in window)) return;
  targets.forEach((t) => t.classList.add("reveal"));
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (en.isIntersecting) { en.target.classList.add("is-in"); io.unobserve(en.target); }
    });
  }, { threshold: 0.1 });
  targets.forEach((t) => io.observe(t));
}

renderCategories();
renderProducts();
setupWhatsapp();
setupCart();
setupNav();
setupReveal();
document.getElementById("year").textContent = new Date().getFullYear();
