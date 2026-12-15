/* =========================================================
   포트폴리오 데이터 파일  ★ 이미지 교체는 여기서만 하면 됩니다 ★
   ---------------------------------------------------------
   - thumb : 목록에 보이는 썸네일 이미지 경로 (비워두면 임시 이미지가 표시됨)
   - images: 클릭했을 때 팝업에 보이는 큰 이미지들 (여러 장이면 위에서 아래로 이어붙여 보여줌)
   - title : 팝업 상단 제목
   예)
   { title: "겨울 시즌 이벤트", thumb: "images/event/01_thumb.jpg", images: ["images/event/01.jpg"] }
   ========================================================= */

const SITE = {
  name: "YOUUN",
  role: "Web Designer",
  intro: "이벤트 · 카드뉴스 · 상세페이지 · UI/UX까지,\n보는 사람이 끝까지 읽게 되는 디자인을 만듭니다.",
  email: "hello@example.com",     // ← 본인 이메일로 변경
  blog: "",                       // ← 블로그/인스타 등 링크 (없으면 비워두세요)
  about: "웹디자이너 YOUUN입니다. 이벤트 시안, 카드뉴스, 블로그 스킨, 채용공고, 상세페이지, AI 이미지, UI/UX 등 다양한 웹 비주얼을 디자인합니다."
};

/* 카테고리 목록 (메뉴·메인 카드 순서) */
const CATEGORIES = [
  { id: "detail",   file: "detail.html",   title: "상세페이지",   en: "Product Detail", desc: "썸네일을 누르면 상세페이지 전체를 팝업으로 볼 수 있어요", ratio: "3/4" },
  { id: "event",    file: "event.html",    title: "이벤트 시안",  en: "Event",          desc: "프로모션·이벤트 배너와 시안",                          ratio: "4/3" },
  { id: "cardnews", file: "cardnews.html", title: "카드뉴스",     en: "Card News",      desc: "정보를 한눈에 전달하는 카드뉴스",                      ratio: "1/1" },
  { id: "blogskin", file: "blogskin.html", title: "블로그 스킨",  en: "Blog Skin",      desc: "블로그 스킨 디자인",                                    ratio: "4/3" },
  { id: "recruit",  file: "recruit.html",  title: "채용공고",     en: "Recruit",        desc: "채용공고 비주얼",                                       ratio: "3/4" },
  { id: "ai",       file: "ai.html",       title: "AI 이미지",    en: "AI Generated",   desc: "생성형 AI로 만든 이미지",                               ratio: "1/1" },
  { id: "uiux",     file: "uiux.html",     title: "UI/UX",        en: "UI / UX",        desc: "PC · 모바일 화면 설계와 인터랙션 프로토타입",           ratio: "16/10" }
];

/* 작업물 목록 (현재는 임시 이미지 - 실제 경로로 교체) */
const ITEMS = {
  detail: [
    { title: "상세페이지 01", thumb: "", images: [] },
    { title: "상세페이지 02", thumb: "", images: [] },
    { title: "상세페이지 03", thumb: "", images: [] },
    { title: "상세페이지 04", thumb: "", images: [] },
    { title: "상세페이지 05", thumb: "", images: [] },
    { title: "상세페이지 06", thumb: "", images: [] }
  ],
  event: [
    { title: "이벤트 시안 01", thumb: "", images: [] },
    { title: "이벤트 시안 02", thumb: "", images: [] },
    { title: "이벤트 시안 03", thumb: "", images: [] },
    { title: "이벤트 시안 04", thumb: "", images: [] },
    { title: "이벤트 시안 05", thumb: "", images: [] },
    { title: "이벤트 시안 06", thumb: "", images: [] }
  ],
  cardnews: [
    { title: "카드뉴스 01", thumb: "", images: [] },
    { title: "카드뉴스 02", thumb: "", images: [] },
    { title: "카드뉴스 03", thumb: "", images: [] },
    { title: "카드뉴스 04", thumb: "", images: [] },
    { title: "카드뉴스 05", thumb: "", images: [] },
    { title: "카드뉴스 06", thumb: "", images: [] }
  ],
  blogskin: [
    { title: "블로그 스킨 01", thumb: "", images: [] },
    { title: "블로그 스킨 02", thumb: "", images: [] },
    { title: "블로그 스킨 03", thumb: "", images: [] },
    { title: "블로그 스킨 04", thumb: "", images: [] }
  ],
  recruit: [
    { title: "채용공고 01", thumb: "", images: [] },
    { title: "채용공고 02", thumb: "", images: [] },
    { title: "채용공고 03", thumb: "", images: [] },
    { title: "채용공고 04", thumb: "", images: [] },
    { title: "채용공고 05", thumb: "", images: [] },
    { title: "채용공고 06", thumb: "", images: [] }
  ],
  ai: [
    { title: "AI 이미지 01", thumb: "", images: [] },
    { title: "AI 이미지 02", thumb: "", images: [] },
    { title: "AI 이미지 03", thumb: "", images: [] },
    { title: "AI 이미지 04", thumb: "", images: [] },
    { title: "AI 이미지 05", thumb: "", images: [] },
    { title: "AI 이미지 06", thumb: "", images: [] },
    { title: "AI 이미지 07", thumb: "", images: [] },
    { title: "AI 이미지 08", thumb: "", images: [] }
  ]
};

/* =========================================================
   UI/UX 프로토타입 데이터
   - img     : 화면 이미지 경로 (비워두면 임시 화면)
   - hotspots: 클릭되는 영역. x,y,w,h 는 이미지 대비 % 값
       type "goto"  → 다른 화면으로 이동  (to: 화면 id)
       type "toggle"→ 켜짐/꺼짐 표시 (하트, 탭 선택 등)
       type "toast" → 하단에 작은 안내 문구 표시 (text)
   ========================================================= */
const UIUX = {
  pc: {
    size: [1440, 900],
    start: "home",
    screens: {
      home: { label: "메인", img: "", hotspots: [
        { x: 8,  y: 6,  w: 10, h: 6,  label: "로고",       type: "goto",  to: "home" },
        { x: 62, y: 6,  w: 8,  h: 6,  label: "상품",       type: "goto",  to: "list" },
        { x: 72, y: 6,  w: 8,  h: 6,  label: "이벤트",     type: "toast", text: "이벤트 페이지로 이동합니다" },
        { x: 82, y: 6,  w: 10, h: 6,  label: "로그인",     type: "toast", text: "로그인 창이 열립니다" },
        { x: 8,  y: 62, w: 20, h: 9,  label: "지금 구매하기", type: "goto", to: "list" }
      ]},
      list: { label: "상품 목록", img: "", hotspots: [
        { x: 8,  y: 6,  w: 10, h: 6,  label: "← 메인",    type: "goto",  to: "home" },
        { x: 30, y: 40, w: 6,  h: 7,  label: "♡",         type: "toggle" },
        { x: 60, y: 40, w: 6,  h: 7,  label: "♡",         type: "toggle" },
        { x: 40, y: 82, w: 20, h: 8,  label: "장바구니 담기", type: "toast", text: "장바구니에 담았어요" }
      ]}
    }
  },
  mo: {
    size: [390, 844],
    start: "home",
    screens: {
      home: { label: "메인", img: "", hotspots: [
        { x: 78, y: 4,  w: 16, h: 6,  label: "☰",         type: "toast", text: "메뉴가 열립니다" },
        { x: 8,  y: 60, w: 84, h: 8,  label: "지금 구매하기", type: "goto", to: "list" }
      ]},
      list: { label: "상품 목록", img: "", hotspots: [
        { x: 4,  y: 4,  w: 16, h: 6,  label: "←",         type: "goto",  to: "home" },
        { x: 38, y: 34, w: 12, h: 6,  label: "♡",         type: "toggle" },
        { x: 8,  y: 90, w: 84, h: 7,  label: "장바구니 담기", type: "toast", text: "장바구니에 담았어요" }
      ]}
    }
  }
};
