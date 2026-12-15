/* UI/UX 프로토타입 뷰어: PC / MO 전환, 화면 이동, 간단한 버튼 클릭 효과 */
(function () {
  const stage = document.getElementById("uxDevice");
  if (!stage) return;

  const tabs = document.querySelectorAll("[data-device]");
  const list = document.getElementById("uxScreens");
  const hint = document.getElementById("hintToggle");
  let device = "pc", screenId = null, toastTimer;

  /* 임시 화면: 핫스팟 위치에 맞춰 가짜 버튼을 그려줌 (실제 이미지를 넣으면 사라짐) */
  function placeholder(dev, id, scr) {
    const [W, H] = UIUX[dev].size;
    const rects = scr.hotspots.map(h => {
      const x = W * h.x / 100, y = H * h.y / 100, w = W * h.w / 100, ht = H * h.h / 100;
      return `<rect x="${x}" y="${y}" width="${w}" height="${ht}" rx="${ht / 4}" fill="#fff" stroke="#c9cdd8" stroke-width="2"/>
        <text x="${x + w / 2}" y="${y + ht / 2}" text-anchor="middle" dominant-baseline="middle" font-family="sans-serif" font-size="${Math.min(ht * .42, W / 40 + 6)}" fill="#555">${h.label}</text>`;
    }).join("");
    return PF.svgURI(
      `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
        <rect width="100%" height="100%" fill="#eef0f6"/>
        <text x="50%" y="${H * .3}" text-anchor="middle" font-family="sans-serif" font-size="${W / 14}" font-weight="700" fill="#b4b9cc">${dev.toUpperCase()} · ${scr.label}</text>
        <text x="50%" y="${H * .3 + W / 10}" text-anchor="middle" font-family="sans-serif" font-size="${W / 36}" fill="#b4b9cc">(임시 화면 – 실제 시안 이미지로 교체하세요)</text>
        ${rects}
      </svg>`
    );
  }

  function toast(el, text) {
    let t = el.querySelector(".toast");
    if (!t) { t = document.createElement("div"); t.className = "toast"; el.appendChild(t); }
    t.textContent = text;
    t.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove("show"), 1800);
  }

  function showScreen(id) {
    screenId = id;
    const data = UIUX[device];
    const scr = data.screens[id];
    const frameCls = device === "pc" ? "frame-pc" : "frame-mo";
    const src = scr.img || placeholder(device, id, scr);
    const hs = scr.hotspots.map((h, i) =>
      `<button class="hs" data-i="${i}" aria-label="${h.label}"
        style="left:${h.x}%;top:${h.y}%;width:${h.w}%;height:${h.h}%"></button>`).join("");

    stage.innerHTML = `<div class="${frameCls}"><div class="screen ${hint.checked ? "show-hs" : ""}" id="uxScreen">
      <img src="${src}" alt="${scr.label}" draggable="false">${hs}</div></div>`;

    const screenEl = document.getElementById("uxScreen");
    screenEl.addEventListener("click", e => {
      const b = e.target.closest(".hs");
      if (!b) return;
      const h = scr.hotspots[+b.dataset.i];
      if (h.type === "goto") showScreen(h.to);
      else if (h.type === "toggle") b.classList.toggle("active");
      else if (h.type === "toast") toast(screenEl, h.text);
    });

    list.querySelectorAll("button").forEach(b => b.classList.toggle("on", b.dataset.id === id));
  }

  function buildList() {
    const screens = UIUX[device].screens;
    list.innerHTML = Object.keys(screens).map(id =>
      `<li><button data-id="${id}">${screens[id].label}</button></li>`).join("");
  }

  function setDevice(d) {
    device = d;
    tabs.forEach(t => t.classList.toggle("on", t.dataset.device === d));
    buildList();
    showScreen(UIUX[d].start);
  }

  tabs.forEach(t => t.addEventListener("click", () => setDevice(t.dataset.device)));
  list.addEventListener("click", e => {
    const b = e.target.closest("button");
    if (b) showScreen(b.dataset.id);
  });
  hint.addEventListener("change", () => {
    const s = document.getElementById("uxScreen");
    if (s) s.classList.toggle("show-hs", hint.checked);
  });

  setDevice("pc");
})();
