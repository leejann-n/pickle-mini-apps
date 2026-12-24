const DEMO = [{"id": "d1", "name": "연남 솔잎칼국수", "area": "서울 마포구 · 한식", "adPct": 12, "realPct": 88, "samples": 34, "verdict": "real", "verdictLabel": "찐맛집 유력", "scores": {"clean": 92, "noBubble": 86, "cross": 88}, "mapUrl": "", "praised": ["바지락 칼국수", "겉절이 김치", "들깨 수제비"], "cons": ["점심 웨이팅 20분", "주차 공간 협소"], "signals": {"adPhrases": 4, "receiptOrOwn": 26, "revisit": 11}, "note": "협찬 문구가 적고, 재방문·겉절이 칭찬과 웨이팅 단점이 고르게 나와요."}, {"id": "d2", "name": "성수 버터베이글", "area": "서울 성동구 · 카페/베이커리", "adPct": 34, "realPct": 66, "samples": 28, "verdict": "mixed", "verdictLabel": "반반 · 주의", "scores": {"clean": 68, "noBubble": 52, "cross": 82}, "mapUrl": "", "praised": ["소금버터 베이글", "대파 크림치즈"], "cons": ["가격대가 다소 높음", "주말 품절 빠름"], "signals": {"adPhrases": 9, "receiptOrOwn": 16, "revisit": 4}, "note": "리뷰 이벤트와 초기 체험단 글이 섞여 있지만 타 플랫폼 평점은 양호해요."}];

const ls = {
  get(k, d=null) {
    try { const v = localStorage.getItem(k); return v === null ? d : JSON.parse(v); } catch { return d; }
  },
  set(k, v) {
    try { localStorage.setItem(k, JSON.stringify(v)); } catch {}
  },
  rm(k) {
    try { localStorage.removeItem(k); } catch {}
  }
};

function esc(s) {
  return String(s||"").replace(/[&<>"']/g, m => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[m]));
}
function toast(msg) {
  const el = document.getElementById("toast");
  el.textContent = msg; el.classList.add("show");
  clearTimeout(window._tt);
  window._tt = setTimeout(() => el.classList.remove("show"), 1600);
}

function loadShops() {
  const ids = ls.get("rt_ids", null);
  if (!ids) return DEMO.map(x => ({ ...x, isDemo: true }));
  return ids.map(id => ls.get("rt_item_" + id)).filter(Boolean);
}

function myOf(id) {
  return ls.get("rt_my_" + id, { status: "", memo: "" });
}

function scoresOf(s) {
  if (s.scores) return s.scores;
  const sig = s.signals || { adPhrases: 0, receiptOrOwn: 0, revisit: 0 };
  const samp = Math.max(1, s.samples || 1);
  return {
    clean: Math.max(0, Math.min(100, s.realPct || 0)),
    noBubble: Math.max(20, Math.min(100, Math.round(100 - (sig.adPhrases / samp) * 100))),
    // 재방문 건수를 세지 않은 기록은 점수를 지어내지 않고 비워 둔다
    cross: sig.revisit == null ? null : Math.max(30, Math.min(100, Math.round(50 + (sig.revisit / samp) * 100)))
  };
}

function scoreText(v) {
  return v == null ? "미측정" : String(v);
}

function barColor(v) {
  if (v >= 75) return "#0D9468";
  if (v >= 50) return "#C26B09";
  return "#DC3D26";
}

function verdictOf(adPct) {
  if (adPct <= 25) return { code: "real", label: "찐맛집 유력" };
  if (adPct <= 55) return { code: "mixed", label: "반반 · 주의" };
  return { code: "ad", label: "협찬 비중 높음" };
}

let curFilter = "all";
let delArmed = null;
let openLink = null;
let openShare = null;
let searchQ = "";
let sortBy = "recent";

document.querySelectorAll(".tab").forEach(btn => {
  btn.onclick = () => {
    const name = btn.dataset.tab;
    document.querySelectorAll(".tab").forEach(b => b.classList.toggle("active", b === btn));
    document.querySelectorAll(".panel").forEach(p => p.classList.toggle("active", p.id === "tab-" + name));
    if (name === "cmp") renderCompare();
  };
});

document.getElementById("searchBox").oninput = e => { searchQ = e.target.value.trim().toLowerCase(); renderList(); };
document.getElementById("sortSel").onchange = e => { sortBy = e.target.value; renderList(); };

document.querySelectorAll("#filterChips .chip").forEach(ch => {
  ch.onclick = () => {
    curFilter = ch.dataset.f;
    document.getElementById("searchBox").oninput = e => { searchQ = e.target.value.trim().toLowerCase(); renderList(); };
document.getElementById("sortSel").onchange = e => { sortBy = e.target.value; renderList(); };

document.querySelectorAll("#filterChips .chip").forEach(x => x.classList.toggle("active", x === ch));
    renderList();
  };
});

function renderStats(shops) {
  document.getElementById("stTotal").textContent = shops.length;
  document.getElementById("stReal").textContent = shops.filter(s => s.verdict === "real").length;
  const marked = shops.filter(s => { const m = myOf(s.id); return m.status === "want" || m.status === "been"; }).length;
  document.getElementById("stWant").textContent = marked;
  const rated = shops.map(s => ({ s, r: myOf(s.id).rating || 0 })).filter(x => x.r > 0);
  const hb = document.getElementById("hitBadge");
  if (rated.length) {
    const hits = rated.filter(x => (x.s.realPct >= 75 && x.r >= 4) || (x.s.realPct < 75 && x.r <= 3)).length;
    hb.textContent = `적중률 ${Math.round((hits / rated.length) * 100)}% (${rated.length}곳)`;
    hb.hidden = false;
  } else {
    hb.hidden = true;
  }
}

function ringSvg(pct, color) {
  const r = 30, c = 2 * Math.PI * r;
  const off = c * (1 - Math.max(0, Math.min(100, pct)) / 100);
  return `<svg viewBox="0 0 74 74">
    <circle cx="37" cy="37" r="${r}" fill="none" stroke="#EDE9E3" stroke-width="7"/>
    <circle cx="37" cy="37" r="${r}" fill="none" stroke="${color}" stroke-width="7" stroke-linecap="round"
      stroke-dasharray="${c.toFixed(1)}" stroke-dashoffset="${off.toFixed(1)}"/>
  </svg>`;
}

function renderList() {
  const shops = loadShops();
  renderStats(shops);
  let shown = shops.filter(s => {
    if (curFilter === "want" || curFilter === "been") {
      if (myOf(s.id).status !== curFilter) return false;
    } else if (curFilter !== "all" && s.verdict !== curFilter) {
      return false;
    }
    if (!searchQ) return true;
    const hay = [s.name, s.area, s.note, ...(s.praised||[]), ...(s.cons||[])].join(" ").toLowerCase();
    return hay.includes(searchQ);
  });
  if (sortBy === "real") shown = [...shown].sort((a,b) => (b.realPct||0) - (a.realPct||0));
  if (sortBy === "clean") shown = [...shown].sort((a,b) => (a.adPct||0) - (b.adPct||0));
  const box = document.getElementById("shopList");
  if (!shown.length) {
    box.innerHTML = `<div class="card" style="text-align:center;color:var(--ink-3);font-size:14px;">이 조건에 맞는 가게가 아직 없어요.</div>`;
    return;
  }
  box.innerHTML = shown.map(s => {
    const vc = s.verdict === "real" ? "v-real" : s.verdict === "mixed" ? "v-mixed" : "v-ad";
    const col = s.verdict === "real" ? "#0D9468" : s.verdict === "mixed" ? "#C26B09" : "#DC3D26";
    const sig = s.signals || { adPhrases: 0, receiptOrOwn: 0, revisit: 0 };
    const sc = scoresOf(s);
    const my = myOf(s.id);
    const praised = (s.praised || []).map(p => `<span class="tag">${esc(p)}</span>`).join("");
    const cons = (s.cons || []).map(c => `<span class="tag con">${esc(c)}</span>`).join("");
    const safeMap = (s.mapUrl && /^https:\/\//.test(s.mapUrl)) ? s.mapUrl : "";
    const hasCoords = (typeof s.lat === "number" && typeof s.lng === "number" && isFinite(s.lat) && isFinite(s.lng));
    const mapSrc = hasCoords ? `embed/googlemap/${s.lat.toFixed(6)},${s.lng.toFixed(6)},15` : "";
    const delTxt = delArmed === s.id ? "정말 삭제?" : "삭제";
    return `<article class="shop-card">
      <div class="sc-top">
        <div class="ring-wrap">
          ${ringSvg(s.realPct, col)}
          <div class="ring-center">
            <span class="ring-pct" style="color:${col};">${s.realPct}%</span>
            <span class="ring-lbl">찐리뷰</span>
          </div>
        </div>
        <div class="sc-meta">
          <span class="verdict ${vc}">${esc(s.verdictLabel)}</span>
          <h3 class="sc-name">${esc(s.name)}${s.isDemo ? '<span class="demo-badge">예시</span>' : ''}</h3>
          <div class="sc-area">${esc(s.area)} · 표본 ${s.samples || 0}건 · 협찬/이벤트 ${s.adPct}%</div>
        </div>
      </div>

      <div class="axes">
        <div class="ax-row">
          <span class="ax-lbl">협찬 청정도</span>
          <div class="ax-track"><div class="ax-fill" style="width:${sc.clean}%;background:${barColor(sc.clean)};"></div></div>
          <span class="ax-val">${sc.clean}</span>
        </div>
        <div class="ax-row">
          <span class="ax-lbl">거품 없음</span>
          <div class="ax-track"><div class="ax-fill" style="width:${sc.noBubble}%;background:${barColor(sc.noBubble)};"></div></div>
          <span class="ax-val">${sc.noBubble}</span>
        </div>
        <div class="ax-row">
          <span class="ax-lbl">재방문·교차</span>
          <div class="ax-track"><div class="ax-fill" style="width:${sc.cross ?? 0}%;background:${barColor(sc.cross ?? 0)};"></div></div>
          <span class="ax-val"${sc.cross == null ? ' style="width:auto;flex:none;white-space:nowrap;font-size:11px;color:var(--ink-3);"' : ""}>${scoreText(sc.cross)}</span>
        </div>
      </div>

      <div class="signals">
        <div class="sig"><b>${sig.receiptOrOwn}건</b><span>내돈내산·순수</span></div>
        <div class="sig"><b>${sig.revisit == null ? "미측정" : sig.revisit + "건"}</b><span>재방문·단골</span></div>
        <div class="sig"><b style="color:${sig.adPhrases ? 'var(--ad)' : 'var(--ink)'};">${sig.adPhrases}건</b><span>협찬·이벤트</span></div>
      </div>

      ${praised ? `<div class="row-sec"><div class="row-lbl">공통 칭찬 메뉴</div><div class="tags">${praised}</div></div>` : ""}
      ${cons ? `<div class="row-sec"><div class="row-lbl">솔직한 단점 · 체크 포인트</div><div class="tags">${cons}</div></div>` : ""}
      ${s.note ? `<p class="note">${esc(s.note)}</p>` : ""}

      <div class="action-bar">
        <button class="abtn ${my.status==='want'?'on-want':''}" data-act="want" data-id="${esc(s.id)}">찜</button>
        <button class="abtn ${my.status==='been'?'on-been':''}" data-act="been" data-id="${esc(s.id)}">다녀옴</button>
        ${(safeMap || hasCoords) ? `<button class="abtn" data-act="link" data-id="${esc(s.id)}">${openLink === s.id ? "지도 닫기" : "지도·원문"}</button>` : ""}
        <button class="abtn" data-act="share" data-id="${esc(s.id)}">${openShare === s.id ? "요약 닫기" : "공유 요약"}</button>
        <span class="stars" aria-label="내 별점">${[1,2,3,4,5].map(n => `<button class="star-btn ${(my.rating||0)>=n?'on':''}" data-star="${n}" data-id="${esc(s.id)}">★</button>`).join("")}</span>
        ${!s.isDemo ? `<button class="abtn danger" data-act="del" data-id="${esc(s.id)}">${delTxt}</button>` : ""}
      </div>
      ${(safeMap || hasCoords) && openLink === s.id ? `
        ${hasCoords ? `<div class="map-wrap"><iframe class="map-frame" src="${mapSrc}" loading="lazy"></iframe></div>` : ""}
        ${safeMap ? `<div class="copy-box" style="margin-top:8px;word-break:break-all;font-size:12px;">${esc(safeMap)}<div style="color:var(--ink-3);font-size:11px;margin-top:4px;">길게 눌러 복사해서 브라우저에 붙여 넣어 여세요.</div></div>` : ""}
      ` : ""}
      ${openShare === s.id ? `<div class="copy-box" style="margin-top:8px;white-space:pre-line;font-size:12px;">${esc(`${s.name} (${s.area})\n찐리뷰 추정 ${s.realPct}% · ${s.verdictLabel}\n3축 점수: 청정 ${sc.clean} / 무거품 ${sc.noBubble} / 교차 ${scoreText(sc.cross)}${(s.praised||[]).length ? "\n추천: " + s.praised.slice(0,2).join(", ") : ""}${(s.cons||[]).length ? "\n체크: " + s.cons[0] : ""}`)}<div style="color:var(--ink-3);font-size:11px;margin-top:4px;">길게 눌러 복사해서 친구에게 보내 보세요!</div></div>` : ""}
      <input class="my-note" data-memo="${esc(s.id)}" value="${esc(my.memo||'')}" placeholder="내 한 줄 평 메모 (자동 저장)">
    </article>`;
  }).join("");

  box.querySelectorAll("[data-act]").forEach(b => {
    b.onclick = () => {
      const id = b.dataset.id, act = b.dataset.act;
      if (act === "want" || act === "been") {
        const m = myOf(id);
        m.status = m.status === act ? "" : act;
        ls.set("rt_my_" + id, m);
        renderList();
        toast(m.status === "want" ? "가볼 곳에 찜했어요" : m.status === "been" ? "다녀옴 표시했어요" : "표시를 해제했어요");
      } else if (act === "link") {
        openLink = openLink === id ? null : id;
        renderList();
      } else if (act === "share") {
        openShare = openShare === id ? null : id;
        renderList();
      } else if (act === "del") {
        if (delArmed !== id) {
          delArmed = id;
          renderList();
          setTimeout(() => { if (delArmed === id) { delArmed = null; renderList(); } }, 3000);
          return;
        }
        const ids = (ls.get("rt_ids", []) || []).filter(x => x !== id);
        ls.set("rt_ids", ids);
        ls.rm("rt_item_" + id);
        ls.rm("rt_my_" + id);
        delArmed = null;
        renderList(); renderCompare();
        toast("리포트에서 삭제했어요");
      }
    };
  });

  box.querySelectorAll("[data-star]").forEach(st => {
    st.onclick = () => {
      const id = st.dataset.id, n = parseInt(st.dataset.star, 10);
      const m = myOf(id);
      m.rating = m.rating === n ? 0 : n;
      if (m.rating > 0) m.status = "been";
      ls.set("rt_my_" + id, m);
      renderList();
      toast(m.rating ? `내 별점 ${m.rating}점 저장했어요` : "별점을 지웠어요");
    };
  });

  box.querySelectorAll("[data-memo]").forEach(inp => {
    inp.onchange = () => {
      const id = inp.dataset.memo;
      const m = myOf(id);
      m.memo = inp.value.trim();
      ls.set("rt_my_" + id, m);
      toast("메모 저장했어요");
    };
  });
}

const qNameEl = document.getElementById("qName");
const qLinkEl = document.getElementById("qLink");
qNameEl.value = ls.get("rt_pending_name", "");
qLinkEl.value = ls.get("rt_pending_link", "");
function renderAsk() {
  const n = qNameEl.value.trim();
  const l = qLinkEl.value.trim();
  document.getElementById("qOut").textContent =
    `'${n || "가게 이름과 지역"}'${l ? " (" + l + ")" : ""} 공개 리뷰와 블로그 후기를 분석해서 협찬 청정도·거품 없음·재방문 교차 3축 점수와 장단점을 찐맛집 판독기 미니앱에 추가해 줘.`;
}
qNameEl.oninput = () => { ls.set("rt_pending_name", qNameEl.value.trim()); renderAsk(); };
qLinkEl.oninput = () => { ls.set("rt_pending_link", qLinkEl.value.trim()); renderAsk(); };
renderAsk();

document.getElementById("mAddBtn").onclick = () => {
  const name = document.getElementById("mName").value.trim();
  if (!name) { toast("가게 이름을 입력해 주세요"); return; }
  const adPct = Math.max(0, Math.min(100, parseInt(document.getElementById("mAd").value || "0", 10)));
  const realPct = 100 - adPct;
  const samples = Math.max(1, parseInt(document.getElementById("mSamp").value || "1", 10));
  const v = verdictOf(adPct);
  const existing = ls.get("rt_ids", null);
  const ids = existing ? [...existing] : [];
  const revisitRaw = parseInt(document.getElementById("mRevisit").value, 10);
  const revisit = Number.isNaN(revisitRaw) ? null : Math.max(0, Math.min(samples, revisitRaw));
  // 중간 기록을 지운 뒤 추가해도 남은 기록과 id가 겹치지 않게 가장 큰 번호 다음을 쓴다
  const id = "s" + (Math.max(0, ...ids.map(x => parseInt(String(x).slice(1), 10) || 0)) + 1);
  const rawMap = document.getElementById("mMap").value.trim();
  const item = {
    id, name,
    area: document.getElementById("mArea").value.trim() || "미분류",
    adPct, realPct, samples,
    verdict: v.code, verdictLabel: v.label,
    mapUrl: /^https:\/\//.test(rawMap) ? rawMap : "",
    praised: document.getElementById("mPraise").value.split(",").map(x => x.trim()).filter(Boolean),
    cons: document.getElementById("mCon").value.split(",").map(x => x.trim()).filter(Boolean),
    signals: {
      adPhrases: Math.round(samples * adPct / 100),
      receiptOrOwn: Math.round(samples * realPct / 100),
      revisit
    },
    note: "직접 기록한 판독 결과예요."
  };
  ids.unshift(id);
  ls.set("rt_ids", ids);
  ls.set("rt_item_" + id, item);
  document.getElementById("mName").value = "";
  document.getElementById("mArea").value = "";
  document.getElementById("mRevisit").value = "";
  document.getElementById("mPraise").value = "";
  document.getElementById("mCon").value = "";
  document.getElementById("mMap").value = "";
  renderList(); renderCompare();
  document.querySelector('.tab[data-tab="list"]').click();
  toast("리포트에 저장했어요");
};

function renderCompare() {
  const shops = loadShops();
  const selA = document.getElementById("cmpA");
  const selB = document.getElementById("cmpB");
  const prevA = selA.value, prevB = selB.value;
  selA.innerHTML = shops.map(s => `<option value="${esc(s.id)}">${esc(s.name)}</option>`).join("");
  selB.innerHTML = selA.innerHTML;
  if (shops.length) selA.value = shops.some(x => x.id === prevA) ? prevA : shops[0].id;
  if (shops.length > 1) selB.value = shops.some(x => x.id === prevB) ? prevB : shops[1].id;

  const paint = () => {
    const a = shops.find(x => x.id === selA.value);
    const b = shops.find(x => x.id === selB.value);
    document.getElementById("cmpBox").innerHTML = [a, b].map(s => {
      if (!s) return "";
      const col = s.verdict === "real" ? "var(--real)" : s.verdict === "mixed" ? "var(--mix)" : "var(--ad)";
      const sc = scoresOf(s);
      return `<div class="cmp-col">
        <div style="font-size:16px;font-weight:800;margin-bottom:6px;">${esc(s.name)}</div>
        <div class="cmp-row"><span class="cmp-lbl">판정</span>${esc(s.verdictLabel)}</div>
        <div class="cmp-row"><span class="cmp-lbl">찐리뷰 추정</span><b style="color:${col};">${s.realPct}%</b></div>
        <div class="cmp-row"><span class="cmp-lbl">청정 · 무거품 · 교차</span>${sc.clean} / ${sc.noBubble} / ${scoreText(sc.cross)}</div>
        <div class="cmp-row"><span class="cmp-lbl">표본 수</span>${s.samples}건</div>
        <div class="cmp-row"><span class="cmp-lbl">칭찬 메뉴</span>${esc((s.praised||[]).join(", ") || "-")}</div>
        <div class="cmp-row"><span class="cmp-lbl">솔직 단점</span>${esc((s.cons||[]).join(", ") || "-")}</div>
      </div>`;
    }).join("");
  };
  selA.onchange = paint;
  selB.onchange = paint;
  paint();
}

renderList(); renderCompare();
