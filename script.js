/* ==========================================================================
   Hariom Dubey — Personal Portfolio Scripts
   Lightweight enhancements: mobile menu, active nav state, reveal, placeholders
   ========================================================================== */

(() => {
  "use strict";

  // Enable progressive reveal animations only when JavaScript is active
  document.documentElement.classList.add("js-enabled");

  const header = document.querySelector(".site-header");
  const navToggle = document.getElementById("nav-toggle");
  const navMenu = document.getElementById("nav-menu");
  const navLinks = Array.from(document.querySelectorAll(".nav-link"));
  const sections = Array.from(document.querySelectorAll("main section[id]"));
  const backToTopBtn = document.getElementById("back-to-top");
  const toastEl = document.getElementById("toast");

  const MOBILE_BREAKPOINT = 768;
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  let toastTimeoutId = null;

  /* -------------------- 1. Mobile Navigation Toggle -------------------- */
  function setMenuOpen(isOpen) {
    if (!navToggle || !navMenu) return;
    navToggle.setAttribute("aria-expanded", String(isOpen));
    navMenu.classList.toggle("is-open", isOpen);
  }

  if (navToggle && navMenu) {
    navToggle.addEventListener("click", () => {
      const isExpanded = navToggle.getAttribute("aria-expanded") === "true";
      setMenuOpen(!isExpanded);
    });

    // Close menu when a navigation link is selected
    navLinks.forEach((link) => {
      link.addEventListener("click", () => {
        setMenuOpen(false);
      });
    });

    // Close menu on Escape key
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && navMenu.classList.contains("is-open")) {
        setMenuOpen(false);
        navToggle.focus();
      }
    });

    // Close menu when clicking outside the header
    document.addEventListener("click", (event) => {
      if (
        navMenu.classList.contains("is-open") &&
        header &&
        !header.contains(event.target)
      ) {
        setMenuOpen(false);
      }
    });

    // Reset menu state if viewport resizes beyond mobile breakpoint
    window.addEventListener("resize", () => {
      if (window.innerWidth > MOBILE_BREAKPOINT && navMenu.classList.contains("is-open")) {
        setMenuOpen(false);
      }
    });
  }

  /* -------------------- 2. Sticky Header & Active Section Highlight -------------------- */
  function updateHeaderAndActiveLink() {
    if (header) {
      header.classList.toggle("is-scrolled", window.scrollY > 12);
    }

    if (sections.length === 0 || navLinks.length === 0) return;

    const headerHeight = header ? header.offsetHeight : 72;
    const scrollPosition = window.scrollY + headerHeight + 48;
    const atPageBottom =
      window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;

    let currentSectionId = sections[0].id;

    if (atPageBottom) {
      currentSectionId = sections[sections.length - 1].id;
    } else {
      for (const section of sections) {
        if (scrollPosition >= section.offsetTop) {
          currentSectionId = section.id;
        }
      }
    }

    navLinks.forEach((link) => {
      const targetId = link.getAttribute("href");
      link.classList.toggle("active", targetId === `#${currentSectionId}`);
    });
  }

  window.addEventListener("scroll", updateHeaderAndActiveLink, { passive: true });
  updateHeaderAndActiveLink();

  /* -------------------- 3. Smooth Back to Top -------------------- */
  if (backToTopBtn) {
    backToTopBtn.addEventListener("click", (event) => {
      event.preventDefault();
      window.scrollTo({
        top: 0,
        behavior: prefersReducedMotion.matches ? "auto" : "smooth",
      });
    });
  }

  /* -------------------- 4. Scroll Reveal Observer -------------------- */
  const revealElements = Array.from(document.querySelectorAll(".reveal"));

  if (revealElements.length > 0) {
    if ("IntersectionObserver" in window && !prefersReducedMotion.matches) {
      const revealObserver = new IntersectionObserver(
        (entries, observer) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              observer.unobserve(entry.target);
            }
          });
        },
        {
          threshold: 0.12,
          rootMargin: "0px 0px -30px 0px",
        }
      );

      revealElements.forEach((el) => revealObserver.observe(el));
    } else {
      revealElements.forEach((el) => el.classList.add("is-visible"));
    }
  }

  /* -------------------- 5. Editable Placeholder Link Feedback -------------------- */
  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add("is-visible");

    if (toastTimeoutId !== null) {
      window.clearTimeout(toastTimeoutId);
    }

    toastTimeoutId = window.setTimeout(() => {
      toastEl.classList.remove("is-visible");
      toastTimeoutId = null;
    }, 3800);
  }

  const placeholderLinks = Array.from(document.querySelectorAll("a[data-placeholder]"));

  placeholderLinks.forEach((link) => {
    link.addEventListener("click", (event) => {
      const href = link.getAttribute("href") || "";
      // Only intercept if href has not been updated to a real external/mailto URL
      if (href.startsWith("#")) {
        event.preventDefault();
        const hint = link.getAttribute("data-placeholder");
        showToast(`Placeholder link: ${hint}`);
      }
    });
  });
})();
