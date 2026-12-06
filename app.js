/* ==========================================================================
   Kaisa Nuridin Personal Portfolio — Application Logic
   Handles i18n switching, mobile navigation, scroll reveals, and form validation.
   ========================================================================== */

(function () {
  "use strict";

  const SUPPORTED_LANGS = ["kk", "ru", "en"];
  const STORAGE_KEY = "kaisa_portfolio_lang";

  function getInitialLanguage() {
    const params = new URLSearchParams(window.location.search);
    const queryLang = params.get("lang");
    if (queryLang && SUPPORTED_LANGS.includes(queryLang)) {
      return queryLang;
    }
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved && SUPPORTED_LANGS.includes(saved)) {
        return saved;
      }
    } catch (_) {
      // Graceful fallback if localStorage is blocked
    }
    return "en";
  }

  let currentLang = getInitialLanguage();

  function applyLanguage(lang) {
    if (!SUPPORTED_LANGS.includes(lang) || !window.I18N_DATA || !window.I18N_DATA[lang]) {
      return;
    }
    currentLang = lang;
    const dict = window.I18N_DATA[lang];

    document.documentElement.lang = lang;
    if (dict.meta_title) {
      document.title = dict.meta_title;
    }
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc && dict.meta_desc) {
      metaDesc.setAttribute("content", dict.meta_desc);
    }

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (dict[key] !== undefined) {
        el.textContent = dict[key];
      }
    });

    document.querySelectorAll("[data-i18n-aria]").forEach((el) => {
      const key = el.getAttribute("data-i18n-aria");
      if (dict[key] !== undefined) {
        el.setAttribute("aria-label", dict[key]);
      }
    });

    document.querySelectorAll(".lang-btn").forEach((btn) => {
      const isActive = btn.getAttribute("data-lang") === lang;
      btn.classList.toggle("active", isActive);
      btn.setAttribute("aria-pressed", String(isActive));
    });

    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch (_) {
      // Ignore storage restrictions
    }

    // Update URL query param without reloading or losing scroll/hash position
    if (window.history && window.history.replaceState) {
      const url = new URL(window.location.href);
      url.searchParams.set("lang", lang);
      window.history.replaceState({}, "", url.toString());
    }
  }

  // Language switcher buttons
  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      applyLanguage(btn.getAttribute("data-lang"));
    });
  });

  // Mobile navigation drawer
  const menuToggle = document.getElementById("menu-toggle");
  const mainNav = document.getElementById("main-nav");

  if (menuToggle && mainNav) {
    menuToggle.addEventListener("click", () => {
      const isOpen = mainNav.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
    });

    mainNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        mainNav.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Scroll reveal animations
  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  }

  // Accessible client-side contact form validation
  const form = document.getElementById("contact-form");
  if (form) {
    const nameInput = document.getElementById("sender-name");
    const emailInput = document.getElementById("sender-email");
    const msgInput = document.getElementById("sender-message");
    const errName = document.getElementById("error-name");
    const errEmail = document.getElementById("error-email");
    const errMsg = document.getElementById("error-message");
    const statusBox = document.getElementById("form-status");

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const dict = window.I18N_DATA[currentLang] || window.I18N_DATA.en;

      let valid = true;
      errName.textContent = "";
      errEmail.textContent = "";
      errMsg.textContent = "";
      statusBox.textContent = "";
      statusBox.className = "form-status";

      if (!nameInput.value.trim() || nameInput.value.trim().length < 2) {
        errName.textContent = dict.err_name;
        valid = false;
      }
      if (!emailRegex.test(emailInput.value.trim())) {
        errEmail.textContent = dict.err_email;
        valid = false;
      }
      if (!msgInput.value.trim() || msgInput.value.trim().length < 10) {
        errMsg.textContent = dict.err_msg;
        valid = false;
      }

      if (valid) {
        statusBox.textContent = dict.form_ok;
        statusBox.classList.add("success");
        form.reset();
      } else {
        statusBox.textContent = dict.form_fix;
        statusBox.classList.add("error");
      }
    });
  }

  // Initialize language on load
  applyLanguage(currentLang);
})();
