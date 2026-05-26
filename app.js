const brands = [
  {
    name: "Leviya",
    desc: "Luxury wellness & massage services",
    path: "/leviya",
    img: "assets/leviya-main.png",
    cardImg: "assets/brand-leviya-logo.jpg",
  },
  {
    name: "อยู่ไฟคุณหมอ",
    desc: "Professional postpartum care",
    path: "/yu-fai",
    img: "assets/yu-fai-kun-mhor.jpg",
    cardImg: "assets/brand-yu-fai-logo.jpg",
  },
  {
    name: "Baby Bells",
    desc: "Premium nanny services",
    path: "/babybells",
    img: "https://images.unsplash.com/photo-1516627145497-ae6968895b74?auto=format&fit=crop&w=1200&q=80",
    cardImg: "assets/brand-baby-bells-logo.png",
  },
  {
    name: "Biosentic",
    desc: "Medical cosmetic products",
    path: "/biosentic",
    img: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=1200&q=80",
    cardImg: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=1200&q=80",
  },
  {
    name: "Calcus",
    desc: "Premium supplement products",
    path: "/calcus",
    img: "assets/calcus-package.jpg",
    cardImg: "assets/brand-calcus-logo.jpg",
  },
];

const heroSlides = [
  "assets/leviya-main.png",
  "assets/slide-branch-bangna.jpg",
  "assets/slide-branch-rama3.jpg",
  "assets/slide-branch-rama9.jpg",
  "assets/slide-branch-ratchaphruek.jpg",
  "assets/slide-branch-ramintra.jpg",
  "assets/slide-branch-sukhumvit47.jpg",
  "assets/yu-fai-kun-mhor.jpg",
  "assets/slide-baby-bells-care.png",
  "https://images.unsplash.com/photo-1516627145497-ae6968895b74?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=1200&q=80",
  "assets/calcus-package.jpg",
];

const calcusProducts = [
  {
    name: "Calcus Vita+",
    price: "890 THB",
    cta: "Buy Now",
  },
  {
    name: "Calcus Gold",
    price: "1,290 THB",
    cta: "Buy Now",
  },
];

const icons = {
  phone: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.35 1.9.66 2.81a2 2 0 0 1-.45 2.11L8.05 9.91a16 16 0 0 0 6.04 6.04l1.27-1.27a2 2 0 0 1 2.11-.45c.91.31 1.85.53 2.81.66A2 2 0 0 1 22 16.92Z"/></svg>`,
  mail: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-10 7L2 7"/></svg>`,
  map: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>`,
  facebook: `<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3Z"/></svg>`,
  instagram: `<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect width="20" height="20" x="2" y="2" rx="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37Z"/><path d="M17.5 6.5h.01"/></svg>`,
  cart: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="8" cy="21" r="1"/><circle cx="19" cy="21" r="1"/><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"/></svg>`,
};

const app = document.querySelector("#app");
let heroTimer;

function navigate(path) {
  history.pushState({}, "", path);
  render();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function link(path, label, className = "") {
  return `<a href="${path}" class="${className}" data-route>${label}</a>`;
}

function navbar() {
  return `
    <nav class="nav">
      <div class="nav-inner">
        <a href="/" class="brand-mark" data-route>
          <img src="assets/leviya-logo-trimmed.png" alt="Leviya" />
        </a>
        <div class="nav-links">
          <a href="/#about">About</a>
          <a href="/#brands">Brands</a>
          <a href="/#products">Products</a>
          <a href="#contact">Contact</a>
        </div>
      </div>
    </nav>
  `;
}

function footer() {
  return `
    <footer id="contact" class="footer">
      <div class="footer-grid">
        <div>
          <h2>LEVIYA</h2>
          <p>Luxury wellness, beauty and motherhood care brands.</p>
        </div>
        <div>
          <h3>Navigation</h3>
          <div class="footer-list">
            <span class="footer-link">Home</span>
            <span class="footer-link">About</span>
            <span class="footer-link">Brands</span>
            <span class="footer-link">Products</span>
            <span class="footer-link">Contact</span>
          </div>
        </div>
        <div>
          <h3>Contact</h3>
          <div class="footer-list">
            <div class="contact-row">${icons.phone}<span>02-000-0000</span></div>
            <div class="contact-row">${icons.mail}<span>contact@leviya.com</span></div>
            <div class="contact-row">${icons.map}<span>Bangkok, Thailand</span></div>
          </div>
        </div>
        <div>
          <h3>Social</h3>
          <div class="social-row">${icons.facebook}${icons.instagram}</div>
        </div>
      </div>
      <div class="copyright">© 2026 Leviya Group. All rights reserved.</div>
    </footer>
  `;
}

function home() {
  return `
    <main>
      <section class="hero">
        <div class="hero-slideshow" aria-hidden="true">
          ${heroSlides
            .map(
              (image, index) => `
                <img
                  class="${index === 0 ? "active" : ""}"
                  src="${image}"
                  alt=""
                />
              `,
            )
            .join("")}
        </div>
        <div class="hero-shade" aria-hidden="true"></div>
        <div class="hero-logo-frame">
          <img class="hero-logo" src="assets/leviya-logo-trimmed.png" alt="Leviya" />
        </div>
        <p>Luxury wellness, beauty, motherhood care and premium lifestyle brands crafted for modern living.</p>
        <div class="actions">
          <a href="#brands" class="button primary">Explore Brands</a>
          <a href="#products" class="button secondary">Shop Products</a>
        </div>
      </section>
      <section class="promo-art">
        <img src="assets/leviya-confidence-promo.png" alt="Leviya confidence program" loading="lazy" />
      </section>
      <section id="about" class="section center">
        <h2>About Us</h2>
        <p class="lead">Leviya Group is a collection of luxury wellness and lifestyle brands focusing on health, beauty, motherhood care and premium experiences. Our mission is to elevate modern living through thoughtful care and elegant services.</p>
      </section>
      <section id="brands" class="section">
        <h2 class="center">Our Brands</h2>
        <div class="grid brand-grid">
          ${brands
            .map(
              (brand) => `
                <article class="card">
                  <img class="brand-card-img" src="${brand.cardImg}" alt="${brand.name}" loading="lazy" />
                  <div class="card-body">
                    <h3>${brand.name}</h3>
                    <p>${brand.desc}</p>
                    ${link(brand.path, "View Brand", "button primary")}
                  </div>
                </article>
              `,
            )
            .join("")}
        </div>
      </section>
      <section id="products" class="section center">
        <h2>Products</h2>
        <p class="lead">Explore curated wellness, beauty and supplement products from Biosentic and Calcus.</p>
        <div class="product-wrap grid two-grid">
          ${calcusProducts
            .map(
              (item) => `
                <article class="product-card">
                  <img src="${brands[4].img}" alt="${item.name}" loading="lazy" />
                  <h3>${item.name}</h3>
                  <p class="price">${item.price}</p>
                  <a href="/calcus" class="button primary" data-route>${icons.cart}${item.cta}</a>
                </article>
              `,
            )
            .join("")}
        </div>
      </section>
    </main>
  `;
}

function leviyaPage() {
  const services = [
    { name: "Aroma Massage", price: "2,500 THB" },
    { name: "Deep Tissue", price: "3,200 THB" },
    { name: "Hot Stone Therapy", price: "4,500 THB" },
  ];

  return `
    <main class="page-spacer">
      <section class="image-hero">
        <img src="${brands[0].img}" alt="Leviya massage room" />
        <h1>LEVIYA</h1>
      </section>
      <section class="brand-page">
        <h2>Our Story</h2>
        <p class="lead">Leviya is a luxury wellness destination focused on relaxation, healing and premium care experiences.</p>
        <h2 style="margin-top: 86px;">Services & Pricing</h2>
        <div class="grid product-grid">
          ${services
            .map(
              (service) => `
                <article class="price-card">
                  <h3>${service.name}</h3>
                  <p class="price">${service.price}</p>
                  <button class="button primary">Book Now</button>
                </article>
              `,
            )
            .join("")}
        </div>
        <h2 style="margin-top: 86px;">Branches</h2>
        <div class="grid two-grid">
          <article class="branch-card"><h3>Siam Branch</h3><p>Bangkok, Thailand</p></article>
          <article class="branch-card"><h3>Thonglor Branch</h3><p>Bangkok, Thailand</p></article>
        </div>
      </section>
    </main>
  `;
}

function yuFaiPage() {
  return `
    <main class="single-page">
      <img src="${brands[1].img}" alt="Postpartum care" />
    </main>
  `;
}

function babyBellsPage() {
  return `
    <main class="single-page wash">
      <img src="${brands[2].img}" alt="Baby Bells nanny services" />
      <h1>Baby Bells</h1>
      <p>Trusted premium nanny services with warmth, professionalism and care for your family.</p>
    </main>
  `;
}

function productPage(title, intro, products, image, columns = "product-grid", wash = false) {
  return `
    <main class="product-page ${wash ? "wash" : ""}">
      <h1>${title}</h1>
      ${intro ? `<p>${intro}</p>` : ""}
      <div class="product-wrap grid ${columns}">
        ${products
          .map(
            (item) => `
              <article class="product-card">
                <img src="${image}" alt="${item.name}" />
                <h3>${item.name}</h3>
                <p class="price">${item.price}</p>
                <button class="button primary">${icons.cart}${item.cta}</button>
              </article>
            `,
          )
          .join("")}
      </div>
    </main>
  `;
}

function missingPage() {
  return `
    <main class="missing">
      <div>
        <h1>Page not found</h1>
        ${link("/", "Back to Home", "button primary")}
      </div>
    </main>
  `;
}

function pageFor(path) {
  if (path === "/") return home();
  if (path === "/leviya") return leviyaPage();
  if (path === "/yu-fai") return yuFaiPage();
  if (path === "/babybells") return babyBellsPage();
  if (path === "/biosentic") {
    return productPage(
      "BIOSENTIC",
      "",
      [
        { name: "Bio Serum", price: "1,590 THB", cta: "Add to Cart" },
        { name: "Repair Cream", price: "1,990 THB", cta: "Add to Cart" },
        { name: "Glow Essence", price: "2,490 THB", cta: "Add to Cart" },
      ],
      brands[3].img,
    );
  }
  if (path === "/calcus") {
    return productPage(
      "CALCUS",
      "Premium supplements for modern wellness lifestyles.",
      calcusProducts,
      brands[4].img,
      "two-grid",
      true,
    );
  }
  return missingPage();
}

function render() {
  app.innerHTML = `${navbar()}${pageFor(location.pathname)}${footer()}`;
  initHeroSlideshow();
}

function initHeroSlideshow() {
  clearInterval(heroTimer);
  const slides = Array.from(document.querySelectorAll(".hero-slideshow img"));
  if (slides.length < 2) return;

  let activeIndex = slides.findIndex((slide) => slide.classList.contains("active"));
  if (activeIndex < 0) {
    activeIndex = 0;
    slides[0].classList.add("active");
  }

  heroTimer = setInterval(() => {
    slides[activeIndex].classList.remove("active");
    activeIndex = (activeIndex + 1) % slides.length;
    slides[activeIndex].classList.add("active");
  }, 5000);
}

document.addEventListener("click", (event) => {
  const route = event.target.closest("[data-route]");
  if (!route) return;
  const url = new URL(route.href);
  if (url.origin !== location.origin) return;
  event.preventDefault();
  navigate(url.pathname);
});

window.addEventListener("popstate", render);
render();
