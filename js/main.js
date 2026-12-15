import { siteConfig } from "./config.js";

/**
 * Inicializa Google Analytics 4 únicamente si está habilitado y tiene un ID válido.
 */
function initAnalytics() {
  const { enabled, measurementId } = siteConfig.analytics;
  if (!enabled || !measurementId || !/^G-[A-Z0-9]+$/i.test(measurementId.trim())) {
    return;
  }

  const cleanId = measurementId.trim();
  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(cleanId)}`;
  document.head.appendChild(script);

  window.dataLayer = window.dataLayer || [];
  function gtag() {
    window.dataLayer.push(arguments);
  }
  window.gtag = gtag;
  gtag("js", new Date());
  gtag("config", cleanId, { anonymize_ip: true });
}

/**
 * Registra eventos de conversión sin datos personales.
 */
export function trackEvent(eventName, params = {}) {
  if (typeof window.gtag === "function" && siteConfig.analytics.enabled) {
    window.gtag("event", eventName, params);
  }
}

/**
 * Controla la apertura y cierre accesible del menú de navegación móvil.
 */
function initMobileMenu() {
  const toggleBtn = document.querySelector("[data-nav-toggle]");
  const navMenu = document.querySelector("[data-nav-menu]");

  if (!toggleBtn || !navMenu) return;

  const setExpanded = (isOpen) => {
    toggleBtn.setAttribute("aria-expanded", String(isOpen));
    navMenu.classList.toggle("is-open", isOpen);
    document.body.classList.toggle("nav-open", isOpen);
  };

  toggleBtn.addEventListener("click", () => {
    const current = toggleBtn.getAttribute("aria-expanded") === "true";
    setExpanded(!current);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && toggleBtn.getAttribute("aria-expanded") === "true") {
      setExpanded(false);
      toggleBtn.focus();
    }
  });

  navMenu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      if (window.innerWidth < 960) {
        setExpanded(false);
      }
    });
  });
}

/**
 * Vincula medición de clics en canales de contacto y recursos externos.
 */
function initConversionTracking() {
  document.addEventListener("click", (event) => {
    const target = event.target.closest("[data-track]");
    if (!target) return;

    const eventName = target.getAttribute("data-track");
    const location = target.getAttribute("data-location") || "general";
    trackEvent(eventName, { link_location: location });
  });
}

/**
 * Marca la página activa en la navegación multipágina.
 */
function highlightCurrentNav() {
  const currentPath = window.location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll("[data-nav-menu] a").forEach((link) => {
    const href = link.getAttribute("href");
    if (href === currentPath || (currentPath === "" && href === "index.html")) {
      link.setAttribute("aria-current", "page");
      link.classList.add("is-active");
    }
  });
}

/**
 * Manejo elegante de imágenes pendientes de carga por parte del cliente.
 */
function initImageFallback() {
  document.querySelectorAll("img[data-fallback]").forEach((img) => {
    img.addEventListener("error", () => {
      const container = img.closest(".media-frame");
      if (container) {
        container.classList.add("is-placeholder");
        const label = img.getAttribute("data-fallback") || "Imagen pendiente en assets/";
        if (!container.querySelector(".media-placeholder-caption")) {
          const span = document.createElement("span");
          span.className = "media-placeholder-caption";
          span.textContent = label;
          container.appendChild(span);
        }
      }
      img.style.display = "none";
    });
  });
}

document.addEventListener("DOMContentLoaded", () => {
  initAnalytics();
  initMobileMenu();
  initConversionTracking();
  highlightCurrentNav();
  initImageFallback();
});
