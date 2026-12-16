(() => {
  const data = window.ICU_DATA;
  if (!data) return;

  const $ = (id) => document.getElementById(id);
  const tabsEl = $("view-tabs");
  const searchEl = $("search");
  const metaEl = $("icu-meta");
  const footerEl = $("icu-footer");

  let view = "vent";
  let query = "";

  function norm(s) {
    return String(s || "")
      .toLowerCase()
      .replace(/\s+/g, " ");
  }

  function hit(...parts) {
    if (!query) return true;
    const hay = norm(parts.join(" "));
    return query.split(/\s+/).every((q) => hay.includes(q));
  }

  function renderMeta() {
    metaEl.innerHTML = `ARDSnet card：<a href="${data.meta.ardsPdf}" target="_blank" rel="noopener">PDF</a>`;
    footerEl.textContent = data.meta.note;
  }

  function renderTabs() {
    tabsEl.innerHTML = "";
    data.views.forEach((v) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "chip" + (view === v.id ? " is-active" : "");
      btn.textContent = v.label;
      btn.addEventListener("click", () => {
        view = v.id;
        searchEl.placeholder =
          view === "drugs"
            ? "搜尋藥物…"
            : view === "ecmo"
              ? "搜尋 ECMO…"
              : "搜尋 PEEP、VT、SBT…";
        render();
      });
      tabsEl.appendChild(btn);
    });
  }

  function setPanels() {
    $("panel-vent").hidden = view !== "vent";
    $("panel-ecmo").hidden = view !== "ecmo";
    $("panel-drugs").hidden = view !== "drugs";
  }

  function cmToIn(cm) {
    return cm / 2.54;
  }

  function pbwKg(sex, heightCm) {
    const inches = cmToIn(heightCm);
    if (!(heightCm > 0)) return null;
    if (sex === "m") return 50 + 2.3 * (inches - 60);
    return 45.5 + 2.3 * (inches - 60);
  }

  function renderPbw() {
    const sex = document.querySelector('input[name="sex"]:checked')?.value || "m";
    const cm = parseFloat($("height-cm").value);
    const out = $("pbw-out");
    if (!cm || cm < 100) {
      out.innerHTML = `<p class="hint">輸入身高（cm）計算 PBW 與潮氣量。</p>`;
      return;
    }
    const pbw = pbwKg(sex, cm);
    const vt6 = pbw * 6;
    const vt8 = pbw * 8;
    const vt4 = pbw * 4;
    out.innerHTML = `
      <div class="pbw-grid">
        <div><span>PBW</span><strong>${pbw.toFixed(1)} kg</strong></div>
        <div><span>VT 8 mL/kg</span><strong>${vt8.toFixed(0)} mL</strong></div>
        <div><span>VT 6 mL/kg</span><strong>${vt6.toFixed(0)} mL</strong></div>
        <div><span>VT 最低 4</span><strong>${vt4.toFixed(0)} mL</strong></div>
      </div>
    `;
  }

  function peepTable(spec) {
    const wrap = document.createElement("div");
    wrap.className = "peep-block";
    wrap.innerHTML = `<h3>${spec.title}</h3>`;
    const table = document.createElement("div");
    table.className = "peep-table";
    table.innerHTML = `<div class="peep-row peep-row--head"><span>FiO₂</span><span>PEEP</span></div>`;
    spec.rows.forEach((r) => {
      if (!hit(spec.title, r.fio2, r.peep, "peep", "fio2")) return;
      const row = document.createElement("div");
      row.className = "peep-row";
      row.innerHTML = `<span>${r.fio2}</span><span>${r.peep}</span>`;
      table.appendChild(row);
    });
    wrap.appendChild(table);
    return wrap;
  }

  function listBlock(title, items) {
    const filtered = items.filter((t) => hit(title, t));
    if (query && !filtered.length) return null;
    const el = document.createElement("article");
    el.className = "icu-card";
    el.innerHTML = `<h3>${title}</h3><ul>${filtered.map((t) => `<li>${t}</li>`).join("")}</ul>`;
    return el;
  }

  function renderVent() {
    const root = $("vent-body");
    root.innerHTML = "";

    const goals = document.createElement("div");
    goals.className = "goal-grid";
    data.vent.goals.forEach((g) => {
      if (!hit(g.label, g.value)) return;
      const card = document.createElement("div");
      card.className = "goal-card";
      card.innerHTML = `<div class="goal-card__label">${g.label}</div><div class="goal-card__value">${g.value}</div>`;
      goals.appendChild(card);
    });
    root.appendChild(goals);

    const calc = document.createElement("section");
    calc.className = "icu-card pbw-card";
    calc.innerHTML = `
      <h3>PBW／潮氣量</h3>
      <div class="pbw-form">
        <label class="sex-toggle"><input type="radio" name="sex" value="m" checked /> 男</label>
        <label class="sex-toggle"><input type="radio" name="sex" value="f" /> 女</label>
        <label class="height-field">身高
          <span><input id="height-cm" type="number" inputmode="decimal" min="100" max="230" step="0.1" placeholder="170" /> cm</span>
        </label>
      </div>
      <div id="pbw-out"></div>
    `;
    root.appendChild(calc);

    const peepWrap = document.createElement("div");
    peepWrap.className = "peep-grid";
    peepWrap.appendChild(peepTable(data.vent.peepLow));
    peepWrap.appendChild(peepTable(data.vent.peepHigh));
    root.appendChild(peepWrap);

    [
      ["納入條件", data.vent.inclusion],
      ["設定步驟", data.vent.setup],
      ["平台壓", data.vent.pplat],
      ["pH 調整", data.vent.ph],
      ["脫離／SBT", data.vent.weaning],
    ].forEach(([title, items]) => {
      const block = listBlock(title, items);
      if (block) root.appendChild(block);
    });

    calc.querySelectorAll('input[name="sex"]').forEach((el) => {
      el.addEventListener("change", renderPbw);
    });
    $("height-cm").addEventListener("input", renderPbw);
    renderPbw();
  }

  function renderEcmo() {
    const root = $("ecmo-body");
    root.innerHTML = "";

    const goals = document.createElement("div");
    goals.className = "goal-grid";
    data.ecmo.targets.forEach((t) => {
      if (!hit(t.label, t.value, t.hint, "ecmo")) return;
      const card = document.createElement("div");
      card.className = "goal-card";
      card.innerHTML = `<div class="goal-card__label">${t.label}</div><div class="goal-card__value">${t.value}</div><div class="goal-card__hint">${t.hint}</div>`;
      goals.appendChild(card);
    });
    root.appendChild(goals);

    data.ecmo.pearls.forEach((p) => {
      if (!hit(p.title, p.body)) return;
      const card = document.createElement("article");
      card.className = "icu-card";
      card.innerHTML = `<h3>${p.title}</h3><p>${p.body}</p>`;
      root.appendChild(card);
    });

    const chk = listBlock("運轉檢查", data.ecmo.checklist);
    if (chk) root.appendChild(chk);
  }

  function renderDrugs() {
    const root = $("drugs-body");
    root.innerHTML = "";
    let shown = 0;
    data.drugs.forEach((g) => {
      const items = g.items.filter((d) => hit(g.group, d.name, d.dose, d.note));
      if (!items.length) return;
      shown += items.length;
      const sec = document.createElement("section");
      sec.className = "drug-group";
      sec.innerHTML = `<h2>${g.group}</h2>`;
      const list = document.createElement("div");
      list.className = "drug-list";
      items.forEach((d) => {
        const card = document.createElement("article");
        card.className = "drug-card";
        card.innerHTML = `
          <h3>${d.name}</h3>
          <div class="drug-card__dose">${d.dose}</div>
          <p>${d.note}</p>
        `;
        list.appendChild(card);
      });
      sec.appendChild(list);
      root.appendChild(sec);
    });
    if (!shown) root.innerHTML = `<p class="empty-hint">沒有符合的藥物。</p>`;
  }

  function render() {
    renderTabs();
    setPanels();
    if (view === "vent") renderVent();
    if (view === "ecmo") renderEcmo();
    if (view === "drugs") renderDrugs();
  }

  searchEl.addEventListener("input", () => {
    query = norm(searchEl.value.trim());
    render();
  });

  renderMeta();
  render();
})();
