/* Fixed conversion rates from INR; update these values when reference rates change. */
const CURRENCY_CONFIG = {
  INR: { symbol: "₹", rate: 1, step: 100, locale: "en-IN" },
  USD: { symbol: "$", rate: 0.011, step: 10, locale: "en-US" },
  GBP: { symbol: "£", rate: 0.009, step: 10, locale: "en-GB" },
  AUD: { symbol: "A$", rate: 0.017, step: 10, locale: "en-AU" },
  CAD: { symbol: "C$", rate: 0.015, step: 10, locale: "en-CA" },
  EUR: { symbol: "€", rate: 0.010, step: 10, locale: "en-IE" }
};

(() => {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!reduceMotion && window.matchMedia("(pointer: fine)").matches) {
    let targetScroll = window.scrollY;
    let scrollFrame = 0;
    const smoothWheel = (event) => {
      if (event.ctrlKey || event.metaKey || event.target.closest("input, select, textarea, [contenteditable=true]")) return;
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (maxScroll <= 0) return;
      if (!scrollFrame) targetScroll = window.scrollY;
      const nextTarget = Math.max(0, Math.min(maxScroll, targetScroll + event.deltaY));
      if (nextTarget === targetScroll) return;
      event.preventDefault();
      targetScroll = nextTarget;
      if (scrollFrame) return;
      const animateScroll = () => {
        const difference = targetScroll - window.scrollY;
        if (Math.abs(difference) < 0.75) {
          window.scrollTo({ top: targetScroll, behavior: "instant" });
          scrollFrame = 0;
          return;
        }
        window.scrollTo({ top: window.scrollY + difference * 0.14, behavior: "instant" });
        scrollFrame = requestAnimationFrame(animateScroll);
      };
      scrollFrame = requestAnimationFrame(animateScroll);
    };
    window.addEventListener("wheel", smoothWheel, { passive: false });
    const resetScrollTarget = () => {
      if (scrollFrame) cancelAnimationFrame(scrollFrame);
      scrollFrame = 0;
      targetScroll = window.scrollY;
    };
    window.addEventListener("pointerdown", resetScrollTarget, { passive: true });
    window.addEventListener("keydown", resetScrollTarget);
  }
  const formatPrice = (base, currency) => {
    const config = CURRENCY_CONFIG[currency] || CURRENCY_CONFIG.INR;
    const rounded = Math.round((Number(base) * config.rate) / config.step) * config.step;
    return `${config.symbol}${new Intl.NumberFormat(config.locale, { maximumFractionDigits: 0 }).format(rounded)}`;
  };
  const selectedCurrency = () => {
    try {
      const stored = localStorage.getItem("gwd-currency");
      return CURRENCY_CONFIG[stored] ? stored : "INR";
    } catch {
      return "INR";
    }
  };
  const updatePrices = (currency) => {
    document.querySelectorAll(".currency-select").forEach((select) => { select.value = currency; });
    document.querySelectorAll("[data-price]").forEach((price) => { price.textContent = formatPrice(price.dataset.price, currency); });
  };
  const currentCurrency = selectedCurrency();
  updatePrices(currentCurrency);
  document.querySelectorAll(".currency-select").forEach((select) => {
    select.addEventListener("change", () => {
      const currency = CURRENCY_CONFIG[select.value] ? select.value : "INR";
      try { localStorage.setItem("gwd-currency", currency); } catch { /* Currency selection still works for this page. */ }
      updatePrices(currency);
    });
  });

  const menuButton = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".main-nav");
  if (menuButton && nav) {
    menuButton.addEventListener("click", () => {
      const open = menuButton.getAttribute("aria-expanded") === "true";
      menuButton.setAttribute("aria-expanded", String(!open));
      menuButton.setAttribute("aria-label", open ? "Open menu" : "Close menu");
      document.body.classList.toggle("menu-open", !open);
    });
    nav.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => {
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.setAttribute("aria-label", "Open menu");
      document.body.classList.remove("menu-open");
    }));
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && menuButton.getAttribute("aria-expanded") === "true") {
        menuButton.setAttribute("aria-expanded", "false");
        menuButton.setAttribute("aria-label", "Open menu");
        document.body.classList.remove("menu-open");
        menuButton.focus();
      }
    });
  }

  document.querySelectorAll(".faq-item summary").forEach((summary) => {
    summary.addEventListener("click", (event) => {
      const details = summary.parentElement;
      if (!details.open) {
        document.querySelectorAll(".faq-item[open]").forEach((item) => { if (item !== details) item.open = false; });
      }
    });
  });

  const preloader = document.querySelector(".preloader");
  if (preloader) {
    let seenLoader = false;
    try { seenLoader = Boolean(sessionStorage.getItem("gwd-seen-loader")); } catch { /* Continue with the loader when storage is unavailable. */ }
    if (reduceMotion || seenLoader) {
      preloader.remove();
    } else {
      let count = 0;
      const counter = preloader.querySelector(".preload-count");
      const line = preloader.querySelector(".preload-line i");
      const interval = window.setInterval(() => {
        count = Math.min(count + Math.ceil(Math.random() * 8), 100);
        counter.innerHTML = `${count}<span>%</span>`;
        line.style.width = `${count}%`;
        if (count >= 100) {
          clearInterval(interval);
          preloader.classList.add("preloader-done");
          try { sessionStorage.setItem("gwd-seen-loader", "1"); } catch { /* The curtain still completes without session storage. */ }
          window.setTimeout(() => preloader.remove(), 900);
        }
      }, 35);
    }
  }

  const revealItems = document.querySelectorAll(".reveal, .section-label, .service-row, .process-step, .workstream-grid article, .case-card");
  if (!reduceMotion && "IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries) => entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    }), { threshold: 0.12 });
    revealItems.forEach((item) => { item.classList.add("will-reveal"); observer.observe(item); });
  } else {
    revealItems.forEach((item) => item.classList.add("is-visible"));
  }

  if (!reduceMotion) {
    const parallaxImages = document.querySelectorAll(".case-image img");
    let parallaxFrame = 0;
    const updateParallax = () => {
      parallaxImages.forEach((image) => {
        const bounds = image.parentElement.getBoundingClientRect();
        const offset = Math.max(-18, Math.min(18, (bounds.top + bounds.height / 2 - window.innerHeight / 2) * -0.025));
        image.style.setProperty("--parallax-y", `${offset}px`);
      });
      parallaxFrame = 0;
    };
    window.addEventListener("scroll", () => {
      if (!parallaxFrame) parallaxFrame = requestAnimationFrame(updateParallax);
    }, { passive: true });
    updateParallax();
  }

  const counters = document.querySelectorAll("[data-count]");
  if (!reduceMotion && "IntersectionObserver" in window) {
    const countObserver = new IntersectionObserver((entries) => entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const element = entry.target;
      const target = Number(element.dataset.count);
      const start = performance.now();
      const duration = 1500;
      const tick = (now) => {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        const value = target % 1 ? (target * eased).toFixed(1) : Math.round(target * eased);
        element.textContent = `${value}${element.dataset.suffix || ""}`;
        if (progress < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
      countObserver.unobserve(element);
    }), { threshold: 0.5 });
    counters.forEach((counter) => countObserver.observe(counter));
  } else {
    counters.forEach((counter) => { counter.textContent = `${counter.dataset.count}${counter.dataset.suffix || ""}`; });
  }

  const cursor = document.querySelector(".cursor");
  if (cursor && window.matchMedia("(pointer: fine)").matches && !reduceMotion) {
    let x = 0, y = 0, tx = 0, ty = 0;
    window.addEventListener("pointermove", (event) => { tx = event.clientX; ty = event.clientY; }, { passive: true });
    const move = () => {
      x += (tx - x) * 0.18;
      y += (ty - y) * 0.18;
      cursor.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      requestAnimationFrame(move);
    };
    requestAnimationFrame(move);
    document.querySelectorAll("a, button, summary").forEach((target) => {
      target.addEventListener("pointerenter", () => {
        cursor.classList.add("cursor-active");
        cursor.querySelector("span").textContent = target.dataset.cursor || "VIEW";
      });
      target.addEventListener("pointerleave", () => cursor.classList.remove("cursor-active"));
    });
  } else if (cursor) cursor.remove();

  document.querySelectorAll(".contact-form").forEach((form) => {
    form.addEventListener("submit", (event) => {
      const error = form.querySelector(".form-error");
      const checked = form.querySelectorAll('input[name="services"]:checked');
      if (!checked.length) {
        event.preventDefault();
        error.hidden = false;
        error.textContent = "Choose at least one service so we can direct your enquiry.";
        form.querySelector(".service-checks").scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "center" });
      } else {
        error.hidden = true;
        error.textContent = "";
      }
    });
  });
})();
