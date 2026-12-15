window.AppRenderers = (function () {
  function esc(str) {
    if (str === null || str === undefined) return "";
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function yearTagHtml(year) {
    if (year >= 2027) return `<span class="year-tag year-tag-2027">${esc(year)}</span>`;
    if (year === 2026) return `<span class="year-tag year-tag-2026">2026</span>`;
    if (year === 2025) return `<span class="year-tag year-tag-2025">2025</span>`;
    if (year === 2024) return `<span class="year-tag year-tag-2024">2024</span>`;
    return `<span class="year-tag year-tag-older">${esc(year)}</span>`;
  }

  function renderSidebar(domains, activeMode, activeDiseaseId, onlyRecent, monthlyData) {
    const latestMonth = monthlyData && monthlyData.months && monthlyData.months[0] ? monthlyData.months[0].month : "2026-12";
    let html = `
      <div class="sidebar-special-wrap">
        <button
          type="button"
          class="sidebar-special-btn ${activeMode === "monthly-watch" ? "active" : ""}"
          data-special-view="monthly-watch"
        >
          <span class="sidebar-special-title">每月最新指引動態</span>
          <span class="year-tag year-tag-2026 tabular-nums">${esc(latestMonth)}</span>
        </button>
      </div>
    `;

    let domainHtml = "";
    domains.forEach(domain => {
      const visibleDiseases = (domain.diseases || []).filter(d => !onlyRecent || d.latestUpdateYear >= 2025);
      if (visibleDiseases.length === 0) return;

      domainHtml += `
        <div class="sidebar-group">
          <div class="sidebar-domain-header">
            <span><span class="domain-dot dot-${esc(domain.themeKey)}"></span>${esc(domain.nameZh)}</span>
            <span class="tabular-nums">${visibleDiseases.length}</span>
          </div>
          <ul class="sidebar-disease-list">
            ${visibleDiseases.map(d => `
              <li>
                <button
                  type="button"
                  class="sidebar-disease-btn ${activeMode === "disease" && d.id === activeDiseaseId ? "active" : ""}"
                  data-disease-id="${esc(d.id)}"
                >
                  <span>${esc(d.nameZh)}</span>
                  ${yearTagHtml(d.latestUpdateYear)}
                </button>
              </li>
            `).join("")}
          </ul>
        </div>
      `;
    });

    if (!domainHtml) {
      domainHtml = `<div class="empty-filter-banner">無符合篩選條件的疾病指引。</div>`;
    }
    return html + domainHtml;
  }

  function renderMobileNav(domains, activeMode, activeDomainId, activeDiseaseId, onlyRecent) {
    const filteredDomains = domains.filter(dom =>
      (dom.diseases || []).some(d => !onlyRecent || d.latestUpdateYear >= 2025)
    );

    const activeDomain = filteredDomains.find(d => d.id === activeDomainId) || filteredDomains[0];
    const visibleDiseases = activeDomain
      ? (activeDomain.diseases || []).filter(d => !onlyRecent || d.latestUpdateYear >= 2025)
      : [];

    return `
      <div class="mobile-domain-row" aria-label="臨床領域導覽">
        <button
          type="button"
          class="pill-btn special-pill ${activeMode === "monthly-watch" ? "active" : ""}"
          data-special-view="monthly-watch"
        >
          <span>每月最新指引動態</span>
        </button>
        ${filteredDomains.map(dom => `
          <button
            type="button"
            class="pill-btn ${activeMode === "disease" && activeDomain && dom.id === activeDomain.id ? "active" : ""}"
            data-domain-id="${esc(dom.id)}"
          >
            ${esc(dom.nameZh)}
          </button>
        `).join("")}
      </div>
      ${activeMode === "disease" ? (
        filteredDomains.length === 0
          ? `<div class="empty-filter-banner" style="margin:0;">目前篩選條件無符合項目</div>`
          : `<div class="mobile-disease-row" aria-label="疾病項目導覽">
              ${visibleDiseases.map(d => `
                <button
                  type="button"
                  class="pill-btn sub-pill ${d.id === activeDiseaseId ? "active" : ""}"
                  data-disease-id="${esc(d.id)}"
                >
                  <span>${esc(d.nameZh)}</span>
                  ${yearTagHtml(d.latestUpdateYear)}
                </button>
              `).join("")}
            </div>`
      ) : ""}
    `;
  }

  function renderHighlightItem(text) {
    const match = String(text || "").match(/^【([^】]+)】\s*(.*)$/);
    if (match) {
      return `<li><span class="highlight-lead">${esc(match[1])}</span><span class="highlight-text">${esc(match[2])}</span></li>`;
    }
    return `<li>${esc(text)}</li>`;
  }

  function renderDiseaseHero(disease, domain, activeView) {
    const isRecent = disease.latestUpdateYear >= 2025;

    return `
      <section class="disease-hero">
        <div class="disease-meta-top">
          <div class="meta-badges">
            <span class="domain-pill">
              <span class="domain-dot dot-${esc(domain.themeKey)}"></span>
              ${esc(domain.nameZh)}
            </span>
            <span class="update-pill ${isRecent ? "is-recent" : "is-standard"}">
              ${esc(disease.latestUpdateBadge)}
            </span>
          </div>
          <div class="alias-tags">
            ${(disease.aliases || []).slice(0, 6).map(a => `<span class="alias-tag">${esc(a)}</span>`).join("")}
          </div>
        </div>

        <h2 class="disease-title">${esc(disease.nameZh)}</h2>
        <p class="disease-en">${esc(disease.nameEn)}</p>
        <p class="disease-summary">${esc(disease.summary)}</p>

        ${(disease.updateHighlights && disease.updateHighlights.length) ? `
          <div class="highlights-box">
            <h3 class="highlights-title">最新指引核心重點與改版變革（截至 ${esc(disease.latestUpdateYear)}）</h3>
            <ul class="highlights-list">
              ${disease.updateHighlights.map(renderHighlightItem).join("")}
            </ul>
          </div>
        ` : ""}

        <div class="view-switcher-wrap">
          <div class="segmented-control" role="tablist" aria-label="顯示模式切換">
            <button
              type="button"
              role="tab"
              aria-selected="${activeView === "dashboard"}"
              class="segmented-btn ${activeView === "dashboard" ? "active" : ""}"
              data-view="dashboard"
            >
              結構化速查儀表板
            </button>
            <button
              type="button"
              role="tab"
              aria-selected="${activeView === "matrix"}"
              class="segmented-btn ${activeView === "matrix" ? "active" : ""}"
              data-view="matrix"
            >
              跨學會並排對照表
            </button>
          </div>
        </div>
      </section>
    `;
  }

  function renderSection(id, numLabel, title, bodyHtml, collapsedSet) {
    const isCollapsed = collapsedSet.has(id);
    return `
      <section class="section-card ${isCollapsed ? "collapsed" : ""}" data-section-id="${esc(id)}">
        <button type="button" class="section-header-btn" data-toggle-section="${esc(id)}" aria-expanded="${!isCollapsed}">
          <span class="section-title-group">
            <span class="section-num tabular-nums">${esc(numLabel)}</span>
            <h3 class="section-title">${esc(title)}</h3>
          </span>
          <span class="section-chevron">${window.AppIcons.chevronDown}</span>
        </button>
        <div class="section-body">
          ${bodyHtml}
        </div>
      </section>
    `;
  }

  function renderQuickReferenceView(disease, collapsedSet) {
    const icons = window.AppIcons;

    const dosageBody = `
      <div class="dosage-grid">
        <div class="dosage-panel">
          <h4 class="dosage-panel-title">熱量目標（Energy Targets）</h4>
          ${(disease.energyTargets || []).map(e => `
            <div class="target-item">
              <div class="target-phase-row">
                <span class="target-phase">${esc(e.phase)}</span>
                <span class="evidence-badge">${esc(e.evidenceGrade)}</span>
              </div>
              <div class="target-value tabular-nums">${esc(e.target)}</div>
              <span class="weight-basis-pill">體重基準：${esc(e.weightBasis)}</span>
              <p class="target-notes">${esc(e.notes)}</p>
            </div>
          `).join("")}
        </div>
        <div class="dosage-panel">
          <h4 class="dosage-panel-title">蛋白質目標（Protein Targets）</h4>
          ${(disease.proteinTargets || []).map(p => `
            <div class="target-item">
              <div class="target-phase-row">
                <span class="target-phase">${esc(p.phase)}</span>
                <span class="evidence-badge">${esc(p.evidenceGrade)}</span>
              </div>
              <div class="target-value tabular-nums">${esc(p.target)}</div>
              <span class="weight-basis-pill">體重基準：${esc(p.weightBasis)}</span>
              <p class="target-notes">${esc(p.notes)}</p>
            </div>
          `).join("")}
        </div>
      </div>
    `;

    const routeBody = `
      <div class="route-list" style="margin-bottom: 16px;">
        ${(disease.routeAndTiming || []).map(r => `
          <div class="route-item">
            <div class="route-top">
              <span class="route-title">${esc(r.title)}</span>
              <span class="evidence-badge">${esc(r.evidenceGrade)}</span>
            </div>
            <p class="route-detail">${esc(r.detail)}</p>
          </div>
        `).join("")}
      </div>
      ${(disease.electrolytesAndFluids && disease.electrolytesAndFluids.length) ? `
        <h4 class="sub-block-heading">電解質、水分與關鍵微量營養素規範</h4>
        <div class="electro-grid">
          ${disease.electrolytesAndFluids.map(el => `
            <div class="electro-item">
              <div class="electro-name">${esc(el.item)}</div>
              <div class="electro-target tabular-nums">${esc(el.target)}</div>
              <p class="electro-notes">${esc(el.notes)}</p>
            </div>
          `).join("")}
        </div>
      ` : ""}
    `;

    const dualBody = `
      <div class="dual-grid">
        <div class="rec-box">
          <h4 class="dual-box-heading">建議補充／優先臨床介入</h4>
          ${(disease.recommended || []).map(item => `
            <div class="dual-item">
              <h5 class="dual-item-title">${esc(item.title)}</h5>
              <p class="dual-item-detail">${esc(item.detail)}</p>
              <div class="dual-item-meta">
                <span class="evidence-badge">${esc(item.evidenceGrade)}</span>
                <span>來源：${esc(item.source)}</span>
              </div>
            </div>
          `).join("")}
        </div>
        <div class="avoid-box">
          <h4 class="dual-box-heading">不建議常規使用／限制與迷思警語</h4>
          ${(disease.avoidOrMyths || []).map(item => `
            <div class="dual-item">
              <h5 class="dual-item-title">${esc(item.title)}</h5>
              <p class="dual-item-detail">${esc(item.detail)}</p>
              ${item.mythClarification ? `
                <div class="myth-callout"><strong>臨床迷思破解：</strong>${esc(item.mythClarification)}</div>
              ` : ""}
              <div class="dual-item-meta">
                <span class="evidence-badge">${esc(item.evidenceGrade)}</span>
                <span>來源：${esc(item.source)}</span>
              </div>
            </div>
          `).join("")}
        </div>
      </div>
    `;

    const eduBody = `
      <div class="edu-grid">
        ${(disease.patientEducation || []).map(pe => `
          <div class="edu-card">
            <h4 class="edu-topic">${esc(pe.topic)}</h4>
            <p class="edu-guidance">${esc(pe.guidance)}</p>
          </div>
        `).join("")}
      </div>
    `;

    const citationsBody = `
      <div class="citation-list">
        ${(disease.citations || []).map(c => `
          <div class="citation-item">
            <div>
              <div class="citation-badges">
                <span class="cit-society">${esc(c.society)} (${esc(c.year)})</span>
                ${c.isTaiwan
                  ? `<span class="cit-tw">台灣本土指引／學會</span>`
                  : `<span class="cit-intl">國際權威學會</span>`}
                ${c.doi ? `<span class="alias-tag tabular-nums">DOI: ${esc(c.doi)}</span>` : ""}
              </div>
              <p class="cit-title">${esc(c.title)}</p>
              <p class="cit-journal">${esc(c.journalOrOrg)}</p>
            </div>
            <a class="cit-link-btn" href="${esc(c.url)}" target="_blank" rel="noopener noreferrer">
              前往查證 ${icons.externalLink}
            </a>
          </div>
        `).join("")}
      </div>
    `;

    return (
      renderSection("dosage", "01 /", "熱量與蛋白質精準目標（含體重基準與證據等級）", dosageBody, collapsedSet) +
      renderSection("route", "02 /", "營養途徑、給與時機與電解質／水分調控", routeBody, collapsedSet) +
      renderSection("dual", "03 /", "建議補充介入 vs. 不建議常規使用與臨床迷思", dualBody, collapsedSet) +
      renderSection("edu", "04 /", "病患與家屬衛教實務重點", eduBody, collapsedSet) +
      renderSection("citations", "05 /", "權威指引出處與檢索連結", citationsBody, collapsedSet)
    );
  }

  function statusBadgeHtml(status) {
    if (status === "consensus") return `<span class="status-pill status-consensus">共識一致</span>`;
    if (status === "divergence") return `<span class="status-pill status-divergence">立場差異</span>`;
    return `<span class="status-pill status-nuance">細節微調</span>`;
  }

  function renderMatrixView(disease) {
    const comp = disease.societyComparison || { societies: [], rows: [] };
    const societies = comp.societies || [];
    const rows = comp.rows || [];

    return `
      <section class="matrix-card">
        <div class="matrix-legend">
          <strong>跨學會實證並排對照：</strong>
          <span class="status-pill status-consensus">共識一致</span>
          <span class="status-pill status-nuance">細節微調</span>
          <span class="status-pill status-divergence">立場差異</span>
        </div>

        <div class="matrix-table-wrap">
          <table class="matrix-table">
            <thead>
              <tr>
                <th>比較面向與共識度</th>
                ${societies.map(s => `<th>${esc(s)}</th>`).join("")}
              </tr>
            </thead>
            <tbody>
              ${rows.map(row => `
                <tr>
                  <td class="matrix-dim-cell">
                    <div style="margin-bottom: 6px;">${esc(row.dimension)}</div>
                    ${statusBadgeHtml(row.status)}
                  </td>
                  ${societies.map(s => `<td>${esc((row.values || {})[s] || "—")}</td>`).join("")}
                </tr>
                <tr class="matrix-takeaway-row">
                  <td colspan="${societies.length + 1}">
                    <strong>臨床決策重點：</strong>${esc(row.takeaway)}
                  </td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>

        <div class="matrix-mobile-cards">
          ${rows.map(row => `
            <div class="matrix-m-card">
              <div class="matrix-m-head">
                <span>${esc(row.dimension)}</span>
                ${statusBadgeHtml(row.status)}
              </div>
              <div class="matrix-m-body">
                ${societies.map(s => `
                  <div class="matrix-m-soc">
                    <div class="matrix-m-soc-name">${esc(s)}</div>
                    <div class="matrix-m-soc-val">${esc((row.values || {})[s] || "—")}</div>
                  </div>
                `).join("")}
                <div class="matrix-m-takeaway">
                  <strong>臨床決策重點：</strong>${esc(row.takeaway)}
                </div>
              </div>
            </div>
          `).join("")}
        </div>
      </section>
    `;
  }

  function impactBadgeHtml(level) {
    if (level === "major") return `<span class="impact-badge impact-major">重大改版</span>`;
    if (level === "consensus") return `<span class="impact-badge impact-consensus">專家共識</span>`;
    return `<span class="impact-badge impact-update">實務更新</span>`;
  }

  function renderMonthlyWatchView(data, activeMonth, regionFilter) {
    const icons = window.AppIcons;
    const months = (data && data.months) || [];
    const currentMonthObj = months.find(m => m.month === activeMonth) || months[0] || { month: "", label: "", summary: "", items: [] };
    const filteredItems = (currentMonthObj.items || []).filter(item =>
      regionFilter === "all" ? true : item.region === regionFilter
    );
    const sources = (data && data.watchSources) || [];

    return `
      <section class="disease-hero">
        <div class="disease-meta-top">
          <div class="meta-badges">
            <span class="eyebrow-label">MONTHLY GUIDELINE WATCH</span>
            <span class="update-pill is-recent">最後核對日期：<span class="tabular-nums">${esc(data.lastChecked || "2026-12-12")}</span></span>
          </div>
        </div>

        <h2 class="disease-title">每月國際與台灣臨床營養最新指引動態</h2>
        <p class="disease-en">Monthly International & Taiwan Clinical Nutrition Guideline Tracker</p>
        <p class="disease-summary">${esc(currentMonthObj.summary || "定期追蹤各大國際學會與台灣本土專科學會之改版公告、臨床共識與營養實務變革。")}</p>

        <div class="watch-controls">
          <div class="watch-filter-group">
            <span class="watch-filter-label">盤點月份：</span>
            ${months.map(m => `
              <button
                type="button"
                class="pill-btn ${m.month === currentMonthObj.month ? "active" : ""}"
                data-watch-month="${esc(m.month)}"
              >
                ${esc(m.label)}
              </button>
            `).join("")}
          </div>

          <div class="watch-filter-group">
            <span class="watch-filter-label">來源地區：</span>
            <button type="button" class="pill-btn sub-pill ${regionFilter === "all" ? "active" : ""}" data-watch-region="all">全部 (${(currentMonthObj.items || []).length})</button>
            <button type="button" class="pill-btn sub-pill ${regionFilter === "international" ? "active" : ""}" data-watch-region="international">國際學會</button>
            <button type="button" class="pill-btn sub-pill ${regionFilter === "taiwan" ? "active" : ""}" data-watch-region="taiwan">台灣本土</button>
          </div>
        </div>
      </section>

      <div class="watch-feed-list">
        ${filteredItems.length === 0 ? `
          <div class="empty-filter-banner">此月份與地區篩選下目前無更新項目。</div>
        ` : filteredItems.map(item => `
          <article class="watch-item-card">
            <div class="watch-item-top">
              <div class="watch-item-badges">
                ${impactBadgeHtml(item.impactLevel)}
                ${item.region === "taiwan"
                  ? `<span class="cit-tw">台灣本土</span>`
                  : `<span class="cit-intl">國際學會</span>`}
                <span class="cit-society">${esc(item.society)}</span>
                <span class="alias-tag tabular-nums">${esc(item.publishedPeriod)}</span>
              </div>
              <span class="domain-pill">${esc(item.domainName)}</span>
            </div>

            <h3 class="watch-item-title">${esc(item.title)}</h3>

            <div class="watch-item-grid">
              <div class="watch-detail-box">
                <div class="watch-detail-label">關鍵改版與實證變革</div>
                <p class="watch-detail-text">${esc(item.keyChange)}</p>
              </div>
              <div class="watch-detail-box action-box">
                <div class="watch-detail-label">臨床營養師行動建議</div>
                <p class="watch-detail-text">${esc(item.nutritionAction)}</p>
              </div>
            </div>

            <div class="watch-item-actions">
              ${item.linkedDiseaseId ? `
                <button type="button" class="watch-jump-btn" data-jump-disease-id="${esc(item.linkedDiseaseId)}">
                  <span>前往對應疾病速查卡</span>
                  ${icons.arrowRight}
                </button>
              ` : `<span></span>`}
              <a class="cit-link-btn" href="${esc(item.url)}" target="_blank" rel="noopener noreferrer">
                前往學會／文獻來源 ${icons.externalLink}
              </a>
            </div>
          </article>
        `).join("")}
      </div>

      <section class="section-card">
        <div class="section-header-btn">
          <span class="section-title-group">
            <span class="section-num">SOURCES /</span>
            <h3 class="section-title">每月定期追蹤之國際與台灣權威學會來源庫（共 ${sources.length} 個單位）</h3>
          </span>
        </div>
        <div class="section-body">
          <div class="watch-sources-grid">
            ${sources.map(src => `
              <div class="watch-source-card">
                <div>
                  <div class="watch-source-head">
                    <span class="watch-source-name">${esc(src.name)}</span>
                    ${src.region === "taiwan"
                      ? `<span class="cit-tw">台灣</span>`
                      : `<span class="cit-intl">國際</span>`}
                  </div>
                  <p class="watch-source-focus">${esc(src.focus)}</p>
                </div>
                <div>
                  <a class="cit-link-btn" href="${esc(src.url)}" target="_blank" rel="noopener noreferrer">
                    官網指引區 ${icons.externalLink}
                  </a>
                </div>
              </div>
            `).join("")}
          </div>
        </div>
      </section>
    `;
  }

  return {
    esc,
    yearTagHtml,
    renderSidebar,
    renderMobileNav,
    renderDiseaseHero,
    renderQuickReferenceView,
    renderMatrixView,
    renderMonthlyWatchView
  };
})();
