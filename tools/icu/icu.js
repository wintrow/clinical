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
    metaEl.innerHTML = `ARDSnet：<a href="${data.meta.ardsPdf}" target="_blank" rel="noopener">PDF</a> · ARDS 定義：<a href="${data.meta.ardsDefUrl}" target="_blank" rel="noopener">AJRCCM 2024</a> · SSC 2026：<a href="${data.sepsis.url}" target="_blank" rel="noopener">摘要</a>`;
    footerEl.textContent = data.meta.note;
  }

  function placeholderFor(v) {
    if (v === "drugs") return "搜尋藥物…";
    if (v === "ecmo") return "搜尋 ELSO、VV、ECPR、weaning…";
    if (v === "sepsis") return "搜尋 SSC、抗生素、MAP、NE…";
    if (v === "hemo") return "搜尋 PiCCO、Swan-Ganz、PAWP、SVR…";
    return "搜尋 ARDS、PEEP、VT、SBT…";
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
        searchEl.placeholder = placeholderFor(view);
        render();
      });
      tabsEl.appendChild(btn);
    });
  }

  function setPanels() {
    $("panel-vent").hidden = view !== "vent";
    $("panel-hemo").hidden = view !== "hemo";
    $("panel-ecmo").hidden = view !== "ecmo";
    $("panel-sepsis").hidden = view !== "sepsis";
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

  function renderArdsRatio() {
    let fio2pct = parseFloat($("ards-fio2")?.value);
    const o2flow = parseFloat($("ards-o2flow")?.value);
    const pao2 = parseFloat($("ards-pao2")?.value);
    const spo2 = parseFloat($("ards-spo2")?.value);
    const out = $("ards-ratio-out");
    if (!out) return;

    let estimated = false;
    if (!(fio2pct > 0) && o2flow >= 0) {
      fio2pct = Math.min(100, (0.21 + 0.03 * o2flow) * 100);
      estimated = true;
    }

    if (!(fio2pct > 0)) {
      out.innerHTML = `<p class="hint">輸入 FiO₂（%）或 O₂ 流量後計算 P/F／S/F。</p>`;
      return;
    }
    const fio2 = fio2pct > 1 ? fio2pct / 100 : fio2pct;
    const bits = [];

    if (pao2 > 0) {
      const pf = pao2 / fio2;
      let sev = "未達 intubated ARDS 氧合切點（P/F>300）";
      let cls = "vis-flag--low";
      if (pf <= 100) {
        sev = "Severe（P/F ≤100）";
        cls = "vis-flag--high";
      } else if (pf <= 200) {
        sev = "Moderate（100 < P/F ≤200）";
        cls = "vis-flag--mid";
      } else if (pf <= 300) {
        sev = "Mild（200 < P/F ≤300）";
        cls = "vis-flag--mid";
      }
      bits.push(`
        <div><span>P/F</span><strong>${pf.toFixed(0)}</strong></div>
        <div class="vis-flag ${cls}" style="grid-column:1/-1">${sev}</div>
      `);
    }

    if (spo2 > 0) {
      if (spo2 > 97) {
        bits.push(`<div class="vis-flag vis-flag--mid" style="grid-column:1/-1">SpO₂ >97%：S/F 不宜用於分級</div>`);
      } else {
        const sf = spo2 / fio2;
        let sev = "未達 intubated ARDS 氧合切點（S/F>315）";
        let cls = "vis-flag--low";
        if (sf <= 148) {
          sev = "Severe（S/F ≤148）";
          cls = "vis-flag--high";
        } else if (sf <= 235) {
          sev = "Moderate（148 < S/F ≤235）";
          cls = "vis-flag--mid";
        } else if (sf <= 315) {
          sev = "Mild（235 < S/F ≤315）";
          cls = "vis-flag--mid";
        }
        bits.push(`
          <div><span>S/F</span><strong>${sf.toFixed(0)}</strong></div>
          <div class="vis-flag ${cls}" style="grid-column:1/-1">${sev}</div>
        `);
      }
    }

    if (!bits.length) {
      out.innerHTML = `<p class="hint">再填 PaO₂ 與／或 SpO₂。</p>`;
      return;
    }
    const estNote = estimated
      ? `<p class="hint">使用估計 FiO₂ ${(fio2 * 100).toFixed(0)}%（由流量推估）。</p>`
      : "";
    out.innerHTML = `${estNote}<div class="pbw-grid">${bits.join("")}</div>`;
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

    const showArds =
      !query ||
      hit("ards", "definition", "定義", "p/f", "s/f", "pao2", "spo2", "mild", "moderate", "severe", "hfno", "nonintubated");

    if (showArds && data.vent.ardsDef) {
      const def = data.vent.ardsDef;
      const ardsCard = document.createElement("section");
      ardsCard.className = "icu-card";
      const cite = def.cite || data.meta.ardsDefRef || "";
      const link = def.url
        ? ` · <a href="${def.url}" target="_blank" rel="noopener">全文</a>`
        : "";
      ardsCard.innerHTML = `
        <h3>ARDS 全球新定義（2024）</h3>
        <p class="hint" style="margin-top:0.35rem">${def.source}${cite ? ` · ${cite}` : ""}${link}</p>
        <p class="hint">${def.note}</p>
        <div class="ards-core"></div>
        <div class="ards-cats"></div>
        <div class="vis-form" style="margin-top:0.85rem">
          <label>FiO₂ <span><input id="ards-fio2" type="number" inputmode="decimal" min="21" max="100" step="1" placeholder="50" /> %</span></label>
          <label>PaO₂ <span><input id="ards-pao2" type="number" inputmode="decimal" min="0" step="1" placeholder="80" /> mmHg</span></label>
          <label>SpO₂ <span><input id="ards-spo2" type="number" inputmode="decimal" min="0" max="100" step="1" placeholder="94" /> %</span></label>
          <label>O₂ 流量 <span><input id="ards-o2flow" type="number" inputmode="decimal" min="0" step="1" placeholder="30" /> L/min</span></label>
        </div>
        <p class="hint">無設定 FiO₂ 時可估：FiO₂ ≈ 0.21 + 0.03×流量（L/min）。</p>
        <div id="ards-ratio-out"></div>
      `;
      const coreWrap = ardsCard.querySelector(".ards-core");
      (def.core || []).forEach((c) => {
        if (query && !hit(c.name, ...(c.points || []))) return;
        const block = document.createElement("div");
        block.className = "ards-cat";
        block.innerHTML = `<h4>${c.name}</h4><ul>${c.points.map((p) => `<li>${p}</li>`).join("")}</ul>`;
        coreWrap.appendChild(block);
      });
      const cats = ardsCard.querySelector(".ards-cats");
      def.categories.forEach((c) => {
        if (query && !hit(c.name, ...(c.points || []))) return;
        const block = document.createElement("div");
        block.className = "ards-cat";
        block.innerHTML = `<h4>${c.name}</h4><ul>${c.points.map((p) => `<li>${p}</li>`).join("")}</ul>`;
        cats.appendChild(block);
      });
      if (def.practical?.length) {
        const filtered = def.practical.filter((t) => hit("測量", "實務", t));
        if (!query || filtered.length) {
          const prac = document.createElement("div");
          prac.className = "ards-cat";
          prac.style.marginTop = "0.75rem";
          prac.innerHTML = `<h4>測量／實務重點</h4><ul>${(query ? filtered : def.practical)
            .map((p) => `<li>${p}</li>`)
            .join("")}</ul>`;
          ardsCard.appendChild(prac);
        }
      }
      root.appendChild(ardsCard);
      ["ards-fio2", "ards-pao2", "ards-spo2", "ards-o2flow"].forEach((id) => {
        ardsCard.querySelector("#" + id)?.addEventListener("input", renderArdsRatio);
      });
      renderArdsRatio();
    }

    const showIx =
      !query ||
      hit(
        "corticosteroid",
        "類固醇",
        "ecmo",
        "nmba",
        "cisatracurium",
        "peep",
        "介入",
        "steroid",
        "dexamethasone",
        "prone"
      );

    if (showIx && data.vent.ardsInterventions) {
      const ix = data.vent.ardsInterventions;
      const wrap = document.createElement("section");
      wrap.className = "icu-card";
      wrap.innerHTML = `
        <h3>ARDS 介入建議</h3>
        <p class="hint" style="margin-top:0.35rem">${ix.source}</p>
        <div class="ards-ix-list"></div>
      `;
      const list = wrap.querySelector(".ards-ix-list");
      ix.items.forEach((item) => {
        if (
          query &&
          !hit(item.name, item.population, ...(item.precautions || []), ...(item.practical || []))
        ) {
          return;
        }
        const card = document.createElement("article");
        card.className = "ards-ix";
        card.innerHTML = `
          <div class="ards-ix__head">
            <h4>${item.name}</h4>
            <span class="ards-ix__pop">${item.population}</span>
          </div>
          <div class="ards-ix__cols">
            <div>
              <div class="ards-ix__label">注意</div>
              <ul>${item.precautions.map((p) => `<li>${p}</li>`).join("")}</ul>
            </div>
            <div>
              <div class="ards-ix__label">實務</div>
              <ul>${item.practical.map((p) => `<li>${p}</li>`).join("")}</ul>
            </div>
          </div>
        `;
        list.appendChild(card);
      });
      if (list.children.length) root.appendChild(wrap);
    }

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
      ["ARDSnet 納入條件", data.vent.inclusion],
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

  function numVal(id) {
    const v = parseFloat($(id)?.value);
    return Number.isFinite(v) && v >= 0 ? v : 0;
  }

  function renderVis() {
    const wt = parseFloat($("vis-wt")?.value);
    const dopaAbs = numVal("vis-dopa");
    const dobuAbs = numVal("vis-dobu");
    const epiAbs = numVal("vis-epi");
    const norepiAbs = numVal("vis-norepi");
    const milAbs = numVal("vis-mil");
    const vasoUmin = numVal("vis-vaso");
    const levoAbs = numVal("vis-levo");
    const out = $("vis-out");
    if (!out) return;

    if (!(wt > 0)) {
      out.innerHTML = `<p class="hint">輸入體重與滴速（µg/min 或 U/min，不含體重）後計算；空白視為 0。</p>`;
      return;
    }

    const dopa = dopaAbs / wt;
    const dobu = dobuAbs / wt;
    const epi = epiAbs / wt;
    const norepi = norepiAbs / wt;
    const mil = milAbs / wt;
    const levo = levoAbs / wt;
    const vasoPerKg = vasoUmin / wt;
    const is = dopa + dobu + 100 * epi;
    const vis = is + 10 * mil + 10000 * vasoPerKg + 100 * norepi;
    const visLevo = vis + 50 * levo;

    let flag = "支持強度相對低";
    let flagClass = "vis-flag--low";
    if (vis >= 61.4) {
      flag = "文獻中 pre-ECMO VIS≥61.4 與較差存活相關（參考切點）";
      flagClass = "vis-flag--high";
    } else if (vis >= 30) {
      flag = "中高強度藥理支持，需合併灌流／Echo 評估";
      flagClass = "vis-flag--mid";
    }

    out.innerHTML = `
      <div class="pbw-grid">
        <div><span>IS</span><strong>${is.toFixed(1)}</strong></div>
        <div><span>VIS（Gaies）</span><strong>${vis.toFixed(1)}</strong></div>
        <div><span>VIS＋levo</span><strong>${visLevo.toFixed(1)}</strong></div>
        <div><span>換算後 AVP</span><strong>${vasoPerKg.toFixed(5)} U/kg/min</strong></div>
      </div>
      <p class="hint" style="margin-top:0.65rem">已將 µg/min ÷ 體重 → µg/kg/min 再代入公式（例 NE ${norepiAbs || 0} µg/min ÷ ${wt} kg = ${norepi.toFixed(3)} µg/kg/min）。</p>
      <p class="vis-flag ${flagClass}">${flag}</p>
    `;
  }

  function bindVisCalc(root) {
    root.querySelectorAll("[data-vis]").forEach((el) => {
      el.addEventListener("input", renderVis);
    });
    renderVis();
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
    if (goals.children.length) root.appendChild(goals);

    (data.ecmo.guidelines || []).forEach((g) => {
      const guideKeys = [g.title, g.source, g.note, g.id, ...(g.sections || []).flatMap((s) => [s.title, ...(s.points || [])])];
      const pearlKeys = (g.pearls || []).flatMap((p) => [p.label, p.value, p.hint]);
      if (query && !hit(...guideKeys, ...pearlKeys)) return;

      const head = document.createElement("article");
      head.className = "icu-card";
      head.innerHTML = `
        <h3>${g.title}</h3>
        <p class="hint" style="margin-top:0.35rem">${g.source}</p>
        <p class="hint">${g.note}</p>
        <p class="hint"><a href="${g.url}" target="_blank" rel="noopener">原文連結</a></p>
      `;
      root.appendChild(head);

      if (g.pearls?.length) {
        const gGoals = document.createElement("div");
        gGoals.className = "goal-grid";
        g.pearls.forEach((t) => {
          if (query && !hit(t.label, t.value, t.hint, g.id, g.title)) return;
          const card = document.createElement("div");
          card.className = "goal-card";
          card.innerHTML = `<div class="goal-card__label">${t.label}</div><div class="goal-card__value">${t.value}</div><div class="goal-card__hint">${t.hint}</div>`;
          gGoals.appendChild(card);
        });
        if (gGoals.children.length) root.appendChild(gGoals);
      }

      (g.sections || []).forEach((sec) => {
        if (query && !hit(sec.title, ...(sec.points || []), g.title, g.id)) return;
        const block = listBlock(sec.title, sec.points);
        if (block) root.appendChild(block);
      });
    });

    if (data.ecmo.bedside?.length) {
      const wrap = document.createElement("section");
      wrap.className = "icu-card";
      wrap.innerHTML = `<h3>床邊實務／排除問題</h3><div class="ards-ix-list" id="ecmo-bedside"></div>`;
      const list = wrap.querySelector("#ecmo-bedside");
      let shown = 0;
      data.ecmo.bedside.forEach((item) => {
        if (query && !hit(item.title, ...(item.points || []))) return;
        shown += 1;
        const card = document.createElement("article");
        card.className = "ards-ix";
        card.innerHTML = `
          <div class="ards-ix__head"><h4>${item.title}</h4></div>
          <ul>${item.points.map((p) => `<li>${p}</li>`).join("")}</ul>
        `;
        list.appendChild(card);
      });
      if (shown) root.appendChild(wrap);
    }

    const showScores =
      !query ||
      hit("vis", "is", "inotropic", "vasoactive", "分數", "升壓", "強心", "gaies", "wernovsky");

    if (showScores) {
      const calc = document.createElement("section");
      calc.className = "icu-card pbw-card";
      calc.innerHTML = `
        <h3>IS／VIS 計算</h3>
        <p class="hint" style="margin-top:0.35rem">輸入<strong>不含體重</strong>的滴速：強心／升壓為 µg/min；Vasopressin 為 U/min。系統會 ÷體重換成公式用的 µg/kg/min（或 U/kg/min）。</p>
        <div class="vis-form">
          <label>體重 <span><input id="vis-wt" data-vis type="number" inputmode="decimal" min="1" step="0.1" placeholder="70" /> kg</span></label>
          <label>Dopamine <span><input id="vis-dopa" data-vis type="number" inputmode="decimal" min="0" step="1" placeholder="0" /> µg/min</span></label>
          <label>Dobutamine <span><input id="vis-dobu" data-vis type="number" inputmode="decimal" min="0" step="1" placeholder="0" /> µg/min</span></label>
          <label>Epinephrine <span><input id="vis-epi" data-vis type="number" inputmode="decimal" min="0" step="0.1" placeholder="0" /> µg/min</span></label>
          <label>Norepinephrine <span><input id="vis-norepi" data-vis type="number" inputmode="decimal" min="0" step="0.1" placeholder="0" /> µg/min</span></label>
          <label>Milrinone <span><input id="vis-mil" data-vis type="number" inputmode="decimal" min="0" step="1" placeholder="0" /> µg/min</span></label>
          <label>Vasopressin <span><input id="vis-vaso" data-vis type="number" inputmode="decimal" min="0" step="0.01" placeholder="0" /> U/min</span></label>
          <label>Levosimendan <span><input id="vis-levo" data-vis type="number" inputmode="decimal" min="0" step="0.1" placeholder="0" /> µg/min</span></label>
        </div>
        <div id="vis-out"></div>
      `;
      root.appendChild(calc);
      bindVisCalc(calc);

      const formulas = document.createElement("article");
      formulas.className = "icu-card";
      formulas.innerHTML = `<h3>公式</h3><ul>${data.ecmo.scores.formulas
        .map((f) => `<li><strong>${f.name}</strong>：${f.formula}</li>`)
        .join("")}</ul>`;
      root.appendChild(formulas);

      const notes = listBlock("判讀重點", data.ecmo.scores.notes);
      if (notes) root.appendChild(notes);
    }

    data.ecmo.criteria.forEach((c) => {
      if (query && !hit(c.title, ...(c.points || []))) return;
      const block = listBlock(c.title, c.points);
      if (block) root.appendChild(block);
    });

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

  function renderHemoCalc() {
    const ht = parseFloat($("hemo-ht")?.value);
    const wt = parseFloat($("hemo-wt")?.value);
    const hr = parseFloat($("hemo-hr")?.value);
    const sv = parseFloat($("hemo-sv")?.value);
    const coIn = parseFloat($("hemo-co")?.value);
    const map = parseFloat($("hemo-map")?.value);
    const cvp = parseFloat($("hemo-cvp")?.value);
    const mpap = parseFloat($("hemo-mpap")?.value);
    const pcwp = parseFloat($("hemo-pcwp")?.value);
    const out = $("hemo-calc-out");
    if (!out) return;

    let bsa = null;
    if (ht > 0 && wt > 0) {
      bsa = Math.sqrt((ht * wt) / 3600);
    }

    let co = Number.isFinite(coIn) && coIn > 0 ? coIn : null;
    if (!co && Number.isFinite(sv) && Number.isFinite(hr) && sv > 0 && hr > 0) {
      co = (sv * hr) / 1000;
    }

    if (!co) {
      out.innerHTML = `<p class="hint">輸入 CO，或 SV＋HR；可再填身高體重算 BSA／CI／SVRI。</p>`;
      return;
    }

    const cells = [];
    cells.push(`<div><span>CO</span><strong>${co.toFixed(2)} L/min</strong></div>`);

    if (bsa) {
      const ci = co / bsa;
      cells.push(`<div><span>BSA</span><strong>${bsa.toFixed(2)} m²</strong></div>`);
      cells.push(`<div><span>CI</span><strong>${ci.toFixed(2)} L/min/m²</strong></div>`);
      if (Number.isFinite(map) && Number.isFinite(cvp)) {
        const svri = (80 * (map - cvp)) / ci;
        cells.push(`<div><span>SVRI</span><strong>${svri.toFixed(0)}</strong></div>`);
      }
    }

    if (Number.isFinite(map) && Number.isFinite(cvp)) {
      const svr = (80 * (map - cvp)) / co;
      cells.push(`<div><span>SVR</span><strong>${svr.toFixed(0)} dyn</strong></div>`);
    }

    if (Number.isFinite(mpap) && Number.isFinite(pcwp)) {
      const pvr = (80 * (mpap - pcwp)) / co;
      cells.push(`<div><span>PVR</span><strong>${pvr.toFixed(0)} dyn</strong></div>`);
      if (bsa) {
        cells.push(`<div><span>PVRI</span><strong>${(pvr * bsa).toFixed(0)}</strong></div>`);
      }
    }

    out.innerHTML = `<div class="pbw-grid">${cells.join("")}</div>`;
  }

  function renderHemo() {
    const root = $("hemo-body");
    root.innerHTML = "";
    const h = data.hemo;
    if (!h) return;

    const head = document.createElement("article");
    head.className = "icu-card";
    head.innerHTML = `
      <h3>${h.title}</h3>
      <p class="hint" style="margin-top:0.35rem">${h.source}</p>
      <p class="hint">${h.note}</p>
    `;
    root.appendChild(head);

    const calc = document.createElement("section");
    calc.className = "icu-card";
    calc.innerHTML = `
      <h3>快速計算</h3>
      <div class="vis-form">
        <label>身高 <span><input id="hemo-ht" data-hemo type="number" inputmode="decimal" min="100" step="0.1" placeholder="170" /> cm</span></label>
        <label>體重 <span><input id="hemo-wt" data-hemo type="number" inputmode="decimal" min="1" step="0.1" placeholder="70" /> kg</span></label>
        <label>HR <span><input id="hemo-hr" data-hemo type="number" inputmode="decimal" min="0" step="1" placeholder="90" /></span></label>
        <label>SV <span><input id="hemo-sv" data-hemo type="number" inputmode="decimal" min="0" step="1" placeholder="70" /> mL</span></label>
        <label>CO <span><input id="hemo-co" data-hemo type="number" inputmode="decimal" min="0" step="0.1" placeholder="或直接填" /> L/min</span></label>
        <label>MAP <span><input id="hemo-map" data-hemo type="number" inputmode="decimal" min="0" step="1" placeholder="75" /> mmHg</span></label>
        <label>CVP <span><input id="hemo-cvp" data-hemo type="number" inputmode="decimal" min="0" step="1" placeholder="8" /> mmHg</span></label>
        <label>MPAP <span><input id="hemo-mpap" data-hemo type="number" inputmode="decimal" min="0" step="1" placeholder="25" /> mmHg</span></label>
        <label>PCWP <span><input id="hemo-pcwp" data-hemo type="number" inputmode="decimal" min="0" step="1" placeholder="12" /> mmHg</span></label>
      </div>
      <div id="hemo-calc-out"></div>
    `;
    root.appendChild(calc);
    calc.querySelectorAll("[data-hemo]").forEach((el) => {
      el.addEventListener("input", renderHemoCalc);
    });
    renderHemoCalc();

    function appendHemoGroup(title, params, extraKeys = []) {
      const matched = (params || []).filter((p) =>
        hit(title, p.name, p.formula, p.ref, ...(p.notes || []), ...extraKeys)
      );
      if (!matched.length) return 0;
      const head = document.createElement("h3");
      head.className = "hemo-group-title";
      head.textContent = title;
      root.appendChild(head);
      const list = document.createElement("div");
      list.className = "hemo-list";
      matched.forEach((p) => {
        const card = document.createElement("article");
        card.className = "hemo-card";
        const notes = (p.notes || []).map((n) => `<li>${n}</li>`).join("");
        card.innerHTML = `
          <h4>${p.name}</h4>
          <div class="hemo-card__formula">${p.formula}</div>
          <div class="hemo-card__ref">${p.ref}</div>
          ${notes ? `<ul>${notes}</ul>` : ""}
        `;
        list.appendChild(card);
      });
      root.appendChild(list);
      return matched.length;
    }

    let shown = 0;
    shown += appendHemoGroup("PiCCO／通用參數", h.params, ["picco", "gedv", "evlw", "svv"]);
    if (h.swanGanz) {
      shown += appendHemoGroup(h.swanGanz.title, h.swanGanz.params, [
        "swan",
        "ganz",
        "pac",
        "pawp",
        "pcwp",
        "wedge",
      ]);
      if (!query && h.swanGanz.note) {
        const note = document.createElement("p");
        note.className = "hint";
        note.textContent = h.swanGanz.note;
        root.appendChild(note);
      }
    }
    if (!shown) root.insertAdjacentHTML("beforeend", `<p class="empty-hint">沒有符合的參數。</p>`);
  }

  function renderSepsis() {
    const root = $("sepsis-body");
    root.innerHTML = "";
    const s = data.sepsis;
    if (!s) return;

    const head = document.createElement("article");
    head.className = "icu-card";
    head.innerHTML = `
      <h3>${s.title}</h3>
      <p class="hint" style="margin-top:0.35rem">${s.source}</p>
      <p class="hint">${s.note}</p>
      <p class="hint">
        <a href="${s.url}" target="_blank" rel="noopener">Executive Summary</a>
        ·
        <a href="${s.fullUrl}" target="_blank" rel="noopener">Full guideline（SCCM）</a>
      </p>
    `;
    root.appendChild(head);

    const goals = document.createElement("div");
    goals.className = "goal-grid";
    s.pearls.forEach((t) => {
      if (!hit(t.label, t.value, t.hint, "sepsis", "ssc")) return;
      const card = document.createElement("div");
      card.className = "goal-card";
      card.innerHTML = `<div class="goal-card__label">${t.label}</div><div class="goal-card__value">${t.value}</div><div class="goal-card__hint">${t.hint}</div>`;
      goals.appendChild(card);
    });
    if (goals.children.length) root.appendChild(goals);

    [
      ["早期復甦／篩檢", s.early],
      ["感染／抗生素", s.infection],
      ["血流動力", s.hemo],
      ["輔助治療", s.adjunct],
      ["相對 2021 的重點變化", s.changed2026],
    ].forEach(([title, items]) => {
      const block = listBlock(title, items);
      if (block) root.appendChild(block);
    });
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
    if (view === "hemo") renderHemo();
    if (view === "ecmo") renderEcmo();
    if (view === "sepsis") renderSepsis();
    if (view === "drugs") renderDrugs();
  }

  searchEl.addEventListener("input", () => {
    query = norm(searchEl.value.trim());
    render();
  });

  renderMeta();
  render();
})();
