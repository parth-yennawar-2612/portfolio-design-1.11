/**
 * OFFICE OF THE DIRECTOR — INTERACTIVE PORTAL ENGINE
 * Accessible, zero-dependency interaction layer with institutional navigation,
 * filterable initiatives, dossier modal, governance pillars, and back-to-top control.
 */
(function initDirectorPortal() {
  const data = window.DIRECTOR_DATA;
  if (!data) return;

  const root = document.documentElement;
  const body = document.body;
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ------------------------------------------------------------------------
     1. THEME SWITCHER ("Ivory" Light / "Midnight" Dark)
     ------------------------------------------------------------------------ */
  const themeToggle = document.getElementById("theme-toggle");
  const themeLabel = document.getElementById("theme-label");

  function applyTheme(theme) {
    root.setAttribute("data-theme", theme);
    try {
      localStorage.setItem("director-portal-theme", theme);
    } catch {
      /* Storage may be unavailable in restricted contexts */
    }
    if (themeLabel) {
      themeLabel.textContent = theme === "dark" ? "Midnight" : "Ivory";
    }
    if (themeToggle) {
      themeToggle.setAttribute("aria-pressed", String(theme === "dark"));
    }
    document.dispatchEvent(new CustomEvent("themechange", { detail: theme }));
  }

  const initialTheme = root.getAttribute("data-theme") === "dark" ? "dark" : "light";
  if (themeLabel) {
    themeLabel.textContent = initialTheme === "dark" ? "Midnight" : "Ivory";
  }
  if (themeToggle) {
    themeToggle.setAttribute("aria-pressed", String(initialTheme === "dark"));
  }

  themeToggle?.addEventListener("click", () => {
    const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    applyTheme(next);
    showToast(`Display theme set to ${next === "dark" ? "Midnight Archive" : "Oxford Ivory"}`);
  });

  /* ------------------------------------------------------------------------
     2. FOOTER YEAR & SCROLL UI (Progress Bar, Sticky Header, Back to Top)
     ------------------------------------------------------------------------ */
  const footerYearEl = document.getElementById("footer-year");
  if (footerYearEl) footerYearEl.textContent = String(new Date().getFullYear());

  const header = document.getElementById("site-header");
  const scrollProgress = document.getElementById("scroll-progress");
  const backToTopBtn = document.getElementById("back-to-top");

  function updateScrollState() {
    const scrollY = window.scrollY || window.pageYOffset || 0;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const ratio = docHeight > 0 ? Math.min(1, Math.max(0, scrollY / docHeight)) : 0;

    if (scrollProgress) {
      scrollProgress.style.transform = `scaleX(${ratio})`;
    }
    if (header) {
      header.classList.toggle("is-scrolled", scrollY > 48);
    }
    if (backToTopBtn) {
      backToTopBtn.classList.toggle("is-visible", scrollY > 320);
    }
  }

  window.addEventListener("scroll", updateScrollState, { passive: true });
  window.addEventListener("resize", () => {
    updateScrollState();
    if (window.innerWidth > 820 && mobileDrawer?.classList.contains("is-open")) {
      setDrawerOpen(false);
    }
  }, { passive: true });
  updateScrollState();

  function scrollToTop() {
    window.scrollTo({
      top: 0,
      behavior: reducedMotion ? "auto" : "smooth"
    });
  }

  backToTopBtn?.addEventListener("click", scrollToTop);
  document.querySelectorAll("[data-scroll-top]").forEach((el) => {
    el.addEventListener("click", (e) => {
      e.preventDefault();
      scrollToTop();
    });
  });

  /* ------------------------------------------------------------------------
     3. MOBILE NAVIGATION DRAWER
     ------------------------------------------------------------------------ */
  const menuToggle = document.getElementById("menu-toggle");
  const mobileDrawer = document.getElementById("mobile-drawer");

  function syncOverlayState() {
    const modalOpen = Boolean(dossierModal?.classList.contains("is-open"));
    const drawerOpen = Boolean(mobileDrawer?.classList.contains("is-open"));
    const active = modalOpen || drawerOpen;
    body.classList.toggle("has-overlay", active);
    body.style.overflow = active ? "hidden" : "";
  }

  function setDrawerOpen(open) {
    if (!menuToggle || !mobileDrawer) return;
    menuToggle.classList.toggle("is-open", open);
    mobileDrawer.classList.toggle("is-open", open);
    menuToggle.setAttribute("aria-expanded", String(open));
    mobileDrawer.setAttribute("aria-hidden", String(!open));
    syncOverlayState();
  }

  menuToggle?.addEventListener("click", () => {
    const isOpen = mobileDrawer?.classList.contains("is-open");
    setDrawerOpen(!isOpen);
  });

  document.querySelectorAll(".mobile-link").forEach((link) => {
    link.addEventListener("click", () => setDrawerOpen(false));
  });

  /* ------------------------------------------------------------------------
     4. SCROLL REVEAL, ACTIVE NAV SPY & KEY INDICATOR COUNTERS
     ------------------------------------------------------------------------ */
  let countersStarted = false;
  function animateCounters() {
    if (countersStarted) return;
    countersStarted = true;

    document.querySelectorAll(".indicator-num[data-count]").forEach((el) => {
      const target = Number(el.getAttribute("data-count") || 0);
      const suffix = el.getAttribute("data-suffix") || "";
      if (reducedMotion) {
        el.textContent = `${target}${suffix}`;
        return;
      }

      const start = performance.now();
      const duration = 950;
      function step(now) {
        const progress = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = `${Math.round(target * eased)}${suffix}`;
        if (progress < 1) requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
    });
  }

  animateCounters();

  if ("IntersectionObserver" in window && !reducedMotion) {
    const revealObserver = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -36px 0px" }
    );

    document.querySelectorAll(".reveal").forEach((el) => revealObserver.observe(el));

    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = entry.target.getAttribute("id");
          document.querySelectorAll(".nav-link").forEach((link) => {
            const active = link.getAttribute("data-section") === id;
            link.classList.toggle("is-active", active);
            if (active) link.setAttribute("aria-current", "true");
            else link.removeAttribute("aria-current");
          });
        });
      },
      { rootMargin: "-20% 0px -65% 0px", threshold: 0 }
    );

    document.querySelectorAll("main section[id]").forEach((sec) => sectionObserver.observe(sec));
  } else {
    document.querySelectorAll(".reveal").forEach((el) => el.classList.add("is-visible"));
  }

  /* ------------------------------------------------------------------------
     5. STRATEGIC INITIATIVES GRID & EXECUTIVE DOSSIER MODAL
     ------------------------------------------------------------------------ */
  const initiativesGrid = document.getElementById("initiatives-grid");
  const filterButtons = document.querySelectorAll(".filter-btn");
  const countAllEl = document.getElementById("count-all");
  if (countAllEl) countAllEl.textContent = String(data.initiatives.length);

  let activeModalIndex = 0;
  let lastFocusedTrigger = null;

  function renderInitiatives(filter) {
    if (!initiativesGrid) return;
    const items =
      filter === "all"
        ? data.initiatives
        : data.initiatives.filter((item) => item.category === filter);

    initiativesGrid.innerHTML = items
      .map(
        (item, idx) => `
      <article
        class="initiative-card"
        data-initiative-id="${item.id}"
        tabindex="0"
        role="button"
        aria-label="Inspect dossier for ${item.title}"
        style="animation-delay: ${idx * 45}ms"
      >
        <div class="initiative-visual">
          <div class="initiative-visual-head">
            <span class="mono-label accent-text">${item.categoryLabel}</span>
            <span class="initiative-badge mono-label">${item.number} / ${item.year}</span>
          </div>
          ${item.svgIcon}
        </div>
        <div class="initiative-body">
          <div class="initiative-meta">
            <span class="mono-label">${item.department}</span>
          </div>
          <h3 class="initiative-title">${item.title}</h3>
          <p class="initiative-summary">${item.summary}</p>
          <div class="tag-row">
            ${item.tags.map((tag) => `<span class="tag-chip">${tag}</span>`).join("")}
          </div>
          <div class="initiative-footer">
            <span class="initiative-impact">${item.impact}</span>
            <span class="initiative-link">View Dossier <span aria-hidden="true">→</span></span>
          </div>
        </div>
      </article>`
      )
      .join("");

    initiativesGrid.querySelectorAll(".initiative-card").forEach((card) => {
      const open = () => openDossier(card.getAttribute("data-initiative-id"), card);
      card.addEventListener("click", open);
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          open();
        }
      });
    });

    updateScrollState();
  }

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.getAttribute("data-filter") || "all";
      filterButtons.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("active", active);
        b.setAttribute("aria-selected", String(active));
      });
      renderInitiatives(filter);
    });
  });

  renderInitiatives("all");

  const dossierModal = document.getElementById("dossier-modal");
  const modalPanel = dossierModal?.querySelector(".modal-panel");
  const modalBody = document.getElementById("modal-body");
  const modalIdEl = document.getElementById("modal-id");
  const modalYearEl = document.getElementById("modal-year");
  const modalCloseBtn = document.getElementById("modal-close");
  const modalPrevBtn = document.getElementById("modal-prev");
  const modalNextBtn = document.getElementById("modal-next");

  function renderModalContent(index) {
    const item = data.initiatives[index];
    if (!item || !modalBody) return;
    activeModalIndex = index;

    if (modalIdEl) modalIdEl.textContent = `DOSSIER // ${item.number} — ${item.department.toUpperCase()}`;
    if (modalYearEl) modalYearEl.textContent = `${item.year} · ${item.role.toUpperCase()}`;

    modalBody.innerHTML = `
      <div class="modal-diagram">${item.svgIcon}</div>
      <div class="modal-heading-block">
        <span class="mono-label accent-text">${item.categoryLabel}</span>
        <h2 class="modal-title" id="modal-title">${item.title}</h2>
        <p class="modal-lead">${item.summary}</p>
      </div>
      <div class="modal-metrics">
        ${item.metrics
          .map(
            (m) => `
          <div class="modal-metric-box">
            <strong>${m.value}</strong>
            <span class="mono-label">${m.label}</span>
          </div>`
          )
          .join("")}
      </div>
      <div class="modal-columns">
        <div class="modal-block">
          <span class="mono-label">01 / INSTITUTIONAL CONTEXT</span>
          <h3>Mandate &amp; Challenge</h3>
          <p>${item.challenge}</p>
        </div>
        <div class="modal-block">
          <span class="mono-label">02 / STRATEGIC APPROACH</span>
          <h3>Governance &amp; Execution</h3>
          <p>${item.approach}</p>
        </div>
      </div>
      <div class="modal-block">
        <span class="mono-label">03 / MEASURED OUTCOMES</span>
        <h3>Institutional Impact</h3>
        <ul>
          ${item.outcomes.map((o) => `<li>${o}</li>`).join("")}
        </ul>
      </div>
      <div class="modal-footer-bar">
        <div class="tag-row">
          ${item.tags.map((tag) => `<span class="tag-chip">${tag}</span>`).join("")}
        </div>
        <a href="#office" class="btn-primary" id="modal-correspond-btn">
          <span>Correspond with Office</span>
          <span aria-hidden="true">→</span>
        </a>
      </div>
    `;

    if (modalPanel) modalPanel.scrollTop = 0;

    modalBody.querySelector("#modal-correspond-btn")?.addEventListener("click", () => {
      closeDossier({ restoreFocus: false });
    });
  }

  function openDossier(id, triggerEl) {
    const idx = data.initiatives.findIndex((i) => i.id === id);
    if (idx === -1) return;
    lastFocusedTrigger = triggerEl || document.activeElement;
    renderModalContent(idx);
    dossierModal?.classList.add("is-open");
    dossierModal?.setAttribute("aria-hidden", "false");
    syncOverlayState();
    modalCloseBtn?.focus();
  }

  function closeDossier(options) {
    const restoreFocus = !options || options.restoreFocus !== false;
    dossierModal?.classList.remove("is-open");
    dossierModal?.setAttribute("aria-hidden", "true");
    syncOverlayState();
    if (restoreFocus && lastFocusedTrigger && typeof lastFocusedTrigger.focus === "function") {
      lastFocusedTrigger.focus();
    }
  }

  modalCloseBtn?.addEventListener("click", closeDossier);
  dossierModal?.addEventListener("click", (e) => {
    if (e.target === dossierModal) closeDossier();
  });

  modalPrevBtn?.addEventListener("click", () => {
    renderModalContent((activeModalIndex - 1 + data.initiatives.length) % data.initiatives.length);
  });

  modalNextBtn?.addEventListener("click", () => {
    renderModalContent((activeModalIndex + 1) % data.initiatives.length);
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (dossierModal?.classList.contains("is-open")) closeDossier();
      else if (mobileDrawer?.classList.contains("is-open")) setDrawerOpen(false);
    }
    if (dossierModal?.classList.contains("is-open")) {
      if (e.key === "ArrowLeft") modalPrevBtn?.click();
      if (e.key === "ArrowRight") modalNextBtn?.click();
      if (e.key === "Tab" && modalPanel) {
        const focusable = Array.from(
          modalPanel.querySelectorAll('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])')
        );
        if (focusable.length) {
          const first = focusable[0];
          const last = focusable[focusable.length - 1];
          if (e.shiftKey && document.activeElement === first) {
            e.preventDefault();
            last.focus();
          } else if (!e.shiftKey && document.activeElement === last) {
            e.preventDefault();
            first.focus();
          }
        }
      }
    }
  });

  /* ------------------------------------------------------------------------
     6. VISION & GOVERNANCE PILLARS
     ------------------------------------------------------------------------ */
  const pillarTabsEl = document.getElementById("pillar-tabs");
  const pillarStageEl = document.getElementById("pillar-stage");

  function renderPillars(activeIdx) {
    if (!pillarTabsEl || !pillarStageEl) return;

    pillarTabsEl.innerHTML = data.pillars
      .map(
        (pillar, idx) => `
      <button
        type="button"
        class="pillar-tab ${idx === activeIdx ? "is-active" : ""}"
        role="tab"
        aria-selected="${idx === activeIdx}"
        data-pillar-idx="${idx}"
      >
        <span class="pillar-num mono-label">${pillar.step}</span>
        <strong>${pillar.title}</strong>
      </button>`
      )
      .join("");

    const active = data.pillars[activeIdx];
    pillarStageEl.innerHTML = `
      <div class="panel-fade">
        <span class="mono-label accent-text">${active.subtitle}</span>
        <h3>${active.title}</h3>
        <p class="pillar-desc">${active.description}</p>
        <ul class="priority-list">
          ${active.priorities.map((p) => `<li>${p}</li>`).join("")}
        </ul>
      </div>
    `;

    pillarTabsEl.querySelectorAll(".pillar-tab").forEach((btn) => {
      btn.addEventListener("click", () => {
        renderPillars(Number(btn.getAttribute("data-pillar-idx")));
      });
    });
  }

  renderPillars(0);

  /* ------------------------------------------------------------------------
     7. ACADEMIC & ADMINISTRATIVE PORTFOLIO INSPECTOR
     ------------------------------------------------------------------------ */
  const domainListEl = document.getElementById("domain-list");
  const domainInspectorEl = document.getElementById("domain-inspector");

  function renderDomains(activeIdx) {
    if (!domainListEl || !domainInspectorEl) return;

    domainListEl.innerHTML = data.portfolioDomains
      .map(
        (d, idx) => `
      <button
        type="button"
        class="domain-btn ${idx === activeIdx ? "is-active" : ""}"
        data-domain-idx="${idx}"
      >
        <div class="domain-btn-top">
          <span class="mono-label accent-text">${d.code}</span>
          <span class="mono-label">${d.items.length} AREAS</span>
        </div>
        <h3>${d.title}</h3>
        <p>${d.tagline}</p>
      </button>`
      )
      .join("");

    const active = data.portfolioDomains[activeIdx];
    domainInspectorEl.innerHTML = `
      <div class="panel-fade">
        <span class="mono-label accent-text">${active.code}</span>
        <h3>${active.title}</h3>
        <p class="domain-notes">${active.notes}</p>
        <div class="domain-items-wrap">
          <span class="mono-label">KEY RESPONSIBILITIES &amp; FOCUS AREAS</span>
          <div class="domain-chip-grid">
            ${active.items.map((item) => `<span class="domain-chip">${item}</span>`).join("")}
          </div>
        </div>
      </div>
      <div class="benchmark-row">
        ${active.metrics
          .map(
            (m) => `
          <div class="benchmark-cell">
            <strong>${m.value}</strong>
            <span class="mono-label">${m.label}</span>
          </div>`
          )
          .join("")}
      </div>
    `;

    domainListEl.querySelectorAll(".domain-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        renderDomains(Number(btn.getAttribute("data-domain-idx")));
      });
    });
  }

  renderDomains(0);

  /* ------------------------------------------------------------------------
     8. LEADERSHIP TENURE LEDGER, ENDORSEMENTS & HONORS
     ------------------------------------------------------------------------ */
  const tenureTableEl = document.getElementById("tenure-table");
  if (tenureTableEl) {
    tenureTableEl.innerHTML = data.tenure
      .map(
        (row) => `
      <div class="tenure-row">
        <span class="mono-label tenure-period">${row.period}</span>
        <div class="tenure-details">
          <strong>${row.role}</strong>
          <span>${row.institution}</span>
        </div>
        <span class="tenure-location">${row.location}</span>
      </div>`
      )
      .join("");
  }

  const quoteEl = document.getElementById("endorsement-quote");
  const quoteCounterEl = document.getElementById("quote-counter");
  let quoteIdx = 0;

  function renderQuote(idx) {
    const q = data.endorsements[idx];
    if (!q || !quoteEl) return;
    quoteEl.innerHTML = `
      <div class="panel-fade">
        <p>“${q.quote}”</p>
        <div class="endorsement-author">
          <strong>${q.author}</strong>
          <span>${q.role}</span>
        </div>
      </div>
    `;
    if (quoteCounterEl) {
      quoteCounterEl.textContent = `0${idx + 1} / 0${data.endorsements.length}`;
    }
  }

  renderQuote(0);

  document.getElementById("prev-quote")?.addEventListener("click", () => {
    quoteIdx = (quoteIdx - 1 + data.endorsements.length) % data.endorsements.length;
    renderQuote(quoteIdx);
  });

  document.getElementById("next-quote")?.addEventListener("click", () => {
    quoteIdx = (quoteIdx + 1) % data.endorsements.length;
    renderQuote(quoteIdx);
  });

  const honorsStripEl = document.getElementById("honors-strip");
  if (honorsStripEl) {
    honorsStripEl.innerHTML = data.honors
      .map(
        (h) => `
      <div class="honor-card">
        <span class="mono-label accent-text">${h.badge}</span>
        <strong>${h.title}</strong>
        <span>${h.detail}</span>
      </div>`
      )
      .join("");
  }

  /* ------------------------------------------------------------------------
     9. OFFICE CORRESPONDENCE FORM & EMAIL COPY
     ------------------------------------------------------------------------ */
  const copyEmailBtn = document.getElementById("copy-email-btn");
  const copyBadge = document.getElementById("copy-badge");

  function fallbackCopyText(text) {
    const helper = document.createElement("textarea");
    helper.value = text;
    helper.setAttribute("readonly", "");
    helper.style.position = "fixed";
    helper.style.opacity = "0";
    document.body.appendChild(helper);
    helper.select();
    let ok = false;
    try {
      ok = document.execCommand("copy");
    } catch {
      ok = false;
    }
    document.body.removeChild(helper);
    return ok;
  }

  copyEmailBtn?.addEventListener("click", async () => {
    const email = "director.office@nias-mock.edu.in";
    let copied = false;
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(email);
        copied = true;
      } else {
        copied = fallbackCopyText(email);
      }
    } catch {
      copied = fallbackCopyText(email);
    }

    if (copied) {
      if (copyBadge) copyBadge.textContent = "Copied ✓";
      showToast("Official email address copied to clipboard");
      setTimeout(() => {
        if (copyBadge) copyBadge.textContent = "Copy";
      }, 2200);
    } else {
      showToast(`Official Email: ${email}`);
    }
  });

  const inquiryChips = document.querySelectorAll("#inquiry-type-chips .choice-chip");
  function setActiveInquiryChip(targetChip) {
    inquiryChips.forEach((chip) => {
      const active = chip === targetChip;
      chip.classList.toggle("active", active);
      chip.setAttribute("aria-checked", String(active));
    });
  }

  inquiryChips.forEach((chip) => {
    chip.addEventListener("click", () => setActiveInquiryChip(chip));
  });

  const inquiryForm = document.getElementById("office-form");
  const formFeedback = document.getElementById("form-feedback");

  inquiryForm?.querySelectorAll("input, textarea").forEach((field) => {
    field.addEventListener("input", () => {
      if (formFeedback?.classList.contains("is-error")) {
        formFeedback.textContent = "";
        formFeedback.className = "form-feedback mono-label";
      }
    });
  });

  inquiryForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    const senderName = document.getElementById("input-name")?.value.trim();
    const senderEmail = document.getElementById("input-email")?.value.trim();
    const orgName = document.getElementById("input-org")?.value.trim();
    const message = document.getElementById("input-message")?.value.trim();

    if (!senderName || !senderEmail || !message) {
      if (formFeedback) {
        formFeedback.className = "form-feedback mono-label is-error";
        formFeedback.textContent = "PLEASE COMPLETE ALL REQUIRED FIELDS.";
      }
      showToast("Please complete your name, official email, and message.");
      return;
    }

    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(senderEmail);
    if (!emailValid) {
      if (formFeedback) {
        formFeedback.className = "form-feedback mono-label is-error";
        formFeedback.textContent = "PLEASE ENTER A VALID EMAIL ADDRESS.";
      }
      showToast("Please enter a valid official email address.");
      return;
    }

    const category =
      document.querySelector("#inquiry-type-chips .choice-chip.active")?.getAttribute("data-value") ||
      "General Correspondence";

    if (formFeedback) {
      formFeedback.className = "form-feedback mono-label is-success";
      formFeedback.textContent = `CORRESPONDENCE LOGGED (MOCK) — ${category.toUpperCase()}.`;
    }
    showToast(
      `Thank you${orgName ? `, ${orgName}` : ""}. Your mock inquiry has been recorded.`
    );
    inquiryForm.reset();
    if (inquiryChips.length) setActiveInquiryChip(inquiryChips[0]);
  });

  /* ------------------------------------------------------------------------
     10. TOAST NOTIFICATION HELPER
     ------------------------------------------------------------------------ */
  const toastEl = document.getElementById("toast");
  let toastTimer = null;

  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove("is-visible");
    }, 3000);
  }
})();
