(function () {
  const domains = window.CLINICAL_GUIDELINES_DOMAINS || [];
  const monthlyData = window.CLINICAL_MONTHLY_UPDATES || { lastChecked: "", watchSources: [], months: [] };

  const state = {
    activeMode: "disease", // "disease" | "monthly-watch"
    activeDomainId: domains[0] ? domains[0].id : null,
    activeDiseaseId: domains[0] && domains[0].diseases[0] ? domains[0].diseases[0].id : null,
    activeView: "dashboard", // "dashboard" | "matrix"
    onlyRecent: false, // filter 2025-2027 only
    watchMonth: monthlyData.months && monthlyData.months[0] ? monthlyData.months[0].month : "",
    watchRegion: "all", // "all" | "international" | "taiwan"
    searchQuery: "",
    collapsedSections: new Set(["citations"]) // keep top clinical cards open on mobile, collapse citations by default on small screens
  };

  const els = {
    sidebar: document.getElementById("sidebarNav"),
    mobileNav: document.getElementById("mobileNav"),
    mainScrollPane: document.getElementById("mainScrollPane"),
    mainContainer: document.getElementById("mainContainer"),
    searchInput: document.getElementById("searchInput"),
    searchClearBtn: document.getElementById("searchClearBtn"),
    searchDropdown: document.getElementById("searchDropdown"),
    recentFilterBtn: document.getElementById("recentFilterBtn"),
    quickChipsBar: document.getElementById("quickChipsBar")
  };

  function scrollMainToTop() {
    if (window.innerWidth >= 1024 && els.mainScrollPane) {
      els.mainScrollPane.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      const header = document.querySelector(".app-header");
      const headerHeight = header ? header.offsetHeight : 0;
      const targetTop = window.scrollY > headerHeight ? headerHeight : 0;
      window.scrollTo({ top: targetTop, behavior: "smooth" });
    }
  }

  function centerActiveMobilePills() {
    if (window.innerWidth >= 1024 || !els.mobileNav) return;
    [".mobile-domain-row", ".mobile-disease-row"].forEach(selector => {
      const row = els.mobileNav.querySelector(selector);
      const pill = row ? row.querySelector(".pill-btn.active") : null;
      if (row && pill) {
        row.scrollLeft = Math.max(0, pill.offsetLeft - (row.clientWidth - pill.offsetWidth) / 2);
      }
    });
  }

  function findDiseaseAndDomain(diseaseId) {
    for (const dom of domains) {
      const dis = (dom.diseases || []).find(d => d.id === diseaseId);
      if (dis) return { domain: dom, disease: dis };
    }
    return null;
  }

  function ensureValidSelection() {
    const found = findDiseaseAndDomain(state.activeDiseaseId);
    if (found && (!state.onlyRecent || found.disease.latestUpdateYear >= 2025)) {
      state.activeDomainId = found.domain.id;
      return found;
    }
    for (const dom of domains) {
      const firstValid = (dom.diseases || []).find(d => !state.onlyRecent || d.latestUpdateYear >= 2025);
      if (firstValid) {
        state.activeDomainId = dom.id;
        state.activeDiseaseId = firstValid.id;
        return { domain: dom, disease: firstValid };
      }
    }
    return null;
  }

  function renderAll() {
    const current = ensureValidSelection();
    els.sidebar.innerHTML = window.AppRenderers.renderSidebar(
      domains,
      state.activeMode,
      state.activeDiseaseId,
      state.onlyRecent,
      monthlyData
    );
    els.mobileNav.innerHTML = window.AppRenderers.renderMobileNav(
      domains,
      state.activeMode,
      state.activeDomainId,
      state.activeDiseaseId,
      state.onlyRecent
    );
    centerActiveMobilePills();

    if (state.activeMode === "monthly-watch") {
      els.mainContainer.innerHTML = window.AppRenderers.renderMonthlyWatchView(
        monthlyData,
        state.watchMonth,
        state.watchRegion
      );
      return;
    }

    if (!current) {
      els.mainContainer.innerHTML = `<div class="empty-filter-banner">目前沒有符合篩選條件的疾病指引。</div>`;
      return;
    }

    const { domain, disease } = current;
    const heroHtml = window.AppRenderers.renderDiseaseHero(disease, domain, state.activeView);
    const bodyHtml = state.activeView === "dashboard"
      ? window.AppRenderers.renderQuickReferenceView(disease, state.collapsedSections)
      : window.AppRenderers.renderMatrixView(disease);

    els.mainContainer.innerHTML = heroHtml + bodyHtml;
  }

  function openMonthlyWatch() {
    state.activeMode = "monthly-watch";
    closeSearchDropdown();
    renderAll();
    scrollMainToTop();
  }

  function selectDisease(diseaseId) {
    const found = findDiseaseAndDomain(diseaseId);
    if (!found) return;
    if (state.onlyRecent && found.disease.latestUpdateYear < 2025) {
      state.onlyRecent = false;
      els.recentFilterBtn.classList.remove("active");
      els.recentFilterBtn.setAttribute("aria-pressed", "false");
    }
    state.activeMode = "disease";
    state.activeDomainId = found.domain.id;
    state.activeDiseaseId = found.disease.id;
    closeSearchDropdown();
    renderAll();
    scrollMainToTop();
  }

  function renderSearchResults() {
    const q = state.searchQuery.trim();
    els.searchClearBtn.classList.toggle("visible", q.length > 0);

    if (!q) {
      els.searchDropdown.classList.remove("open");
      els.searchDropdown.innerHTML = "";
      return;
    }

    const results = window.SearchEngine.searchDiseases(domains, q, state.onlyRecent);
    if (results.length === 0) {
      els.searchDropdown.innerHTML = `<div class="search-empty">找不到符合「${window.AppRenderers.esc(q)}」的指引內容，建議試試縮寫（如 AKI、ERAS、GLP-1、限鈉）。</div>`;
    } else {
      els.searchDropdown.innerHTML = results.map(r => `
        <button type="button" class="search-result-item" data-search-disease-id="${window.AppRenderers.esc(r.disease.id)}">
          <div class="search-result-top">
            <span class="search-result-name">${window.AppRenderers.esc(r.disease.nameZh)} ${window.AppRenderers.yearTagHtml(r.disease.latestUpdateYear)}</span>
            <span class="search-result-domain">${window.AppRenderers.esc(r.domain.nameZh)}</span>
          </div>
          <div class="search-result-snippet">${window.AppRenderers.esc(r.matchedSnippet)}</div>
        </button>
      `).join("");
    }
    els.searchDropdown.classList.add("open");
  }

  function closeSearchDropdown() {
    els.searchDropdown.classList.remove("open");
  }

  // Event Listeners
  els.sidebar.addEventListener("click", e => {
    const specialBtn = e.target.closest("[data-special-view='monthly-watch']");
    if (specialBtn) {
      openMonthlyWatch();
      return;
    }
    const btn = e.target.closest("[data-disease-id]");
    if (btn) selectDisease(btn.getAttribute("data-disease-id"));
  });

  els.mobileNav.addEventListener("click", e => {
    const specialBtn = e.target.closest("[data-special-view='monthly-watch']");
    if (specialBtn) {
      openMonthlyWatch();
      return;
    }
    const domBtn = e.target.closest("[data-domain-id]");
    if (domBtn) {
      const domId = domBtn.getAttribute("data-domain-id");
      const dom = domains.find(d => d.id === domId);
      if (dom) {
        const firstValid = (dom.diseases || []).find(d => !state.onlyRecent || d.latestUpdateYear >= 2025);
        if (firstValid) {
          state.activeMode = "disease";
          state.activeDomainId = dom.id;
          state.activeDiseaseId = firstValid.id;
          renderAll();
          scrollMainToTop();
        }
      }
      return;
    }
    const disBtn = e.target.closest("[data-disease-id]");
    if (disBtn) selectDisease(disBtn.getAttribute("data-disease-id"));
  });

  els.mainContainer.addEventListener("click", e => {
    const monthBtn = e.target.closest("[data-watch-month]");
    if (monthBtn) {
      state.watchMonth = monthBtn.getAttribute("data-watch-month");
      renderAll();
      return;
    }

    const regionBtn = e.target.closest("[data-watch-region]");
    if (regionBtn) {
      state.watchRegion = regionBtn.getAttribute("data-watch-region");
      renderAll();
      return;
    }

    const jumpBtn = e.target.closest("[data-jump-disease-id]");
    if (jumpBtn) {
      selectDisease(jumpBtn.getAttribute("data-jump-disease-id"));
      return;
    }

    const viewBtn = e.target.closest("[data-view]");
    if (viewBtn) {
      state.activeView = viewBtn.getAttribute("data-view");
      renderAll();
      return;
    }

    const secBtn = e.target.closest("[data-toggle-section]");
    if (secBtn && window.innerWidth < 768) {
      const secId = secBtn.getAttribute("data-toggle-section");
      if (state.collapsedSections.has(secId)) {
        state.collapsedSections.delete(secId);
      } else {
        state.collapsedSections.add(secId);
      }
      renderAll();
    }
  });

  els.searchInput.addEventListener("input", e => {
    state.searchQuery = e.target.value;
    renderSearchResults();
  });

  els.searchInput.addEventListener("focus", () => {
    if (state.searchQuery.trim()) renderSearchResults();
  });

  els.searchClearBtn.addEventListener("click", () => {
    state.searchQuery = "";
    els.searchInput.value = "";
    renderSearchResults();
    els.searchInput.focus();
  });

  els.searchDropdown.addEventListener("click", e => {
    const item = e.target.closest("[data-search-disease-id]");
    if (item) selectDisease(item.getAttribute("data-search-disease-id"));
  });

  els.quickChipsBar.addEventListener("click", e => {
    const chip = e.target.closest("[data-quick-query]");
    if (!chip) return;
    const q = chip.getAttribute("data-quick-query");
    state.searchQuery = q;
    els.searchInput.value = q;
    renderSearchResults();
    els.searchInput.focus();
  });

  els.recentFilterBtn.addEventListener("click", () => {
    state.onlyRecent = !state.onlyRecent;
    els.recentFilterBtn.classList.toggle("active", state.onlyRecent);
    els.recentFilterBtn.setAttribute("aria-pressed", String(state.onlyRecent));
    renderAll();
    if (state.searchQuery.trim()) renderSearchResults();
  });

  document.addEventListener("click", e => {
    if (!e.target.closest(".search-wrapper") && !e.target.closest(".quick-chips-bar")) {
      closeSearchDropdown();
    }
  });

  // Hydrate static icon placeholders
  document.getElementById("searchIcon").innerHTML = window.AppIcons.search;
  els.searchClearBtn.innerHTML = window.AppIcons.x;

  renderAll();
})();
