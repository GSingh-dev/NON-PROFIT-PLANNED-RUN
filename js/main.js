/* =========================
   UFV Fun-Run Site JS
   main.js
   ========================= */

document.addEventListener("DOMContentLoaded", () => {
  /* -------------------------
     Mobile Nav Toggle - Enhanced UX
     ------------------------- */
  const body = document.body;
  const navToggle = document.querySelector(".nav-toggle");
  const siteNav = document.getElementById("site-nav");

  if (navToggle && siteNav) {
    const closeNav = () => {
      body.classList.remove("nav-open");
      navToggle.setAttribute("aria-expanded", "false");
      navToggle.focus(); // Return focus to hamburger
    };

    const openNav = () => {
      body.classList.add("nav-open");
      navToggle.setAttribute("aria-expanded", "true");
      // Move focus to first nav link
      const firstLink = siteNav.querySelector("a");
      if (firstLink) firstLink.focus();
    };

    navToggle.addEventListener("click", () => {
      if (body.classList.contains("nav-open")) {
        closeNav();
      } else {
        openNav();
      }
    });

    // Close nav when a link is clicked (mobile UX)
    siteNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        if (body.classList.contains("nav-open")) closeNav();
      });
    });

    // Close nav if user clicks outside header/nav
    document.addEventListener("click", (e) => {
      const header = document.querySelector(".site-header");
      if (!header) return;
      const clickedInsideHeader = header.contains(e.target);
      if (!clickedInsideHeader && body.classList.contains("nav-open")) {
        closeNav();
      }
    });

    // Close nav on ESC key
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && body.classList.contains("nav-open")) {
        closeNav();
      }
    });
  }

  /* -------------------------
     Interactive Agenda (auto-rotating slides)
     ------------------------- */
  const agendaSlides = document.querySelectorAll(".agenda-slide");
  const agendaDots = document.querySelectorAll(".agenda-dot");

  if (agendaSlides.length && agendaDots.length) {
    let currentAgendaIndex = 0;
    let agendaInterval;

    const showAgendaSlide = (index) => {
      // Clamp index within bounds
      index = index % agendaSlides.length;

      // Remove active from all slides and dots
      agendaSlides.forEach((slide) => slide.classList.remove("is-active"));
      agendaDots.forEach((dot) => dot.classList.remove("is-active"));

      // Add active to target slide and dot
      agendaSlides[index].classList.add("is-active");
      agendaDots[index].classList.add("is-active");

      currentAgendaIndex = index;
    };

    const nextAgendaSlide = () => {
      showAgendaSlide(currentAgendaIndex + 1);
    };

    const startAgendaRotation = () => {
      agendaInterval = setInterval(nextAgendaSlide, 5000);
    };

    const resetAgendaRotation = () => {
      clearInterval(agendaInterval);
      startAgendaRotation();
    };

    // Click handlers for dots
    agendaDots.forEach((dot) => {
      dot.addEventListener("click", () => {
        const target = parseInt(dot.getAttribute("data-agenda-target"), 10);
        showAgendaSlide(target);
        resetAgendaRotation();
      });
    });

    // Pause auto-rotate on hover (desktop)
    const agendaRight = document.querySelector(".agenda-right");
    if (agendaRight) {
      agendaRight.addEventListener("mouseenter", () => clearInterval(agendaInterval));
      agendaRight.addEventListener("mouseleave", () => startAgendaRotation());
    }

    // Start auto-rotation
    startAgendaRotation();
  }

  /* -------------------------
     Interactive Agenda Tabs (OLD - remove if not needed)
     ------------------------- */
  const agendaTabs = document.querySelectorAll(".agenda-tab");
  
  if (agendaTabs.length) {
    agendaTabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        const tabName = tab.getAttribute("data-tab");
        
        // Remove active from all tabs
        agendaTabs.forEach((t) => {
          t.classList.remove("active");
          t.setAttribute("aria-selected", "false");
        });
        
        // Remove active from all panels
        document.querySelectorAll(".agenda-panel").forEach((panel) => {
          panel.classList.remove("active");
        });
        
        // Add active to clicked tab and corresponding panel
        tab.classList.add("active");
        tab.setAttribute("aria-selected", "true");
        const panel = document.getElementById(`${tabName}-panel`);
        if (panel) panel.classList.add("active");
      });
    });
  }

  /* -------------------------
     FAQ Accordion
     ------------------------- */
  const faqItems = document.querySelectorAll(".faq-item");

  if (faqItems.length) {
    faqItems.forEach((item) => {
      const btn = item.querySelector(".faq-question");
      if (!btn) return;

      btn.addEventListener("click", () => {
        const isOpen = item.classList.contains("open");

        // Close all items first (single-open accordion)
        faqItems.forEach((other) => {
          other.classList.remove("open");
          const otherBtn = other.querySelector(".faq-question");
          if (otherBtn) otherBtn.setAttribute("aria-expanded", "false");
        });

        // Re-open clicked item if it was closed
        if (!isOpen) {
          item.classList.add("open");
          btn.setAttribute("aria-expanded", "true");
        }
      });
    });
  }

  /* -------------------------
     Join Form Validation
     ------------------------- */
  const joinForm = document.getElementById("join-form");
  const formStatus = document.getElementById("form-status");

  if (joinForm && formStatus) {
    joinForm.addEventListener("submit", (e) => {
      e.preventDefault();

      const data = new FormData(joinForm);
      const name = (data.get("name") || "").toString().trim();
      const email = (data.get("email") || "").toString().trim();
      const role = (data.get("role") || "").toString();

      const errors = [];

      if (!name) errors.push("Please enter your name.");
      if (!email) {
        errors.push("Please enter your UFV email.");
      } else {
        const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
        if (!emailOk) errors.push("Please enter a valid email.");
      }
      if (!role) errors.push("Please select your role.");

      if (errors.length) {
        formStatus.textContent = errors.join(" ");
        formStatus.style.color = "#b91c1c"; // red-ish
        return;
      }

      // Success (no real backend needed for assignment)
      formStatus.textContent =
        "Thanks! You’re on the list. We’ll email you launch details soon.";
      formStatus.style.color = "#15803d"; // green-ish

      joinForm.reset();
    });
  }
});
