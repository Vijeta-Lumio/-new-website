(function () {
  const PATHS = {
    tshirt: {
      d: "M72 24 L30 42 L12 80 L44 102 L60 90 L60 208 L140 208 L140 90 L156 102 L188 80 L170 42 L128 24 C124 46 108 54 100 54 C92 54 76 46 72 24 Z",
      collar: "M72 24 C76 46 124 46 128 24",
      cx: 100, cy: 122, r: 31, size: 24
    },
    top: {
      d: "M75 26 L50 40 L34 72 L54 88 L64 78 L64 152 L136 152 L136 78 L146 88 L166 72 L150 40 L125 26 C118 46 82 46 75 26 Z",
      collar: "M75 26 C82 46 118 46 125 26",
      cx: 100, cy: 112, r: 24, size: 20
    },
    pants: {
      d: "M62 22 L138 22 L150 210 L110 210 L101 98 L91 210 L50 210 Z",
      collar: null,
      band: "M62 22 H138 V38 H62 Z",
      cx: 100, cy: 54, r: 13, size: 11
    },
    gown: {
      d: "M78 26 L122 26 L132 58 L150 208 L50 208 L68 58 Z",
      collar: "M78 26 C86 44 114 44 122 26",
      cx: 100, cy: 112, r: 22, size: 18
    }
  };

  const TYPE_LABEL = { tshirt: "T-Shirt", top: "Top", pants: "Pants", gown: "Gown" };

  function garment(type, color, ink, print) {
    const g = PATHS[type] || PATHS.tshirt;
    const collar = g.collar
      ? '<path d="' + g.collar + '" fill="none" stroke="' + ink + '" stroke-opacity="0.32" stroke-width="3"/>'
      : "";
    const band = g.band
      ? '<path d="' + g.band + '" fill="' + ink + '" fill-opacity="0.3"/>'
      : "";
    return (
      '<svg class="garment-svg" viewBox="0 0 200 220" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="' + TYPE_LABEL[type] + '">' +
      '<path d="' + g.d + '" fill="' + color + '"/>' +
      band +
      collar +
      '<circle cx="' + g.cx + '" cy="' + g.cy + '" r="' + g.r + '" fill="' + ink + '" fill-opacity="0.95"/>' +
      '<text x="' + g.cx + '" y="' + (g.cy + g.size * 0.35) + '" text-anchor="middle" font-family="Anton, Impact, sans-serif" font-size="' + g.size + '" fill="' + color + '">' + print + '</text>' +
      "</svg>"
    );
  }

  const heroProducts = [
    { name: "Crimson Pulse", price: "$29", color: "#e11d2a", ink: "#ffffff", print: "RT" },
    { name: "Onyx Ember", price: "$31", color: "#e11d2a", ink: "#ffffff", print: "X" },
    { name: "Scarlet Wave", price: "$30", color: "#e11d2a", ink: "#ffffff", print: "W" },
    { name: "Black Bolt", price: "$28", color: "#e11d2a", ink: "#ffffff", print: "B" },
    { name: "Ruby Strike", price: "$33", color: "#e11d2a", ink: "#ffffff", print: "05" },
    { name: "Midnight Core", price: "$30", color: "#e11d2a", ink: "#ffffff", print: "R" }
  ];

  const newUpcoming = [
    { type: "tshirt", name: "Crimson Tee", price: "$29", color: "#e11d2a", ink: "#ffffff", print: "RT" },
    { type: "pants", name: "Onyx Cargo", price: "$49", color: "#e11d2a", ink: "#ffffff", print: "C" },
    { type: "top", name: "Scarlet Crop", price: "$35", color: "#e11d2a", ink: "#ffffff", print: "T" },
    { type: "gown", name: "Ember Gown", price: "$89", color: "#e11d2a", ink: "#ffffff", print: "G" },
    { type: "tshirt", name: "Midnight Tee", price: "$27", color: "#e11d2a", ink: "#ffffff", print: "M" },
    { type: "pants", name: "Ruby Joggers", price: "$45", color: "#e11d2a", ink: "#ffffff", print: "J" },
    { type: "gown", name: "Black Gown", price: "$95", color: "#e11d2a", ink: "#ffffff", print: "B" }
  ];

  const oldProducts = [
    { type: "tshirt", name: "Classic Crimson", price: "$27", color: "#e11d2a", ink: "#ffffff", print: "RT" },
    { type: "tshirt", name: "Onyx Core", price: "$29", color: "#e11d2a", ink: "#ffffff", print: "OC" },
    { type: "pants", name: "Vintage Cargo", price: "$44", color: "#e11d2a", ink: "#ffffff", print: "V" },
    { type: "top", name: "Retro Tank", price: "$24", color: "#e11d2a", ink: "#ffffff", print: "R" },
    { type: "gown", name: "Classic Gown", price: "$85", color: "#e11d2a", ink: "#ffffff", print: "C" },
    { type: "tshirt", name: "Ruby Heat", price: "$33", color: "#e11d2a", ink: "#ffffff", print: "RH" }
  ];

  const ring = document.getElementById("heroRing");
  const dotsEl = document.getElementById("ringDots");
  const nameEl = document.getElementById("ringName");
  const priceEl = document.getElementById("ringPrice");
  const slides = [];
  const total = heroProducts.length;
  const step = 360 / total;
  let current = 0;

  heroProducts.forEach(function (p) {
    const card = document.createElement("div");
    card.className = "hero-card";
    card.innerHTML =
      '<div class="tee-wrap">' + garment("tshirt", p.color, p.ink, p.print) + "</div>" +
      '<span class="card-name">' + p.name + "</span>" +
      '<span class="card-price">' + p.price + "</span>";
    ring.appendChild(card);
    slides.push(card);
  });

  function radius() {
    return Math.max(190, Math.min(330, window.innerWidth * 0.27));
  }

  function layoutRing() {
    const r = radius();
    slides.forEach(function (card, i) {
      card.style.transform = "rotateY(" + i * step + "deg) translateZ(" + r + "px)";
    });
  }

  heroProducts.forEach(function (p, i) {
    const dot = document.createElement("button");
    dot.type = "button";
    dot.setAttribute("aria-label", "Show " + p.name);
    dot.addEventListener("click", function () {
      current = i;
      updateRing();
    });
    dotsEl.appendChild(dot);
  });

  function updateRing() {
    ring.style.transform = "rotateY(" + -current * step + "deg)";
    slides.forEach(function (card, i) {
      card.classList.toggle("active", i === current);
    });
    Array.prototype.forEach.call(dotsEl.children, function (d, i) {
      d.classList.toggle("active", i === current);
    });
    nameEl.textContent = heroProducts[current].name;
    priceEl.textContent = heroProducts[current].price;
  }

  const AUTO_MS = 3400;
  let autoTimer = null;

  function startAuto() {
    stopAuto();
    autoTimer = setInterval(function () {
      current = (current + 1) % total;
      updateRing();
    }, AUTO_MS);
  }

  function stopAuto() {
    if (autoTimer) clearInterval(autoTimer);
    autoTimer = null;
  }

  document.getElementById("ringNext").addEventListener("click", function () {
    current = (current + 1) % total;
    updateRing();
    startAuto();
  });
  document.getElementById("ringPrev").addEventListener("click", function () {
    current = (current - 1 + total) % total;
    updateRing();
    startAuto();
  });

  const stage = document.querySelector(".hero-stage");
  stage.addEventListener("mouseenter", stopAuto);
  stage.addEventListener("mouseleave", startAuto);

  layoutRing();
  updateRing();
  startAuto();

  let resizeTimer = null;
  window.addEventListener("resize", function () {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(layoutRing, 150);
  });

  const track = document.getElementById("newTrack");
  newUpcoming.forEach(function (p) {
    const el = document.createElement("article");
    el.className = "new-card reveal";
    el.innerHTML =
      '<span class="type-badge">' + TYPE_LABEL[p.type] + "</span>" +
      '<span class="new-badge">New</span>' +
      '<div class="tee-wrap">' + garment(p.type, p.color, p.ink, p.print) + "</div>" +
      '<div class="card-meta"><h3>' + p.name + '</h3><span class="price">' + p.price + "</span></div>";
    track.appendChild(el);
  });

  let scrollTimer = null;

  function startScroll() {
    stopScroll();
    scrollTimer = setInterval(function () {
      if (track.scrollWidth <= track.clientWidth) return;
      if (track.scrollLeft >= track.scrollWidth - track.clientWidth - 1) {
        track.scrollLeft = 0;
      } else {
        track.scrollLeft += 1;
      }
    }, 28);
  }

  function stopScroll() {
    if (scrollTimer) clearInterval(scrollTimer);
    scrollTimer = null;
  }

  track.addEventListener("mouseenter", stopScroll);
  track.addEventListener("mouseleave", startScroll);
  track.addEventListener("touchstart", stopScroll, { passive: true });

  document.getElementById("scrollLeft").addEventListener("click", function () {
    track.scrollBy({ left: -300, behavior: "smooth" });
  });
  document.getElementById("scrollRight").addEventListener("click", function () {
    track.scrollBy({ left: 300, behavior: "smooth" });
  });

  startScroll();

  const grid = document.getElementById("productGrid");
  oldProducts.forEach(function (p) {
    const el = document.createElement("article");
    el.className = "product-card reveal";
    el.innerHTML =
      '<span class="type-badge">' + TYPE_LABEL[p.type] + "</span>" +
      '<div class="tee-wrap">' + garment(p.type, p.color, p.ink, p.print) + "</div>" +
      '<div class="card-meta"><h3>' + p.name + '</h3><span class="price">' + p.price + "</span></div>" +
      '<div class="card-actions">' +
      '<button type="button" class="btn btn-buy" data-name="' + p.name + '">Buy Now</button>' +
      '<button type="button" class="btn btn-add" data-name="' + p.name + '">Add to Cart</button>' +
      "</div>";
    grid.appendChild(el);
  });

  const cartCount = document.getElementById("cartCount");
  let cart = 0;

  const toastEl = document.getElementById("toast");
  let toastTimer = null;

  function toast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toastEl.classList.remove("show");
    }, 2400);
  }

  grid.addEventListener("click", function (e) {
    const addBtn = e.target.closest(".btn-add");
    const buyBtn = e.target.closest(".btn-buy");
    if (addBtn) {
      cart += 1;
      cartCount.textContent = cart;
      toast('Added "' + addBtn.dataset.name + '" to cart');
    } else if (buyBtn) {
      toast('Starting checkout: "' + buyBtn.dataset.name + '"');
    }
  });

  const reviewList = document.getElementById("reviewList");
  const messageForm = document.getElementById("messageForm");

  messageForm.addEventListener("submit", function (e) {
    e.preventDefault();
    const name = messageForm.elements["name"].value.trim();
    const msg = messageForm.elements["message"].value.trim();
    if (!name || !msg) return;

    const safeName = name.replace(/[<>]/g, "");
    const card = document.createElement("article");
    card.className = "review-card reveal visible";
    card.innerHTML =
      '<div class="stars">★★★★★</div>' +
      "<p>\"" + msg.replace(/[<>]/g, "") + "\"</p>" +
      '<div class="reviewer"><span class="avatar">' + safeName.charAt(0).toUpperCase() + "</span>" +
      "<div><strong>" + safeName + "</strong><span>New suggestion</span></div></div>";
    reviewList.prepend(card);
    toast("Thanks " + safeName + "! Your message has been sent.");
    messageForm.reset();
  });

  const cartBtn = document.querySelector(".cart-btn");
  cartBtn.addEventListener("click", function () {
    toast(cart === 0 ? "Your cart is empty" : "Your cart has " + cart + " item(s)");
  });

  document.getElementById("year").textContent = new Date().getFullYear();

  document.querySelectorAll(".section-head, .review-card, .message-form, .reveal").forEach(function (el) {
    if (!el.classList.contains("reveal")) el.classList.add("reveal");
  });

  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    document.querySelectorAll(".reveal").forEach(function (el) {
      io.observe(el);
    });
  } else {
    document.querySelectorAll(".reveal").forEach(function (el) {
      el.classList.add("visible");
    });
  }
})();
