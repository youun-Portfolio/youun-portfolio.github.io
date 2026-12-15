/* 공통 스크립트: 모바일 메뉴 / 메인 카드 / 작업물 목록 / 팝업 뷰어 */
(function () {
  /* ---------- 임시(placeholder) 이미지 생성 ---------- */
  function svgURI(svg) {
    return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
  }
  function ph(w, h, label, idx) {
    const hue = (idx * 47 + 220) % 360;
    return svgURI(
      `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
        <rect width="100%" height="100%" fill="hsl(${hue},38%,90%)"/>
        <rect x="${w * .1}" y="${h * .1}" width="${w * .8}" height="${h * .8}" rx="${w * .02}" fill="none" stroke="hsl(${hue},30%,70%)" stroke-width="${Math.max(2, w / 300)}" stroke-dasharray="${w / 40} ${w / 60}"/>
        <text x="50%" y="50%" text-anchor="middle" dominant-baseline="middle" font-family="sans-serif" font-size="${w / 18}" fill="hsl(${hue},25%,40%)">${label}</text>
      </svg>`
    );
  }
  function phTall(label, idx) {
    // 상세페이지용 세로로 긴 임시 이미지
    const w = 860, hue = (idx * 47 + 220) % 360;
    let blocks = "", y = 0;
    const hs = [700, 520, 640, 520, 620, 420];
    hs.forEach((h, i) => {
      blocks += `<rect y="${y}" width="${w}" height="${h}" fill="hsl(${(hue + i * 14) % 360},${i % 2 ? 30 : 40}%,${i % 2 ? 94 : 88}%)"/>
        <text x="50%" y="${y + h / 2}" text-anchor="middle" font-family="sans-serif" font-size="34" fill="hsl(${hue},25%,38%)">${label} · SECTION ${i + 1}</text>`;
      y += h;
    });
    return svgURI(`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${y}" viewBox="0 0 ${w} ${y}">${blocks}</svg>`);
  }
  function ratioWH(r, base) {
    const [a, b] = r.split("/").map(Number);
    return [base, Math.round(base * b / a)];
  }
  const catOf = id => CATEGORIES.find(c => c.id === id);
  function thumbSrc(catId, item, i) {
    if (item.thumb) return item.thumb;
    const [w, h] = ratioWH(catOf(catId).ratio, 800);
    return ph(w, h, item.title, i);
  }
  window.PF = { ph, phTall, ratioWH, svgURI };

  /* ---------- 모바일 메뉴 ---------- */
  const btn = document.querySelector(".menu-btn");
  const gnb = document.querySelector(".gnb");
  if (btn && gnb) {
    btn.addEventListener("click", () => {
      const open = gnb.classList.toggle("open");
      btn.setAttribute("aria-expanded", open);
    });
  }

  /* ---------- 메인: 카테고리 카드 ---------- */
  const catGrid = document.getElementById("catGrid");
  if (catGrid) {
    catGrid.innerHTML = CATEGORIES.map((c, i) => {
      let src;
      if (c.id === "uiux") {
        const [w, h] = ratioWH(c.ratio, 800);
        src = ph(w, h, "UI / UX", 5);
      } else {
        src = thumbSrc(c.id, ITEMS[c.id][0], i);
      }
      return `<a class="cat-card ${i === 0 || i === CATEGORIES.length - 1 ? "big" : ""}" href="${c.file}">
        <img src="${src}" alt="${c.title}" loading="lazy">
        <div class="cap"><b>${c.title}</b><em>${c.en}</em></div>
      </a>`;
    }).join("");
  }

  /* ---------- 메인: 소개/연락처 ---------- */
  const setText = (id, t) => { const el = document.getElementById(id); if (el) el.textContent = t; };
  setText("siteIntro", SITE.intro);
  setText("siteAbout", SITE.about);
  const mail = document.getElementById("siteMail");
  if (mail) { mail.textContent = SITE.email; mail.href = "mailto:" + SITE.email; }
  const blog = document.getElementById("siteBlog");
  if (blog) {
    if (SITE.blog) { blog.textContent = SITE.blog; blog.href = SITE.blog; }
    else blog.closest("li").style.display = "none";
  }

  /* ---------- 서브페이지: 작업물 목록 + 팝업 ---------- */
  const grid = document.getElementById("workGrid");
  if (!grid) return;
  const catId = grid.dataset.cat;
  const cat = catOf(catId);
  const items = ITEMS[catId];

  grid.innerHTML = items.map((it, i) => `
    <button class="work" data-i="${i}" aria-label="${it.title} 크게 보기">
      <div class="thumb" style="aspect-ratio:${cat.ratio}">
        <img src="${thumbSrc(catId, it, i)}" alt="${it.title}" loading="lazy">
      </div>
      <div class="name">${it.title}</div>
    </button>`).join("");

  const modal = document.getElementById("modal");
  const mBody = modal.querySelector(".modal-body");
  const mTitle = modal.querySelector(".modal-bar h3");
  let cur = 0;

  function imagesOf(it, i) {
    if (it.images && it.images.length) return it.images;
    // 임시 이미지
    if (catId === "detail") return [phTall(it.title, i)];
    const [w, h] = ratioWH(cat.ratio, 1200);
    return [ph(w, h, it.title, i)];
  }
  function render() {
    const it = items[cur];
    const imgs = imagesOf(it, cur);
    const scroll = catId === "detail" || imgs.length > 1;
    mBody.className = "modal-body" + (scroll ? "" : " fit");
    mBody.innerHTML = imgs.map(s => `<img src="${s}" alt="${it.title}">`).join("");
    mBody.scrollTop = 0;
    mTitle.innerHTML = `${it.title}<span class="count">${cur + 1} / ${items.length}</span>`;
  }
  function open(i) { cur = i; render(); modal.classList.add("open"); document.body.style.overflow = "hidden"; }
  function close() { modal.classList.remove("open"); document.body.style.overflow = ""; }
  function move(d) { cur = (cur + d + items.length) % items.length; render(); }

  grid.addEventListener("click", e => {
    const b = e.target.closest(".work");
    if (b) open(+b.dataset.i);
  });
  modal.addEventListener("click", e => { if (e.target === modal) close(); });
  modal.querySelector("[data-act=close]").onclick = close;
  modal.querySelector("[data-act=prev]").onclick = () => move(-1);
  modal.querySelector("[data-act=next]").onclick = () => move(1);
  document.addEventListener("keydown", e => {
    if (!modal.classList.contains("open")) return;
    if (e.key === "Escape") close();
    if (e.key === "ArrowLeft") move(-1);
    if (e.key === "ArrowRight") move(1);
  });
})();
