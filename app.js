/* ==========================================================================
   WORLD IS CLASSROOM — Interactive Itinerary Explorer & Advisor UI
   4 quality scores (Fun, Education, Immersion, Wonder) + separated Cost & Difficulty.
   ========================================================================== */

(function () {
  "use strict";

  const state = {
    theme: "all",
    cost: "all",
    difficulty: "all",
    sort: "featured",
    compareIds: new Set()
  };

  const MAX_COMPARE = 3;

  // Escape helper for safe template interpolation
  function esc(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  // Render dollar sign tier with muted remaining signs for instant visual comparison
  function renderDollarTier(level) {
    const active = "$".repeat(level);
    const muted = "$".repeat(Math.max(0, 4 - level));
    return `<span class="card-pill-cost" aria-label="Cost tier ${level} of 4">${active}${muted ? `<span class="cost-muted" aria-hidden="true">${muted}</span>` : ""}</span>`;
  }

  // Render 3-dot Difficulty indicator (1=Easy, 2=Moderate, 3=Adventurous)
  function renderDifficultyDots(level, label) {
    let dots = "";
    for (let i = 1; i <= 3; i++) {
      dots += `<span class="diff-dot${i <= level ? " is-filled" : ""}" aria-hidden="true"></span>`;
    }
    return `<span class="diff-dots" role="img" aria-label="Difficulty: ${esc(label)} (${level} of 3)">${dots}</span>`;
  }

  // Render 5-segment score meter supporting 0.5 increments
  function renderScoreMeter(score, typeClass, label) {
    let pips = "";
    for (let i = 1; i <= 5; i++) {
      let pct = 0;
      if (score >= i) pct = 100;
      else if (score > i - 1) pct = Math.round((score - (i - 1)) * 100);
      pips += `<span class="score-pip" aria-hidden="true"><span class="score-pip-fill" style="inline-size:${pct}%"></span></span>`;
    }
    return `<div class="score-track ${typeClass}" role="img" aria-label="${esc(label)} score ${score.toFixed(1)} out of 5">${pips}</div>`;
  }

  // Toast notification
  let toastTimer = null;
  function showToast(msg) {
    const el = document.getElementById("toast");
    if (!el) return;
    el.textContent = msg;
    el.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      el.hidden = true;
    }, 3200);
  }

  // ==========================================================================
  // Adaptive Header Navigation (inline when it fits, native popover when narrow)
  // ==========================================================================
  function initAdaptiveNav() {
    const header = document.getElementById("site-header");
    const inner = header?.querySelector(".header-inner");
    const menu = document.getElementById("site-menu");
    if (!header || !inner || !menu) return;

    let lastWidth = 0;
    let isWide = false;

    function syncLayout(forceMeasure) {
      const currentWidth = header.clientWidth;
      if (!forceMeasure && !isWide && currentWidth <= lastWidth) {
        lastWidth = currentWidth;
        return;
      }
      lastWidth = currentWidth;

      const wasOpen = (() => {
        try {
          return menu.matches(":popover-open");
        } catch {
          return false;
        }
      })();

      header.classList.add("is-measuring");
      header.classList.add("is-wide");
      menu.removeAttribute("popover");

      const fits = inner.scrollWidth <= inner.clientWidth + 1;
      isWide = fits;

      if (!fits) {
        header.classList.remove("is-wide");
        menu.setAttribute("popover", "auto");
        if (wasOpen && typeof menu.showPopover === "function") {
          try {
            menu.showPopover();
          } catch {
            // ignore
          }
        }
      }

      requestAnimationFrame(() => {
        header.classList.remove("is-measuring");
      });
    }

    syncLayout(true);

    if ("ResizeObserver" in window) {
      const ro = new ResizeObserver(() => syncLayout(false));
      ro.observe(header);
      ro.observe(menu);
    }
    window.addEventListener("resize", () => syncLayout(true), { passive: true });
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => syncLayout(true));
    }

    // Sync aria-expanded on mobile popover button
    const menuBtn = header.querySelector(".menu-button");
    if (menuBtn) {
      menu.addEventListener("toggle", (e) => {
        menuBtn.setAttribute("aria-expanded", String(e.newState === "open"));
      });
    }

    // Close mobile popover when clicking an anchor link
    menu.addEventListener("click", (e) => {
      const link = e.target.closest("a, button");
      if (link && !isWide && typeof menu.hidePopover === "function") {
        try {
          menu.hidePopover();
        } catch {
          // ignore
        }
      }
    });

    // Update aria-current deterministically so only ONE link is active at a time
    const navLinks = Array.from(menu.querySelectorAll('a[href^="#"]'));
    const sections = navLinks
      .map((a) => ({ link: a, el: document.querySelector(a.getAttribute("href")) }))
      .filter((item) => item.el);

    if (sections.length) {
      let ticking = false;
      const updateActiveNav = () => {
        const marker = window.innerHeight * 0.28;
        let active = sections[0];
        for (const item of sections) {
          const rect = item.el.getBoundingClientRect();
          if (rect.top <= marker) active = item;
        }
        for (const item of sections) {
          if (item === active) item.link.setAttribute("aria-current", "page");
          else item.link.removeAttribute("aria-current");
        }
        ticking = false;
      };
      window.addEventListener(
        "scroll",
        () => {
          if (!ticking) {
            ticking = true;
            requestAnimationFrame(updateActiveNav);
          }
        },
        { passive: true }
      );
      updateActiveNav();
    }
  }

  // ==========================================================================
  // Fallback: light dismiss for <dialog closedby="any"> where unsupported
  // ==========================================================================
  function initDialogLightDismiss() {
    if ("closedBy" in HTMLDialogElement.prototype) return;

    const isOutside = (e, dialog) => {
      const r = dialog.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };

    for (const dialog of document.querySelectorAll('dialog[closedby="any"]')) {
      let pressedOutside = false;
      dialog.addEventListener("pointerdown", (e) => {
        pressedOutside = isOutside(e, dialog);
      });
      dialog.addEventListener("pointerup", (e) => {
        if (pressedOutside && isOutside(e, dialog)) dialog.close();
      });
    }
  }

  // ==========================================================================
  // Render Static Rubric, Cost Legend & Difficulty Legend
  // ==========================================================================
  function renderRubric() {
    const rubricGrid = document.getElementById("rubric-grid");
    if (rubricGrid) {
      rubricGrid.innerHTML = RUBRIC_DATA.map(
        (r) => `
        <article class="rubric-card">
          <div class="rubric-header">
            <h3 class="rubric-title">${esc(r.name)}</h3>
            <span class="rubric-swatch" style="background:${esc(r.color)}" aria-hidden="true"></span>
          </div>
          <p class="rubric-desc">${esc(r.desc)}</p>
          <ul class="rubric-scale">
            ${r.scale.map((s) => `<li><strong>${esc(s.level)}:</strong> ${esc(s.text)}</li>`).join("")}
          </ul>
        </article>`
      ).join("");
    }

    const costGrid = document.getElementById("cost-tiers");
    if (costGrid) {
      costGrid.innerHTML = COST_TIERS.map(
        (t) => `
        <div class="cost-tier">
          <span class="cost-symbol">${esc(t.symbol)}</span>
          <span class="cost-tier-name">${esc(t.name)}</span>
          <span class="cost-tier-range">${esc(t.range)}</span>
          <span class="cost-legend-note" style="margin-top:0.15rem">${esc(t.note)}</span>
        </div>`
      ).join("");
    }

    const diffGrid = document.getElementById("difficulty-tiers");
    if (diffGrid) {
      diffGrid.innerHTML = DIFFICULTY_TIERS.map(
        (d) => `
        <div class="diff-tier">
          <div class="diff-tier-head">
            ${renderDifficultyDots(d.level, d.name)}
            <span class="cost-tier-name">${esc(d.name)}</span>
          </div>
          <span class="cost-legend-note">${esc(d.note)}</span>
        </div>`
      ).join("");
    }
  }

  // ==========================================================================
  // Filter, Sort & Render Itinerary Cards
  // ==========================================================================
  function getFilteredItineraries() {
    let list = ITINERARIES.slice();

    if (state.theme !== "all") {
      list = list.filter((it) => it.themes.includes(state.theme));
    }

    if (state.cost !== "all") {
      const targetLevel = Number(state.cost);
      list = list.filter((it) => it.costLevel === targetLevel);
    }

    if (state.difficulty !== "all") {
      const targetDiff = Number(state.difficulty);
      list = list.filter((it) => it.difficultyLevel === targetDiff);
    }

    switch (state.sort) {
      case "education":
        list.sort((a, b) => b.scores.education - a.scores.education || b.scores.immersion - a.scores.immersion);
        break;
      case "immersion":
        list.sort((a, b) => b.scores.immersion - a.scores.immersion || b.scores.education - a.scores.education);
        break;
      case "wonder":
        list.sort((a, b) => b.scores.wonder - a.scores.wonder || b.scores.fun - a.scores.fun);
        break;
      case "fun":
        list.sort((a, b) => b.scores.fun - a.scores.fun || b.scores.wonder - a.scores.wonder);
        break;
      case "easy":
        list.sort((a, b) => a.difficultyLevel - b.difficultyLevel || b.scores.fun - a.scores.fun);
        break;
      case "cost-asc":
        list.sort((a, b) => a.costLevel - b.costLevel || b.scores.education - a.scores.education);
        break;
      case "cost-desc":
        list.sort((a, b) => b.costLevel - a.costLevel || b.scores.education - a.scores.education);
        break;
      default:
        break;
    }

    return list;
  }

  function renderCards() {
    const grid = document.getElementById("itinerary-grid");
    const countEl = document.getElementById("results-count");
    const resetBtn = document.getElementById("reset-filters-btn");
    if (!grid) return;

    const list = getFilteredItineraries();
    const isFiltered = state.theme !== "all" || state.cost !== "all" || state.difficulty !== "all";

    if (resetBtn) resetBtn.hidden = !isFiltered;
    if (countEl) {
      countEl.textContent = `Showing ${list.length} of ${ITINERARIES.length} itineraries`;
    }

    if (!list.length) {
      grid.innerHTML = `
        <div class="empty-state">
          <h3>No journeys match that combination yet</h3>
          <p>Try widening your budget, difficulty, or learning theme—or reach out and I can design a custom itinerary around your exact goals.</p>
          <button type="button" class="btn btn-secondary btn-sm" id="empty-reset-btn">Clear all filters</button>
        </div>`;
      document.getElementById("empty-reset-btn")?.addEventListener("click", resetFilters);
      return;
    }

    grid.innerHTML = list
      .map((it) => {
        const checked = state.compareIds.has(it.id);
        return `
        <article class="trip-card" data-id="${esc(it.id)}">
          <div class="card-media-wrap">
            <img src="${esc(it.image)}" alt="${esc(it.imageAlt)}" width="1152" height="864" loading="lazy">
            <div class="card-badges">
              <div class="card-badges-left">
                <span class="card-pill">${renderDollarTier(it.costLevel)}</span>
                <span class="card-pill">
                  ${renderDifficultyDots(it.difficultyLevel, it.difficultyLabel)}
                  <span>${esc(it.difficultyLabel)}</span>
                </span>
              </div>
              <span class="card-pill">${esc(it.duration)}</span>
            </div>
          </div>

          <div class="card-body">
            <div class="card-eyebrow">
              <span>${esc(it.destination)}</span>
              <span class="card-ages">${esc(it.ages)}</span>
            </div>
            <h3 class="card-title">${esc(it.title)}</h3>
          </div>

          <p class="card-summary">${esc(it.summary)}</p>

          <div class="card-scores" aria-label="Trip quality scores out of 5">
            <div class="score-cell score-fun">
              <div class="score-cell-head">
                <span class="score-label">Fun</span>
                <span class="score-num">${it.scores.fun.toFixed(1)}</span>
              </div>
              ${renderScoreMeter(it.scores.fun, "score-fun", "Fun")}
            </div>
            <div class="score-cell score-edu">
              <div class="score-cell-head">
                <span class="score-label">Education</span>
                <span class="score-num">${it.scores.education.toFixed(1)}</span>
              </div>
              ${renderScoreMeter(it.scores.education, "score-edu", "Education")}
            </div>
            <div class="score-cell score-imm">
              <div class="score-cell-head">
                <span class="score-label">Immersion</span>
                <span class="score-num">${it.scores.immersion.toFixed(1)}</span>
              </div>
              ${renderScoreMeter(it.scores.immersion, "score-imm", "Immersion")}
            </div>
            <div class="score-cell score-won">
              <div class="score-cell-head">
                <span class="score-label">Wonder</span>
                <span class="score-num">${it.scores.wonder.toFixed(1)}</span>
              </div>
              ${renderScoreMeter(it.scores.wonder, "score-won", "Wonder")}
            </div>
          </div>

          <div class="card-footer">
            <div class="card-stay-teaser">
              <strong>Stays:</strong>
              <span>${esc(it.featuredStay)} · ${esc(it.costRange)}</span>
            </div>
            <div class="card-actions">
              <button type="button" class="btn btn-primary btn-sm view-itinerary-btn" data-id="${esc(it.id)}">
                View Itinerary
              </button>
              <label class="compare-toggle">
                <input type="checkbox" class="compare-checkbox" data-id="${esc(it.id)}" ${checked ? "checked" : ""}>
                <span>Compare</span>
              </label>
            </div>
          </div>
        </article>`;
      })
      .join("");
  }

  function resetFilters() {
    state.theme = "all";
    state.cost = "all";
    state.difficulty = "all";
    state.sort = "featured";

    document.querySelectorAll("[data-theme]").forEach((btn) => {
      btn.setAttribute("aria-pressed", btn.dataset.theme === "all" ? "true" : "false");
    });
    document.querySelectorAll("[data-cost]").forEach((btn) => {
      btn.setAttribute("aria-pressed", btn.dataset.cost === "all" ? "true" : "false");
    });
    document.querySelectorAll("[data-difficulty]").forEach((btn) => {
      btn.setAttribute("aria-pressed", btn.dataset.difficulty === "all" ? "true" : "false");
    });
    const sortEl = document.getElementById("sort-select");
    if (sortEl) sortEl.value = "featured";

    renderCards();
  }

  function initFilters() {
    document.querySelectorAll("[data-theme]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.theme = btn.dataset.theme;
        document.querySelectorAll("[data-theme]").forEach((b) => {
          b.setAttribute("aria-pressed", b === btn ? "true" : "false");
        });
        renderCards();
      });
    });

    document.querySelectorAll("[data-cost]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.cost = btn.dataset.cost;
        document.querySelectorAll("[data-cost]").forEach((b) => {
          b.setAttribute("aria-pressed", b === btn ? "true" : "false");
        });
        renderCards();
      });
    });

    document.querySelectorAll("[data-difficulty]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.difficulty = btn.dataset.difficulty;
        document.querySelectorAll("[data-difficulty]").forEach((b) => {
          b.setAttribute("aria-pressed", b === btn ? "true" : "false");
        });
        renderCards();
      });
    });

    document.getElementById("sort-select")?.addEventListener("change", (e) => {
      state.sort = e.target.value;
      renderCards();
    });

    document.getElementById("reset-filters-btn")?.addEventListener("click", resetFilters);

    // Delegate card actions
    document.getElementById("itinerary-grid")?.addEventListener("click", (e) => {
      const viewBtn = e.target.closest(".view-itinerary-btn");
      if (viewBtn) {
        openItineraryDialog(viewBtn.dataset.id);
      }
    });

    document.getElementById("itinerary-grid")?.addEventListener("change", (e) => {
      const checkbox = e.target.closest(".compare-checkbox");
      if (!checkbox) return;
      const id = checkbox.dataset.id;

      if (checkbox.checked) {
        if (state.compareIds.size >= MAX_COMPARE) {
          checkbox.checked = false;
          showToast(`Compare up to ${MAX_COMPARE} itineraries at once.`);
          return;
        }
        state.compareIds.add(id);
      } else {
        state.compareIds.delete(id);
      }
      updateCompareTray();
    });
  }

  // ==========================================================================
  // Compare Tray & Side-by-Side Comparison Modal
  // ==========================================================================
  function updateCompareTray() {
    const tray = document.getElementById("compare-tray");
    const text = document.getElementById("compare-tray-text");
    const openBtn = document.getElementById("open-compare-btn");
    if (!tray || !text || !openBtn) return;

    const count = state.compareIds.size;
    tray.hidden = count === 0;
    text.textContent = count === 1 ? "1 selected — pick 1 more to compare" : `${count} selected to compare`;
    openBtn.disabled = count < 2;
    openBtn.style.opacity = count < 2 ? "0.55" : "1";
  }

  function openCompareDialog() {
    const selected = ITINERARIES.filter((it) => state.compareIds.has(it.id));
    if (selected.length < 2) return;

    const wrap = document.getElementById("compare-table-wrap");
    if (!wrap) return;

    const headCols = selected
      .map(
        (it) => `<th scope="col" class="compare-trip-head">
          ${esc(it.destination)}<br>
          <span style="font-size:0.95rem;font-weight:400;color:var(--ink-muted)">${esc(it.title.split(":")[0])}</span>
        </th>`
      )
      .join("");

    const row = (label, fn) =>
      `<tr><th scope="row">${label}</th>${selected.map((it) => `<td>${fn(it)}</td>`).join("")}</tr>`;

    wrap.innerHTML = `
      <table class="compare-table">
        <thead>
          <tr><th></th>${headCols}</tr>
        </thead>
        <tbody>
          ${row("Cost Tier", (it) => `<strong>${esc(it.costDisplay)}</strong><br><span style="color:var(--ink-muted);font-size:0.8125rem">${esc(it.costRange)}</span>`)}
          ${row("Difficulty", (it) => `<div style="display:flex;align-items:center;gap:0.45rem">${renderDifficultyDots(it.difficultyLevel, it.difficultyLabel)}<strong>${esc(it.difficultyLabel)}</strong></div>`)}
          ${row("Duration &amp; Ages", (it) => `${esc(it.duration)}<br><span style="color:var(--ink-muted)">${esc(it.ages)}</span>`)}
          ${row("Fun", (it) => `<strong class="tabular">${it.scores.fun.toFixed(1)} / 5</strong>${renderScoreMeter(it.scores.fun, "score-fun", "Fun")}`)}
          ${row("Education", (it) => `<strong class="tabular">${it.scores.education.toFixed(1)} / 5</strong>${renderScoreMeter(it.scores.education, "score-edu", "Education")}`)}
          ${row("Immersion", (it) => `<strong class="tabular">${it.scores.immersion.toFixed(1)} / 5</strong>${renderScoreMeter(it.scores.immersion, "score-imm", "Immersion")}`)}
          ${row("Wonder", (it) => `<strong class="tabular">${it.scores.wonder.toFixed(1)} / 5</strong>${renderScoreMeter(it.scores.wonder, "score-won", "Wonder")}`)}
          ${row("Featured Stay", (it) => esc(it.featuredStay))}
          ${row("Curriculum", (it) => it.curriculum.slice(0, 3).map((c) => esc(c)).join(", "))}
          ${row("", (it) => `<button type="button" class="btn btn-primary btn-sm compare-open-detail" data-id="${esc(it.id)}">View Full Plan</button>`)}
        </tbody>
      </table>`;

    wrap.querySelectorAll(".compare-open-detail").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.getElementById("compare-dialog")?.close();
        openItineraryDialog(btn.dataset.id);
      });
    });

    document.getElementById("compare-dialog")?.showModal();
  }

  // ==========================================================================
  // Full Itinerary Detail Dialog (with Accessible Tabs + Accordions)
  // ==========================================================================
  function openItineraryDialog(id) {
    const it = ITINERARIES.find((item) => item.id === id);
    if (!it) return;

    const dialog = document.getElementById("itinerary-dialog");
    const scroller = document.getElementById("itinerary-dialog-scroll");
    const content = document.getElementById("itinerary-dialog-content");
    const footer = document.getElementById("itinerary-dialog-footer");
    if (!dialog || !content || !footer) return;

    const hotelsHtml = it.hotels
      .map(
        (h) => `
        <article class="hotel-card">
          ${h.image ? `<div class="hotel-media"><img src="${esc(h.image)}" alt="${esc(h.imageAlt || h.name)}" width="900" height="600" loading="lazy"></div>` : ""}
          <div class="hotel-card-body">
            <div class="hotel-card-top">
              <h3 class="hotel-name">${esc(h.name)}</h3>
              <span class="hotel-cost">${esc(h.cost)}</span>
            </div>
            <div class="hotel-loc">${esc(h.location)} · ${esc(h.setup)}</div>
            <p class="hotel-why">${esc(h.why)}</p>
            <p class="hotel-perks"><strong>Fora Perks:</strong> ${esc(h.perks)}</p>
          </div>
        </article>`
      )
      .join("");

    const daysHtml = it.days
      .map(
        (d, idx) => `
        <details ${idx === 0 ? "open" : ""}>
          <summary>
            <span class="day-badge">${esc(d.day)}</span>
            <span class="day-title-text">${esc(d.title)}</span>
          </summary>
          <div class="day-content">
            <div class="day-stay-line"><strong>Overnight:</strong> ${esc(d.stay)}</div>
            <ul class="activity-list">
              ${d.activities.map((a) => `<li>${esc(a)}</li>`).join("")}
            </ul>
            <div class="field-prompt">
              <strong>Field Journal Prompt</strong>
              ${esc(d.prompt)}
            </div>
          </div>
        </details>`
      )
      .join("");

    content.innerHTML = `
      <div class="dialog-hero">
        <img src="${esc(it.image)}" alt="${esc(it.imageAlt)}" width="1152" height="864">
        <div class="dialog-hero-overlay">
          <div class="dialog-hero-meta">
            <span>${esc(it.destination)}</span>
            <span>·</span>
            <span>${esc(it.duration)}</span>
            <span>·</span>
            <span>${esc(it.costDisplay)}</span>
            <span>·</span>
            <span>${esc(it.difficultyLabel)}</span>
          </div>
          <h1 class="dialog-title" id="dialog-title">${esc(it.title)}</h1>
        </div>
      </div>

      <div class="dialog-body">
        <div class="modal-facts">
          <div class="fact-item">
            <span class="fact-label">Cost Band</span>
            <span class="fact-value">${esc(it.costDisplay)} · ${esc(it.costRange)}</span>
          </div>
          <div class="fact-item">
            <span class="fact-label">Difficulty</span>
            <span class="fact-value" style="display:flex;align-items:center;gap:0.45rem">${renderDifficultyDots(it.difficultyLevel, it.difficultyLabel)} ${esc(it.difficultyLabel)}</span>
          </div>
          <div class="fact-item">
            <span class="fact-label">Recommended Ages</span>
            <span class="fact-value">${esc(it.ages)}</span>
          </div>
          <div class="fact-item">
            <span class="fact-label">Best Window</span>
            <span class="fact-value">${esc(it.bestSeason)}</span>
          </div>
        </div>

        <p style="font-size:0.84rem;color:var(--ink-muted);margin-top:0.85rem;line-height:1.55">
          <strong>Pacing &amp; Logistics Note:</strong> ${esc(it.difficultyNote)}
        </p>

        <div class="modal-scores" aria-label="4-part quality score breakdown">
          <div class="modal-score-box is-fun">
            <div class="modal-score-top">
              <span class="modal-score-name" style="color:var(--score-fun)">Fun</span>
              <span class="modal-score-val tabular">${it.scores.fun.toFixed(1)}<span style="font-size:0.9rem;color:var(--ink-muted)">/5</span></span>
            </div>
            ${renderScoreMeter(it.scores.fun, "score-fun", "Fun")}
            <p class="modal-score-note">${esc(it.scores.funNote)}</p>
          </div>
          <div class="modal-score-box is-edu">
            <div class="modal-score-top">
              <span class="modal-score-name" style="color:var(--score-edu)">Education</span>
              <span class="modal-score-val tabular">${it.scores.education.toFixed(1)}<span style="font-size:0.9rem;color:var(--ink-muted)">/5</span></span>
            </div>
            ${renderScoreMeter(it.scores.education, "score-edu", "Education")}
            <p class="modal-score-note">${esc(it.scores.educationNote)}</p>
          </div>
          <div class="modal-score-box is-imm">
            <div class="modal-score-top">
              <span class="modal-score-name" style="color:var(--score-imm)">Immersion</span>
              <span class="modal-score-val tabular">${it.scores.immersion.toFixed(1)}<span style="font-size:0.9rem;color:var(--ink-muted)">/5</span></span>
            </div>
            ${renderScoreMeter(it.scores.immersion, "score-imm", "Immersion")}
            <p class="modal-score-note">${esc(it.scores.immersionNote)}</p>
          </div>
          <div class="modal-score-box is-won">
            <div class="modal-score-top">
              <span class="modal-score-name" style="color:var(--score-won)">Wonder</span>
              <span class="modal-score-val tabular">${it.scores.wonder.toFixed(1)}<span style="font-size:0.9rem;color:var(--ink-muted)">/5</span></span>
            </div>
            ${renderScoreMeter(it.scores.wonder, "score-won", "Wonder")}
            <p class="modal-score-note">${esc(it.scores.wonderNote)}</p>
          </div>
        </div>

        <!-- Accessible Tabs -->
        <div class="modal-tabs-wrap">
          <div class="modal-tablist" role="tablist" aria-label="Itinerary sections">
            <button type="button" role="tab" class="modal-tab" id="tab-stays" aria-selected="true">Stays</button>
            <button type="button" role="tab" class="modal-tab" id="tab-days" aria-selected="false" tabindex="-1">Day-by-Day</button>
            <button type="button" role="tab" class="modal-tab" id="tab-prep" aria-selected="false" tabindex="-1">Prep List</button>
          </div>

          <div role="tabpanel" id="panel-stays" aria-labelledby="tab-stays" tabindex="0">
            <div class="modal-panel-inner">
              <p style="font-size:0.95rem;color:var(--ink-soft);line-height:1.68">${esc(it.summary)} ${esc(it.costNote)}</p>
              <div>
                <h2 style="font-family:var(--font-sans);font-size:0.75rem;text-transform:uppercase;letter-spacing:0.1em;font-weight:700;color:var(--ink-muted);margin-bottom:0.65rem">Curriculum Connections</h2>
                <div class="tag-list">
                  ${it.curriculum.map((c) => `<span class="subject-tag">${esc(c)}</span>`).join("")}
                </div>
              </div>
              <div>
                <h2 style="font-family:var(--font-sans);font-size:0.75rem;text-transform:uppercase;letter-spacing:0.1em;font-weight:700;color:var(--ink-muted);margin-bottom:0.75rem">Hotel Suggestions &amp; Fora Perks</h2>
                <div class="hotel-grid">${hotelsHtml}</div>
              </div>
            </div>
          </div>

          <div role="tabpanel" id="panel-days" aria-labelledby="tab-days" hidden>
            <div class="modal-panel-inner">
              <div class="accordion-controls">
                <span class="accordion-controls-note">${it.days.length} curated stages with hands-on activities &amp; journal prompts</span>
                <button type="button" class="btn btn-secondary btn-sm" id="toggle-all-days" aria-expanded="false">Expand all</button>
              </div>
              <div class="day-accordion" id="modal-day-accordion">
                ${daysHtml}
              </div>
              <div class="gyg-widget-section">
                <div class="gyg-widget-head">
                  <h3>Bookable Tours &amp; Tickets</h3>
                  <span class="gyg-widget-note">Curated for ${esc(it.gygQuery || it.destination)} via GetYourGuide</span>
                </div>
                <div
                  data-gyg-href="https://widget.getyourguide.com/default/activities.frame"
                  data-gyg-locale-code="en-US"
                  data-gyg-widget="activities"
                  data-gyg-number-of-items="3"
                  data-gyg-partner-id="RKGTD04"
                  data-gyg-q="${esc(it.gygQuery || it.destination)}"
                ></div>
              </div>
            </div>
          </div>

          <div role="tabpanel" id="panel-prep" aria-labelledby="tab-prep" hidden>
            <div class="modal-panel-inner">
              <div class="prep-grid">
                <div class="prep-card">
                  <h4>Younger Explorers</h4>
                  <ul>${it.prep.younger.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>
                </div>
                <div class="prep-card">
                  <h4>Tweens &amp; Teens</h4>
                  <ul>${it.prep.older.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>
                </div>
                <div class="prep-card">
                  <h4>Smart Packing Notes</h4>
                  <ul>${it.prep.packing.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;

    footer.innerHTML = `
      <div class="dialog-footer-price">
        <span>Estimated family of 4 (excl. flights)</span>
        <strong>${esc(it.costDisplay)} · ${esc(it.costRange)} · ${esc(it.difficultyLabel)}</strong>
      </div>
      <div style="display:flex;gap:0.6rem;flex-wrap:wrap">
        <button type="button" class="btn btn-secondary btn-sm" id="modal-close-footer">Close</button>
        <button type="button" class="btn btn-accent btn-sm" id="modal-request-btn">Customize This Itinerary</button>
      </div>
    `;

    function refreshGetYourGuideWidget() {
      const widgetHost = content.querySelector("[data-gyg-widget]");
      if (!widgetHost || widgetHost.querySelector("iframe")) return;
      document.querySelectorAll('script[data-gyg-dynamic="true"]').forEach((s) => s.remove());
      const script = document.createElement("script");
      script.src = "https://widget.getyourguide.com/dist/pa.umd.production.min.js";
      script.async = true;
      script.dataset.gygPartnerId = "RKGTD04";
      script.dataset.gygDynamic = "true";
      document.body.appendChild(script);
    }

    // Wire tabs with keyboard ArrowLeft / ArrowRight / Home / End
    const tabs = Array.from(content.querySelectorAll('[role="tab"]'));
    const panels = Array.from(content.querySelectorAll('[role="tabpanel"]'));

    function activateTab(selectedTab, focus = false) {
      tabs.forEach((tab, idx) => {
        const isSelected = tab === selectedTab;
        tab.setAttribute("aria-selected", String(isSelected));
        tab.setAttribute("tabindex", isSelected ? "0" : "-1");
        panels[idx].hidden = !isSelected;
        if (isSelected) panels[idx].setAttribute("tabindex", "0");
        else panels[idx].removeAttribute("tabindex");
      });
      if (selectedTab.id === "tab-days") {
        refreshGetYourGuideWidget();
      }
      if (focus) selectedTab.focus();
      selectedTab.scrollIntoView({ block: "nearest", inline: "nearest" });
    }

    tabs.forEach((tab, idx) => {
      tab.addEventListener("click", () => activateTab(tab));
      tab.addEventListener("keydown", (e) => {
        let next = null;
        if (e.key === "ArrowRight") next = tabs[(idx + 1) % tabs.length];
        else if (e.key === "ArrowLeft") next = tabs[(idx - 1 + tabs.length) % tabs.length];
        else if (e.key === "Home") next = tabs[0];
        else if (e.key === "End") next = tabs[tabs.length - 1];
        if (next) {
          e.preventDefault();
          activateTab(next, true);
        }
      });
    });

    // Wire Accordion Expand/Collapse All
    const toggleAllBtn = content.querySelector("#toggle-all-days");
    const accordion = content.querySelector("#modal-day-accordion");
    if (toggleAllBtn && accordion) {
      const syncBtn = () => {
        const items = Array.from(accordion.querySelectorAll("details"));
        const allOpen = items.every((d) => d.open);
        toggleAllBtn.setAttribute("aria-expanded", String(allOpen));
        toggleAllBtn.textContent = allOpen ? "Collapse all" : "Expand all";
      };
      toggleAllBtn.addEventListener("click", () => {
        const shouldExpand = toggleAllBtn.getAttribute("aria-expanded") !== "true";
        accordion.querySelectorAll("details").forEach((d) => {
          d.open = shouldExpand;
        });
        syncBtn();
      });
      accordion.addEventListener("toggle", syncBtn, { capture: true });
    }

    // Footer buttons
    footer.querySelector("#modal-close-footer")?.addEventListener("click", () => dialog.close());
    footer.querySelector("#modal-request-btn")?.addEventListener("click", () => {
      dialog.close();
      openInquiryDialog(it.id, it.costDisplay);
    });

    dialog.showModal();
    if (scroller) {
      scroller.scrollTop = 0;
      requestAnimationFrame(() => {
        scroller.scrollTop = 0;
      });
    }
    document.getElementById("close-itinerary-btn")?.focus({ preventScroll: true });
  }

  // ==========================================================================
  // Custom Trip Inquiry Form Modal
  // ==========================================================================
  function initInquiryDialog() {
    const select = document.getElementById("inq-itinerary");
    if (select) {
      ITINERARIES.forEach((it) => {
        const opt = document.createElement("option");
        opt.value = it.id;
        opt.textContent = `${it.title} (${it.costDisplay})`;
        select.appendChild(opt);
      });
    }

    const dialog = document.getElementById("inquiry-dialog");
    const form = document.getElementById("inquiry-form");
    const success = document.getElementById("inquiry-success");
    const successMsg = document.getElementById("inquiry-success-msg");

    const fields = [
      { id: "inq-name", err: "err-name", msg: "Please share your name so I know who to reply to." },
      { id: "inq-email", err: "err-email", msg: "Please enter a valid email address." },
      { id: "inq-ages", err: "err-ages", msg: "Please list travelers and approximate kids' ages." }
    ];

    function validateField(f) {
      const input = document.getElementById(f.id);
      const errEl = document.getElementById(f.err);
      if (!input || !errEl) return true;
      const valid = input.checkValidity();
      input.setAttribute("aria-invalid", valid ? "false" : "true");
      if (valid) {
        errEl.hidden = true;
        errEl.textContent = "";
      } else {
        errEl.hidden = false;
        errEl.textContent = f.msg;
      }
      return valid;
    }

    fields.forEach((f) => {
      const input = document.getElementById(f.id);
      if (!input) return;
      input.addEventListener("blur", () => {
        if (input.value.trim() !== "") validateField(f);
      });
      input.addEventListener("input", () => {
        if (input.getAttribute("aria-invalid") === "true") validateField(f);
      });
    });

    const submitBtn = document.getElementById("inquiry-submit-btn");
    const submitError = document.getElementById("inquiry-submit-error");
    const fallbackActions = document.getElementById("inquiry-fallback-actions");

    function buildBriefText(data, chosenTrip) {
      const lines = [
        "WORLD IS CLASSROOM — Custom Family Trip Brief",
        `Advisor: ${typeof ADVISOR_CONTACT !== "undefined" ? ADVISOR_CONTACT.advisorName : "Joyce C.Y. Lau"}`,
        `Parent Name: ${String(data.get("name") || "").trim()}`,
        `Reply Email: ${String(data.get("email") || "").trim()}`,
        `Kids' Ages & Timing: ${String(data.get("ages") || "").trim() || "Flexible"}`,
        `Budget Tier: ${String(data.get("budget") || "$$")}`,
        `Starting Itinerary: ${chosenTrip ? chosenTrip.title : "Custom Route"}`,
        `Learning Focus: ${String(data.get("focus") || "").trim() || "Open"}`,
        `Notes: ${String(data.get("notes") || "").trim() || "None"}`
      ];
      return lines.join("\n");
    }

    function getInquiryEndpoint() {
      if (typeof ADVISOR_CONTACT === "undefined") return "";
      if (ADVISOR_CONTACT.inquiryEndpoint) return ADVISOR_CONTACT.inquiryEndpoint.trim();
      if (ADVISOR_CONTACT.email) return `https://formsubmit.co/ajax/${encodeURIComponent(ADVISOR_CONTACT.email.trim())}`;
      return "";
    }

    form?.addEventListener("submit", async (e) => {
      e.preventDefault();
      if (submitError) {
        submitError.hidden = true;
        submitError.textContent = "";
      }

      let firstInvalid = null;
      for (const f of fields) {
        const ok = validateField(f);
        if (!ok && !firstInvalid) firstInvalid = document.getElementById(f.id);
      }
      if (firstInvalid) {
        firstInvalid.focus();
        return;
      }

      const data = new FormData(form);
      const name = String(data.get("name") || "").trim();
      const email = String(data.get("email") || "").trim();
      const budget = String(data.get("budget") || "$$");
      const chosenId = String(data.get("itinerary") || "");
      const chosenTrip = ITINERARIES.find((i) => i.id === chosenId);
      const briefText = buildBriefText(data, chosenTrip);
      const endpoint = getInquiryEndpoint();

      if (endpoint) {
        if (submitBtn) {
          submitBtn.disabled = true;
          submitBtn.textContent = "Sending Request…";
        }
        const controller = new AbortController();
        const slowHintId = setTimeout(() => {
          if (submitBtn && submitBtn.disabled) submitBtn.textContent = "Still Sending…";
        }, 6000);
        const timeoutId = setTimeout(() => controller.abort(), 45000);
        try {
          const payload = {
            _subject: `World Is Classroom Inquiry: ${chosenTrip ? chosenTrip.title : "Custom Family Trip"} (${name})`,
            _replyto: email,
            _template: "table",
            name,
            email,
            ages: String(data.get("ages") || "").trim(),
            budget,
            itinerary: chosenTrip ? chosenTrip.title : "Custom / Surprise Me",
            focus: String(data.get("focus") || "").trim(),
            notes: String(data.get("notes") || "").trim()
          };
          const res = await fetch(endpoint, {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Accept: "application/json"
            },
            body: JSON.stringify(payload),
            signal: controller.signal
          });
          clearTimeout(slowHintId);
          clearTimeout(timeoutId);
          const result = await res.json().catch(() => ({}));
          if (!res.ok || result.success === false || result.success === "false") {
            throw new Error(result.message || `HTTP ${res.status}`);
          }
          form.hidden = true;
          if (fallbackActions) {
            fallbackActions.hidden = true;
            fallbackActions.innerHTML = "";
          }
          if (success && successMsg) {
            success.hidden = false;
            successMsg.textContent = chosenTrip
              ? `Thanks, ${name}! Your tailored brief for ${chosenTrip.title} (${budget}) has been sent to Joyce C.Y. Lau. Expect a personal reply at ${email} within 1–2 business days.`
              : `Thanks, ${name}! Your custom family travel brief (${budget}) has been sent to Joyce C.Y. Lau. Expect a personal reply at ${email} within 1–2 business days.`;
          }
        } catch (err) {
          clearTimeout(slowHintId);
          clearTimeout(timeoutId);
          const advisorEmail = typeof ADVISOR_CONTACT !== "undefined" ? ADVISOR_CONTACT.email : "";
          const subject = encodeURIComponent(`World Is Classroom Inquiry: ${chosenTrip ? chosenTrip.title : "Custom Family Trip"} (${name})`);
          const body = encodeURIComponent(briefText);
          const mailtoHref = advisorEmail ? `mailto:${advisorEmail}?subject=${subject}&body=${body}` : "";
          const needsActivation = String(err?.message || "").toLowerCase().includes("activation");

          if (submitError) {
            submitError.innerHTML = needsActivation
              ? `FormSubmit is waiting for one-time email activation at <strong>${escapeHtml(advisorEmail)}</strong>. Meanwhile, you can send your brief directly below:`
              : `The form server is taking longer than expected. Your request may still be delivering, or you can send it directly in one click below:`;
            submitError.hidden = false;
          }
          if (fallbackActions) {
            fallbackActions.hidden = false;
            fallbackActions.innerHTML = `
              ${mailtoHref ? `<a class="btn btn-secondary btn-sm" href="${mailtoHref}">Open Email App</a>` : ""}
              <button type="button" class="btn btn-ghost btn-sm" id="copy-brief-inline-btn">Copy Trip Brief</button>
            `;
            document.getElementById("copy-brief-inline-btn")?.addEventListener("click", async () => {
              try {
                await navigator.clipboard.writeText(briefText);
                showToast("Trip brief copied to clipboard.");
              } catch (_) {
                showToast("Brief ready—please copy your details.");
              }
            });
            // Move fallback actions inside the form temporarily so they're visible below the error
            if (submitError && fallbackActions.parentElement !== form) {
              submitError.insertAdjacentElement("afterend", fallbackActions);
            }
          }
        } finally {
          if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.textContent = "Send Custom Trip Request";
          }
        }
        return;
      }

      // Direct brief-ready fallback when advisor email/webhook is not yet configured
      try {
        localStorage.setItem("wic_last_inquiry", briefText);
      } catch (_) {}

      form.hidden = true;
      if (success && successMsg) {
        success.hidden = false;
        successMsg.textContent = chosenTrip
          ? `Thanks, ${name}! Your tailored brief for ${chosenTrip.title} (${budget}) is ready. Copy it below to message @world.is.classroom on Instagram, or add Joyce's advisor email in data.js to enable one-click inbox delivery.`
          : `Thanks, ${name}! Your custom family travel brief (${budget}) is ready. Copy it below to message @world.is.classroom on Instagram, or add Joyce's advisor email in data.js to enable one-click inbox delivery.`;
      }
      if (fallbackActions) {
        fallbackActions.hidden = false;
        fallbackActions.innerHTML = `<button type="button" class="btn btn-secondary btn-sm" id="copy-brief-btn">Copy Trip Brief</button>`;
        const copyBtn = document.getElementById("copy-brief-btn");
        copyBtn?.addEventListener("click", async () => {
          try {
            await navigator.clipboard.writeText(briefText);
            showToast("Trip brief copied to clipboard.");
          } catch (_) {
            showToast("Brief saved—select and copy your details.");
          }
        });
      }
    });

    document.getElementById("inquiry-done-btn")?.addEventListener("click", () => {
      dialog?.close();
    });

    document.getElementById("close-inquiry-btn")?.addEventListener("click", () => dialog?.close());

    dialog?.addEventListener("close", () => {
      if (form && success) {
        form.hidden = false;
        success.hidden = true;
      }
    });
  }

  function openInquiryDialog(prefillId = "", prefillBudget = "") {
    const dialog = document.getElementById("inquiry-dialog");
    const form = document.getElementById("inquiry-form");
    const success = document.getElementById("inquiry-success");
    if (!dialog || !form || !success) return;

    form.hidden = false;
    success.hidden = true;

    const itSel = document.getElementById("inq-itinerary");
    const budSel = document.getElementById("inq-budget");
    if (itSel) itSel.value = prefillId;
    if (budSel && prefillBudget) budSel.value = prefillBudget;

    dialog.showModal();
  }

  // ==========================================================================
  // Newsletter Form (footer)
  // ==========================================================================
  function initNewsletter() {
    const form = document.getElementById("newsletter-form");
    const input = document.getElementById("newsletter-email");
    const msg = document.getElementById("newsletter-msg");
    const btn = form?.querySelector('button[type="submit"]');
    if (!form || !input || !msg) return;

    function getNewsletterEndpoint() {
      if (typeof ADVISOR_CONTACT === "undefined") return "";
      if (ADVISOR_CONTACT.newsletterEndpoint) return ADVISOR_CONTACT.newsletterEndpoint.trim();
      if (ADVISOR_CONTACT.email) return `https://formsubmit.co/ajax/${encodeURIComponent(ADVISOR_CONTACT.email.trim())}`;
      return "";
    }

    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      if (!input.checkValidity()) {
        msg.style.color = "#9A2C22";
        msg.textContent = "Please enter a valid email address.";
        input.focus();
        return;
      }

      const subscriberEmail = input.value.trim();
      const endpoint = getNewsletterEndpoint();

      if (endpoint) {
        if (btn) btn.disabled = true;
        msg.style.color = "var(--ink-muted)";
        msg.textContent = "Subscribing…";
        const controller = new AbortController();
        const slowHintId = setTimeout(() => {
          if (btn && btn.disabled) msg.textContent = "Still subscribing—almost there…";
        }, 6000);
        const timeoutId = setTimeout(() => controller.abort(), 45000);
        try {
          const res = await fetch(endpoint, {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Accept: "application/json"
            },
            body: JSON.stringify({
              _subject: "World Is Classroom — Seasonal Dispatch Signup",
              email: subscriberEmail,
              source: "Footer Newsletter"
            }),
            signal: controller.signal
          });
          clearTimeout(slowHintId);
          clearTimeout(timeoutId);
          const result = await res.json().catch(() => ({}));
          if (!res.ok || result.success === false || result.success === "false") {
            throw new Error(result.message || `HTTP ${res.status}`);
          }
          msg.style.color = "var(--score-edu)";
          msg.textContent = `Subscribed (${subscriberEmail})—welcome to the seasonal dispatch.`;
          input.value = "";
        } catch (err) {
          clearTimeout(slowHintId);
          clearTimeout(timeoutId);
          msg.style.color = "#9A2C22";
          const needsActivation = String(err?.message || "").toLowerCase().includes("activation");
          msg.textContent = needsActivation
            ? "Waiting on one-time FormSubmit activation at cheukyan.lau@fora.travel—please check inbox and retry."
            : "The server took longer than expected—your signup may still go through, or try again shortly.";
        } finally {
          if (btn) btn.disabled = false;
        }
        return;
      }

      try {
        const saved = JSON.parse(localStorage.getItem("wic_newsletter_queue") || "[]");
        if (!saved.includes(subscriberEmail)) saved.push(subscriberEmail);
        localStorage.setItem("wic_newsletter_queue", JSON.stringify(saved));
      } catch (_) {}

      msg.style.color = "var(--score-edu)";
      msg.textContent = `Saved ${subscriberEmail} for the seasonal dispatch (add Joyce's email in data.js to route signups to her inbox).`;
      input.value = "";
    });
  }

  // ==========================================================================
  // Bootstrap
  // ==========================================================================
  document.addEventListener("DOMContentLoaded", () => {
    initAdaptiveNav();
    initDialogLightDismiss();
    renderRubric();
    renderCards();
    initFilters();
    initInquiryDialog();
    initNewsletter();

    document.getElementById("header-plan-btn")?.addEventListener("click", () => openInquiryDialog());
    document.getElementById("advisor-inquire-btn")?.addEventListener("click", () => openInquiryDialog());
    document.getElementById("close-itinerary-btn")?.addEventListener("click", () => {
      document.getElementById("itinerary-dialog")?.close();
    });
    document.getElementById("open-compare-btn")?.addEventListener("click", openCompareDialog);
    document.getElementById("close-compare-btn")?.addEventListener("click", () => {
      document.getElementById("compare-dialog")?.close();
    });
    document.getElementById("clear-compare-btn")?.addEventListener("click", () => {
      state.compareIds.clear();
      document.querySelectorAll(".compare-checkbox").forEach((cb) => (cb.checked = false));
      updateCompareTray();
    });
  });
})();
