const products = [
  {
    id: 1,
    name: "Gomitas Vitamina C + Zinc",
    category: "Defensas",
    benefit: "Inmunidad",
    format: "60 gomitas",
    price: 69,
    rating: 4.9,
    badge: "Mas vendido",
    image: "assets/product-c-zinc.svg",
    accent: "#9b5062",
    soft: "#f7e7eb",
    description: "Apoyo diario para el sistema inmune con sabor citrico, ideal para rutinas familiares y cambios de temporada.",
    tags: ["Vitamina C", "Zinc", "Sin complicaciones"]
  },
  {
    id: 2,
    name: "Gomitas Multivitaminicas Adultos",
    category: "Energia",
    benefit: "Energia",
    format: "90 gomitas",
    price: 89,
    rating: 4.8,
    badge: "Completo",
    image: "assets/product-multi.svg",
    accent: "#5d7567",
    soft: "#e9efe8",
    description: "Formula diaria con vitaminas esenciales para acompanar energia, enfoque y bienestar general.",
    tags: ["A, B, C, D", "Diario", "Adultos"]
  },
  {
    id: 3,
    name: "Gomitas Biotina Hair Glow",
    category: "Belleza",
    benefit: "Belleza",
    format: "60 gomitas",
    price: 79,
    rating: 4.9,
    badge: "Beauty",
    image: "assets/product-biotin.svg",
    accent: "#b98932",
    soft: "#f8eed6",
    description: "Biotina en gomitas para complementar rutinas de cabello, piel y unas con una toma facil.",
    tags: ["Biotina", "Cabello", "Unas"]
  },
  {
    id: 4,
    name: "Gomitas Melatonina Night",
    category: "Descanso",
    benefit: "Sueno",
    format: "50 gomitas",
    price: 74,
    rating: 4.7,
    badge: "Noche",
    image: "assets/product-sleep.svg",
    accent: "#403a63",
    soft: "#ebe9f3",
    description: "Opcion nocturna para personas que buscan crear un ritual de descanso mas ordenado.",
    tags: ["Melatonina", "Descanso", "Noche"]
  },
  {
    id: 5,
    name: "Gomitas Kids Multi Frutal",
    category: "Ninos",
    benefit: "Infantil",
    format: "70 gomitas",
    price: 82,
    rating: 4.8,
    badge: "Kids",
    image: "assets/product-kids.svg",
    accent: "#b86b53",
    soft: "#f7e9e2",
    description: "Multivitaminico infantil con sabor frutal para complementar la alimentacion de los mas pequenos.",
    tags: ["Infantil", "Frutal", "Consulta edad"]
  },
  {
    id: 6,
    name: "Gomitas Probioticas Digest",
    category: "Defensas",
    benefit: "Digestivo",
    format: "60 gomitas",
    price: 86,
    rating: 4.6,
    badge: "Digestivo",
    image: "assets/product-probiotic.svg",
    accent: "#4e8174",
    soft: "#e7f0ec",
    description: "Apoyo digestivo practico para rutinas de bienestar intestinal y equilibrio diario.",
    tags: ["Probioticos", "Digestivo", "Diario"]
  },
  {
    id: 7,
    name: "Gomitas Colageno + Vitamina C",
    category: "Belleza",
    benefit: "Belleza",
    format: "80 gomitas",
    price: 99,
    rating: 4.9,
    badge: "Premium",
    image: "assets/product-collagen.svg",
    accent: "#9f5d75",
    soft: "#f6e7ee",
    description: "Rutina beauty con colageno y vitamina C para quienes buscan complementar cuidado de piel.",
    tags: ["Colageno", "Piel", "Vitamina C"]
  },
  {
    id: 8,
    name: "Gomitas B12 Energy Boost",
    category: "Energia",
    benefit: "Energia",
    format: "60 gomitas",
    price: 72,
    rating: 4.7,
    badge: "Activo",
    image: "assets/product-b12.svg",
    accent: "#bf8432",
    soft: "#f8efd9",
    description: "Vitamina B12 para acompanar dias activos, jornadas largas y rutinas con mayor demanda.",
    tags: ["B12", "Energia", "Enfoque"]
  },
  {
    id: 9,
    name: "Gomitas Magnesio Relax",
    category: "Descanso",
    benefit: "Sueno",
    format: "60 gomitas",
    price: 88,
    rating: 4.8,
    badge: "Relax",
    image: "assets/product-magnesium.svg",
    accent: "#53658f",
    soft: "#e8ecf4",
    description: "Magnesio en formato gomita para complementar recuperacion, relajacion y bienestar nocturno.",
    tags: ["Magnesio", "Relax", "Recuperacion"]
  }
];

const state = {
  search: "",
  category: "todos",
  benefit: "todos",
  sort: "destacado",
  maxPrice: 120,
  cart: []
};

const grid = document.querySelector("#productGrid");
const emptyState = document.querySelector("#emptyState");
const resultTitle = document.querySelector("#resultTitle");
const searchInput = document.querySelector("#searchInput");
const benefitSelect = document.querySelector("#benefitSelect");
const sortSelect = document.querySelector("#sortSelect");
const priceRange = document.querySelector("#priceRange");
const priceValue = document.querySelector("#priceValue");
const cartDrawer = document.querySelector("#cartDrawer");
const cartItems = document.querySelector("#cartItems");
const cartCount = document.querySelector("#cartCount");
const cartTotal = document.querySelector("#cartTotal");
const cartUnits = document.querySelector("#cartUnits");
const whatsappOrder = document.querySelector("#whatsappOrder");
const productModal = document.querySelector("#productModal");
const modalContent = document.querySelector("#modalContent");
const bestsellerGrid = document.querySelector("#bestsellerGrid");

function money(value) {
  return `S/ ${value}`;
}

function filteredProducts() {
  const text = state.search.trim().toLowerCase();
  const filtered = products.filter((product) => {
    const matchesText = !text || [
      product.name,
      product.category,
      product.benefit,
      product.description,
      product.tags.join(" ")
    ].join(" ").toLowerCase().includes(text);
    const matchesCategory = state.category === "todos" || product.category === state.category;
    const matchesBenefit = state.benefit === "todos" || product.benefit === state.benefit;
    const matchesPrice = product.price <= state.maxPrice;
    return matchesText && matchesCategory && matchesBenefit && matchesPrice;
  });

  return filtered.sort((a, b) => {
    if (state.sort === "precio-asc") return a.price - b.price;
    if (state.sort === "precio-desc") return b.price - a.price;
    if (state.sort === "nombre") return a.name.localeCompare(b.name);
    return b.rating - a.rating;
  });
}

function bestsellerCard(product) {
  return `
    <article class="bestseller-card">
      <img src="${product.image}" alt="${product.name}">
      <div>
        <h3>${product.name}</h3>
        <p>${product.description}</p>
        <button type="button" data-add="${product.id}">Agregar a consulta</button>
      </div>
    </article>
  `;
}

function renderBestsellers() {
  if (!bestsellerGrid) return;
  const top = [...products].sort((a, b) => b.rating - a.rating || b.price - a.price).slice(0, 3);
  bestsellerGrid.innerHTML = top.map(bestsellerCard).join("");
}

function productCard(product) {
  return `
    <article class="product-card" style="--card-accent:${product.accent};--card-soft:${product.soft}">
      <div class="product-media">
        <span class="badge">${product.badge}</span>
        <img src="${product.image}" alt="${product.name}">
      </div>
      <div class="product-body">
        <div class="product-meta">
          <span>${product.category}</span>
          <span>${product.format}</span>
        </div>
        <h3>${product.name}</h3>
        <p>${product.description}</p>
        <div class="price-row">
          <span class="price">${money(product.price)}</span>
          <span class="rating">${product.rating} / 5</span>
        </div>
        <div class="card-actions">
          <button type="button" data-detail="${product.id}">Ver detalle</button>
          <button type="button" data-add="${product.id}">Agregar</button>
        </div>
      </div>
    </article>
  `;
}

function renderProducts() {
  const items = filteredProducts();
  grid.innerHTML = items.map(productCard).join("");
  emptyState.hidden = items.length > 0;
  resultTitle.textContent = `${items.length} producto${items.length === 1 ? "" : "s"} disponible${items.length === 1 ? "" : "s"}`;
}

function renderCart() {
  const units = state.cart.reduce((sum, item) => sum + item.quantity, 0);
  const total = state.cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  cartCount.textContent = units;
  cartUnits.textContent = `${units} producto${units === 1 ? "" : "s"} seleccionado${units === 1 ? "" : "s"}`;
  cartTotal.textContent = money(total);

  if (!state.cart.length) {
    cartItems.innerHTML = "<p class=\"empty-cart\">Tu lista esta vacia. Agrega productos del catalogo para consultarlos por WhatsApp.</p>";
    whatsappOrder.href = "https://wa.me/51991750204?text=Hola%2C%20quiero%20informacion%20sobre%20gomitas%20vitaminicas";
    return;
  }

  cartItems.innerHTML = state.cart.map((item) => `
    <article class="cart-item">
      <img src="${item.product.image}" alt="${item.product.name}">
      <div class="cart-item-info">
        <h3>${item.product.name}</h3>
        <p>${money(item.product.price)} c/u</p>
      </div>
      <div class="cart-controls" aria-label="Cantidad de ${item.product.name}">
        <button class="qty-btn" type="button" data-decrease="${item.product.id}" aria-label="Restar">-</button>
        <strong>${item.quantity}</strong>
        <button class="qty-btn" type="button" data-increase="${item.product.id}" aria-label="Sumar">+</button>
      </div>
      <button class="icon-btn" type="button" data-remove="${item.product.id}" aria-label="Quitar ${item.product.name}">x</button>
    </article>
  `).join("");

  const list = state.cart
    .map((item) => `- ${item.quantity} x ${item.product.name} (${money(item.product.price)} c/u)`)
    .join("\n");
  const message = `Hola, quiero consultar y pedir estos productos:\n${list}\nSubtotal referencial: ${money(total)}\nEstoy en Lima.`;
  whatsappOrder.href = `https://wa.me/51991750204?text=${encodeURIComponent(message)}`;
}

function addToCart(productId) {
  const product = products.find((item) => item.id === productId);
  if (!product) return;
  const existing = state.cart.find((item) => item.product.id === productId);
  if (existing) {
    existing.quantity += 1;
  } else {
    state.cart.push({ product, quantity: 1 });
  }
  renderCart();
  showToast(`${product.name} agregado a la consulta`);
  const cartButton = document.querySelector("#openCart");
  if (cartButton) {
    cartButton.classList.remove("bump");
    void cartButton.offsetWidth;
    cartButton.classList.add("bump");
  }
  cartDrawer.classList.add("open");
  cartDrawer.setAttribute("aria-hidden", "false");
}

function openModal(productId) {
  const product = products.find((item) => item.id === productId);
  if (!product) return;
  modalContent.innerHTML = `
    <article class="modal-product">
      <img src="${product.image}" alt="${product.name}">
      <div>
        <p class="section-kicker">${product.category} / ${product.benefit}</p>
        <h2 id="modalTitle">${product.name}</h2>
        <p>${product.description}</p>
        <div class="modal-tags">${product.tags.map((tag) => `<span>${tag}</span>`).join("")}</div>
        <p><strong>Presentacion:</strong> ${product.format}</p>
        <p><strong>Precio referencial:</strong> ${money(product.price)}</p>
        <button class="btn primary" type="button" data-add="${product.id}">Agregar a consulta</button>
        <a class="btn ghost" target="_blank" rel="noreferrer" href="https://wa.me/51991750204?text=${encodeURIComponent(`Hola, quiero información sobre ${product.name}.`)}">Preguntar por este producto</a>
      </div>
    </article>
  `;
  productModal.classList.add("open");
  productModal.setAttribute("aria-hidden", "false");
}

document.querySelectorAll("[data-filter-group='category'] .chip").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll("[data-filter-group='category'] .chip").forEach((chip) => chip.classList.remove("active"));
    button.classList.add("active");
    state.category = button.dataset.value;
    renderProducts();
  });
});

searchInput.addEventListener("input", (event) => {
  state.search = event.target.value;
  renderProducts();
});

benefitSelect.addEventListener("change", (event) => {
  state.benefit = event.target.value;
  renderProducts();
});

sortSelect.addEventListener("change", (event) => {
  state.sort = event.target.value;
  renderProducts();
});

priceRange.addEventListener("input", (event) => {
  state.maxPrice = Number(event.target.value);
  priceValue.textContent = state.maxPrice;
  renderProducts();
});

document.querySelector("#resetFilters").addEventListener("click", () => {
  state.search = "";
  state.category = "todos";
  state.benefit = "todos";
  state.sort = "destacado";
  state.maxPrice = 120;
  searchInput.value = "";
  benefitSelect.value = "todos";
  sortSelect.value = "destacado";
  priceRange.value = 120;
  priceValue.textContent = "120";
  document.querySelectorAll("[data-filter-group='category'] .chip").forEach((chip) => {
    chip.classList.toggle("active", chip.dataset.value === "todos");
  });
  renderProducts();
});

if (bestsellerGrid) {
  bestsellerGrid.addEventListener("click", (event) => {
    const addButton = event.target.closest("[data-add]");
    if (addButton) addToCart(Number(addButton.dataset.add));
  });
}

grid.addEventListener("click", (event) => {
  const addButton = event.target.closest("[data-add]");
  const detailButton = event.target.closest("[data-detail]");
  if (addButton) addToCart(Number(addButton.dataset.add));
  if (detailButton) openModal(Number(detailButton.dataset.detail));
});

modalContent.addEventListener("click", (event) => {
  const addButton = event.target.closest("[data-add]");
  if (addButton) addToCart(Number(addButton.dataset.add));
});

document.querySelector("#openCart").addEventListener("click", () => {
  cartDrawer.classList.add("open");
  cartDrawer.setAttribute("aria-hidden", "false");
});

document.querySelector("#closeCart").addEventListener("click", () => {
  cartDrawer.classList.remove("open");
  cartDrawer.setAttribute("aria-hidden", "true");
});

cartDrawer.addEventListener("click", (event) => {
  if (event.target === cartDrawer) {
    cartDrawer.classList.remove("open");
    cartDrawer.setAttribute("aria-hidden", "true");
  }
  const removeButton = event.target.closest("[data-remove]");
  if (removeButton) {
    const id = Number(removeButton.dataset.remove);
    const index = state.cart.findIndex((item) => item.product.id === id);
    if (index >= 0) state.cart.splice(index, 1);
    renderCart();
  }
  const increaseButton = event.target.closest("[data-increase]");
  if (increaseButton) {
    const id = Number(increaseButton.dataset.increase);
    const item = state.cart.find((cartItem) => cartItem.product.id === id);
    if (item) item.quantity += 1;
    renderCart();
  }
  const decreaseButton = event.target.closest("[data-decrease]");
  if (decreaseButton) {
    const id = Number(decreaseButton.dataset.decrease);
    const item = state.cart.find((cartItem) => cartItem.product.id === id);
    if (item && item.quantity > 1) {
      item.quantity -= 1;
    } else if (item) {
      state.cart = state.cart.filter((cartItem) => cartItem.product.id !== id);
    }
    renderCart();
  }
});

document.querySelector("#closeModal").addEventListener("click", () => {
  productModal.classList.remove("open");
  productModal.setAttribute("aria-hidden", "true");
});

productModal.addEventListener("click", (event) => {
  if (event.target === productModal) {
    productModal.classList.remove("open");
    productModal.setAttribute("aria-hidden", "true");
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    cartDrawer.classList.remove("open");
    cartDrawer.setAttribute("aria-hidden", "true");
    productModal.classList.remove("open");
    productModal.setAttribute("aria-hidden", "true");
  }
});

const navToggle = document.querySelector(".nav-toggle");
const navLinks = document.querySelector(".nav-links");
navToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  navToggle.setAttribute("aria-expanded", String(isOpen));
});

navLinks.addEventListener("click", (event) => {
  if (event.target.tagName === "A") {
    navLinks.classList.remove("open");
    navToggle.setAttribute("aria-expanded", "false");
  }
});

const slider = document.querySelector("[data-slider]");
const slides = [...document.querySelectorAll(".slide")];
const dots = [...document.querySelectorAll(".dot")];
const prevSlideButton = document.querySelector(".slider-arrow.prev");
const nextSlideButton = document.querySelector(".slider-arrow.next");
const progressBar = document.querySelector(".slider-progress");
let currentSlide = 0;
let slideTimer;
const slideDelay = 5200;

function restartProgress() {
  if (!progressBar) return;
  progressBar.classList.remove("running");
  void progressBar.offsetWidth;
  progressBar.classList.add("running");
}

function showSlide(index) {
  if (!slides.length) return;
  currentSlide = (index + slides.length) % slides.length;
  slides.forEach((slide, slideIndex) => {
    const isActive = slideIndex === currentSlide;
    slide.classList.toggle("active", isActive);
    slide.setAttribute("aria-hidden", String(!isActive));
  });
  dots.forEach((dot, dotIndex) => dot.classList.toggle("active", dotIndex === currentSlide));
  restartProgress();
}

function stopSlider() {
  if (slideTimer) clearInterval(slideTimer);
}

function startSlider() {
  stopSlider();
  if (slides.length <= 1) return;
  slideTimer = setInterval(() => showSlide(currentSlide + 1), slideDelay);
  restartProgress();
}

dots.forEach((dot, index) => {
  dot.addEventListener("click", () => {
    showSlide(index);
    startSlider();
  });
});

if (prevSlideButton) prevSlideButton.addEventListener("click", () => { showSlide(currentSlide - 1); startSlider(); });
if (nextSlideButton) nextSlideButton.addEventListener("click", () => { showSlide(currentSlide + 1); startSlider(); });
if (slider) {
  slider.addEventListener("mouseenter", stopSlider);
  slider.addEventListener("mouseleave", startSlider);
  let touchStartX = 0;
  slider.addEventListener("touchstart", (event) => { touchStartX = event.touches[0].clientX; }, { passive: true });
  slider.addEventListener("touchend", (event) => {
    const delta = event.changedTouches[0].clientX - touchStartX;
    if (Math.abs(delta) > 45) {
      showSlide(delta < 0 ? currentSlide + 1 : currentSlide - 1);
      startSlider();
    }
  }, { passive: true });
}

renderProducts();
renderCart();
showSlide(0);
startSlider();


function animateCounters() {
  document.querySelectorAll('[data-count]').forEach((counter) => {
    const target = Number(counter.dataset.count || 0);
    let current = 0;
    const steps = 55;
    const increment = Math.max(1, Math.ceil(target / steps));
    const timer = setInterval(() => {
      current = Math.min(target, current + increment);
      counter.textContent = `+${current.toLocaleString('es-PE')}`;
      if (current >= target) clearInterval(timer);
    }, 28);
  });
}

function initRevealAnimations() {
  const animated = document.querySelectorAll('.section, .product-card, .filters, .combo-grid article, .bestseller-card');
  animated.forEach((item) => item.classList.add('reveal'));
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) entry.target.classList.add('visible');
    });
  }, { threshold: 0.12 });
  animated.forEach((item) => observer.observe(item));
}

renderBestsellers();
animateCounters();
initRevealAnimations();


function showToast(message) {
  const toast = document.querySelector("#toast");
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => toast.classList.remove("show"), 2200);
}

function initRecommender() {
  const options = document.querySelector("#recommenderOptions");
  const result = document.querySelector("#recommendationResult");
  if (!options || !result) return;
  options.addEventListener("click", (event) => {
    const button = event.target.closest("[data-recommend]");
    if (!button) return;
    options.querySelectorAll("button").forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    const product = products.find((item) => item.benefit === button.dataset.recommend) || products[0];
    result.innerHTML = `
      <small>Recomendación destacada</small>
      <h3>${product.name}</h3>
      <p>${product.description}</p>
      <a class="btn primary" target="_blank" rel="noreferrer" href="https://wa.me/51991750204?text=${encodeURIComponent(`Hola, quiero información sobre ${product.name}.`)}">Consultar este producto</a>
    `;
  });
}

initRecommender();
