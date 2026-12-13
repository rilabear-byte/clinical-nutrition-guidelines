window.SearchEngine = (function () {
  function normalize(str) {
    return (str || "").toLowerCase().trim();
  }

  function buildSearchCorpus(disease, domain) {
    const parts = [
      disease.nameZh,
      disease.nameEn,
      domain.nameZh,
      domain.nameEn,
      disease.latestUpdateBadge,
      disease.summary,
      ...(disease.aliases || []),
      ...(disease.updateHighlights || [])
    ];

    (disease.energyTargets || []).forEach(e => {
      parts.push(e.phase, e.target, e.weightBasis, e.notes);
    });
    (disease.proteinTargets || []).forEach(p => {
      parts.push(p.phase, p.target, p.weightBasis, p.notes);
    });
    (disease.routeAndTiming || []).forEach(r => {
      parts.push(r.title, r.detail);
    });
    (disease.electrolytesAndFluids || []).forEach(el => {
      parts.push(el.item, el.target, el.notes);
    });
    (disease.recommended || []).forEach(r => {
      parts.push(r.title, r.detail, r.source);
    });
    (disease.avoidOrMyths || []).forEach(a => {
      parts.push(a.title, a.detail, a.mythClarification, a.source);
    });
    (disease.patientEducation || []).forEach(pe => {
      parts.push(pe.topic, pe.guidance);
    });
    (disease.citations || []).forEach(c => {
      parts.push(c.society, c.title, c.doi || "");
    });

    return parts.filter(Boolean);
  }

  function searchDiseases(domains, query, onlyRecent) {
    const q = normalize(query);
    if (!q) return [];

    const results = [];
    domains.forEach(domain => {
      (domain.diseases || []).forEach(disease => {
        if (onlyRecent && disease.latestUpdateYear < 2025) return;

        let score = 0;
        let matchedSnippet = disease.summary;

        const nameZh = normalize(disease.nameZh);
        const nameEn = normalize(disease.nameEn);
        const aliases = (disease.aliases || []).map(normalize);

        if (nameZh.includes(q) || nameEn.includes(q)) {
          score += 100;
          matchedSnippet = disease.summary;
        } else if (aliases.some(a => a === q)) {
          score += 90;
          matchedSnippet = "別名／縮寫匹配：" + (disease.aliases || []).join(" · ");
        } else if (aliases.some(a => a.includes(q))) {
          score += 70;
          matchedSnippet = "相關縮寫：" + (disease.aliases || []).join(" · ");
        } else {
          const corpus = buildSearchCorpus(disease, domain);
          const hit = corpus.find(text => normalize(text).includes(q));
          if (hit) {
            score += 40;
            matchedSnippet = hit;
          }
        }

        if (score > 0) {
          results.push({
            disease,
            domain,
            score,
            matchedSnippet
          });
        }
      });
    });

    results.sort((a, b) => b.score - a.score || b.disease.latestUpdateYear - a.disease.latestUpdateYear);
    return results.slice(0, 12);
  }

  return {
    searchDiseases
  };
})();
