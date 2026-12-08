const HERO_CONFIG = {
  title: "NCT WISH 'I SPY' MV",
  description: " NCT WISH's 4th mini album 'I SPY' is out! ",
  youtubeUrl: "https://youtu.be/xIlFjHHUfI0"
};

// 成員標籤（key 對應 CSV 的 Members 欄位）
const MEMBERS = [
  { key: "OT6", label: "團體" },
  { key: "SION", label: "SION" },
  { key: "RIKU", label: "RIKU" },
  { key: "YUSHI", label: "YUSHI" },
  { key: "JAEHEE", label: "JAEHEE" },
  { key: "RYO", label: "RYO" },
  { key: "SAKUYA", label: "SAKUYA" }
];
// 成員標籤前的小圓點顏色
const DOT_COLORS = ["#4F7DB3", "#769FCD", "#8FB3DB", "#B9D7EA", "#9CC5D3", "#BAD7DF", "#A9CBD3"];

let allVideos = [];
let currentMember = "ALL";
let currentSeries = "ALL";
let currentSearch = "";
let categoryOrder = "desc";

/* ---------- 工具 ---------- */

function escapeHTML(str) {
  return String(str).replace(/[&<>"']/g, c => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  }[c]));
}

function extractYouTubeID(url) {
  if (!url) return null;
  const regExp = /(?:youtube\.com\/(?:[^\/]+\/.+\/|(?:v|e(?:mbed)?|shorts)\/|.*[?&]v=)|youtu\.be\/)([^"&?\/\s]{11})/;
  const match = url.trim().match(regExp);
  return match ? match[1] : null;
}

function getThumbnailUrl(videoId) {
  return `https://img.youtube.com/vi/${videoId}/maxresdefault.jpg`;
}

// 沒有高畫質縮圖時改用 hqdefault
function attachThumbFallback(img, videoId) {
  const fallback = () => {
    if (img.src.includes("maxresdefault")) {
      img.src = `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`;
    }
  };
  img.onload = function () {
    if (this.naturalWidth <= 120) fallback();
  };
  img.onerror = fallback;
}

function getMemberLabel(key) {
  const m = MEMBERS.find(m => m.key === key);
  return m ? m.label : key;
}

/* ---------- 資料 ---------- */

function initHeroBanner() {
  const heroId = extractYouTubeID(HERO_CONFIG.youtubeUrl);
  document.getElementById("hero-title").textContent = HERO_CONFIG.title;
  document.getElementById("hero-desc").textContent = HERO_CONFIG.description;
  document.getElementById("hero-link").href = HERO_CONFIG.youtubeUrl;

  if (heroId) {
    document.getElementById("hero-bg").style.backgroundImage =
      `url('https://img.youtube.com/vi/${heroId}/maxresdefault.jpg')`;
  }
}

function loadCSVData() {
  Papa.parse("data.csv", {
    download: true,
    header: true,
    skipEmptyLines: true,
    complete: function (results) {
      allVideos = results.data
        .map(row => {
          const title = (row.Title || row.title || row["名稱"] || "").trim();
          const series = (row.Series || row.series || row["系列"] || "其他企劃").trim();
          const url = (row.URL || row.url || row["連結"] || "").trim();
          const date = (row.Date || row.date || row["日期"] || "").trim();
          const membersRaw = (row.Members || row.members || row["成員"] || "OT6").trim();

          return {
            title,
            series,
            url,
            date,
            members: membersRaw.split(",").map(m => m.trim().toUpperCase()),
            videoId: extractYouTubeID(url)
          };
        })
        .filter(item => item.videoId && item.title);

      allVideos.sort((a, b) => b.date.localeCompare(a.date));
      refreshUI();
    },
    error: function () {
      document.getElementById("content-container").innerHTML =
        `<div class="empty-state">找不到 data.csv 檔案，請確認已將匯出的檔案命名為 data.csv 並放在同一資料夾中。</div>`;
    }
  });
}

function matchesMember(video) {
  return currentMember === "ALL" || video.members.includes(currentMember);
}

function getFiltered() {
  const keyword = currentSearch.toLowerCase();
  return allVideos.filter(video => {
    const matchSeries = currentSeries === "ALL" || video.series === currentSeries;
    const matchSearch =
      !keyword ||
      video.title.toLowerCase().includes(keyword) ||
      video.series.toLowerCase().includes(keyword) ||
      video.date.includes(keyword);
    return matchesMember(video) && matchSeries && matchSearch;
  });
}

function getSortedSeries() {
  const seriesOldestDate = {};
  allVideos.forEach(video => {
    if (!video.date) return;
    if (!seriesOldestDate[video.series] || video.date < seriesOldestDate[video.series]) {
      seriesOldestDate[video.series] = video.date;
    }
  });

  return [...new Set(allVideos.map(v => v.series))].sort((a, b) => {
    if (a === "外部綜藝") return 1;
    if (b === "外部綜藝") return -1;
    if (!seriesOldestDate[a]) return 1;
    if (!seriesOldestDate[b]) return -1;
    return categoryOrder === "asc"
      ? seriesOldestDate[a].localeCompare(seriesOldestDate[b])
      : seriesOldestDate[b].localeCompare(seriesOldestDate[a]);
  });
}

/* ---------- 篩選面板 ---------- */

function renderPanel() {
  const keyword = currentSearch.toLowerCase();

  // 成員
  const members = MEMBERS.filter(m =>
    !keyword || m.label.toLowerCase().includes(keyword) || m.key.toLowerCase().includes(keyword)
  );
  document.getElementById("member-chips").innerHTML = members.map(m => {
    const color = DOT_COLORS[MEMBERS.indexOf(m) % DOT_COLORS.length];
    return `<button type="button" class="panel-chip${currentMember === m.key ? " active" : ""}" data-member="${m.key}">
        <span class="dot" style="background:${color}"></span>${escapeHTML(m.label)}
      </button>`;
  }).join("");
  document.getElementById("member-section").hidden = members.length === 0;

  // 類別（數字會依目前選的成員計算）
  const counts = {};
  allVideos.forEach(v => {
    if (matchesMember(v)) counts[v.series] = (counts[v.series] || 0) + 1;
  });
  const series = getSortedSeries().filter(s => !keyword || s.toLowerCase().includes(keyword));
  document.getElementById("series-chips").innerHTML = series.map(s => {
    const n = counts[s] || 0;
    const cls = "panel-chip" + (s === currentSeries ? " active" : "") + (n === 0 ? " is-empty" : "");
    return `<button type="button" class="${cls}" data-series="${escapeHTML(s)}">
        ${escapeHTML(s)}<span class="chip-count">${n}</span>
      </button>`;
  }).join("");
  document.getElementById("series-section").hidden = series.length === 0;

  document.getElementById("category-sort").textContent =
    `⇅ ${categoryOrder === "asc" ? "由舊到新" : "由新到舊"}`;

  // 打字後沒有對應的標籤
  const hint = document.getElementById("panel-hint");
  const noChips = keyword && members.length === 0 && series.length === 0;
  hint.hidden = !noChips;
  if (noChips) hint.textContent = `沒有符合的成員或類別，按 Enter 搜尋「${currentSearch}」的影片`;

  document.getElementById("panel-apply").textContent = `查看 ${getFiltered().length} 部影片`;
}

function renderActiveFilters() {
  const box = document.getElementById("active-filters");
  const tags = [];
  if (currentMember !== "ALL") tags.push({ type: "member", label: getMemberLabel(currentMember) });
  if (currentSeries !== "ALL") tags.push({ type: "series", label: currentSeries });
  if (currentSearch) tags.push({ type: "search", label: `「${currentSearch}」` });

  box.innerHTML = tags.map(t =>
    `<button type="button" class="active-tag" data-type="${t.type}" title="移除這個篩選">
      ${escapeHTML(t.label)}<span class="active-tag-x" aria-hidden="true">✕</span>
    </button>`
  ).join("") + (tags.length > 1
    ? `<button type="button" class="active-clear" data-type="all">清除全部</button>`
    : "");

  // 搜尋框上的已選數量
  const badge = document.getElementById("filter-badge");
  const n = (currentMember !== "ALL") + (currentSeries !== "ALL");
  badge.textContent = n;
  badge.hidden = n === 0;
}

/* ---------- 影片 ---------- */

function createVideoCard(video) {
  const card = document.createElement("a");
  card.className = "video-card";
  card.href = video.url;
  card.target = "_blank";
  card.rel = "noopener noreferrer";
  card.setAttribute("aria-label", video.title);

  const img = document.createElement("img");
  img.src = getThumbnailUrl(video.videoId);
  img.alt = video.title;
  img.loading = "lazy";
  attachThumbFallback(img, video.videoId);

  const overlay = document.createElement("div");
  overlay.className = "card-hover-overlay";
  overlay.innerHTML = `
    <div class="hover-title">${escapeHTML(video.title)}</div>
    <div class="hover-meta">
      <span>${escapeHTML(video.series)}</span>
      <span>${escapeHTML(video.date)}</span>
    </div>
  `;

  card.appendChild(img);
  card.appendChild(overlay);
  return card;
}

function renderContent() {
  const container = document.getElementById("content-container");
  container.innerHTML = "";

  const filtered = getFiltered();

  if (filtered.length === 0) {
    container.innerHTML = `<div class="empty-state"><span style="font-size:1.6em">(´･ω･\`)</span><br>找不到符合條件的影片，試試看其他關鍵字或切換成員吧！</div>`;
    return;
  }

  // 有篩選：格狀牆
  if (currentSearch !== "" || currentMember !== "ALL" || currentSeries !== "ALL") {
    const header = document.createElement("div");
    header.className = "series-header";
    const headerTitle = currentSeries !== "ALL" ? currentSeries : "篩選結果";
    header.innerHTML = `
      <h2 class="series-title">${escapeHTML(headerTitle)}</h2>
      <span class="series-count">共 ${filtered.length} 部影片</span>
    `;
    container.appendChild(header);

    const grid = document.createElement("div");
    grid.className = "grid-wall";
    filtered.forEach(video => grid.appendChild(createVideoCard(video)));
    container.appendChild(grid);
    return;
  }

  // 沒篩選：依系列橫向滑動
  const seriesGroups = {};
  filtered.forEach(video => {
    (seriesGroups[video.series] ||= []).push(video);
  });

  Object.keys(seriesGroups).forEach(seriesName => {
    const videos = seriesGroups[seriesName];
    const section = document.createElement("section");
    section.className = "series-section";
    section.innerHTML = `
      <div class="series-header">
        <h2 class="series-title">${escapeHTML(seriesName)}</h2>
        <span class="series-count">${videos.length} 集</span>
      </div>
    `;

    const slider = document.createElement("div");
    slider.className = "row-slider";
    videos.forEach(video => slider.appendChild(createVideoCard(video)));

    section.appendChild(slider);
    container.appendChild(section);
  });
}

function refreshUI() {
  renderContent();
  renderPanel();
  renderActiveFilters();
  document.getElementById("clear-search").classList.toggle("visible", currentSearch.length > 0);
}

/* ---------- 事件 ---------- */

document.addEventListener("DOMContentLoaded", () => {
  initHeroBanner();
  renderPanel();
  loadCSVData();

  const navbar = document.getElementById("navbar");
  const searchWrap = document.getElementById("search-wrap");
  const searchBox = document.getElementById("search-box");
  const searchInput = document.getElementById("search-input");
  const clearBtn = document.getElementById("clear-search");
  const panel = document.getElementById("filter-panel");
  const activeFilters = document.getElementById("active-filters");

  const openPanel = () => searchWrap.classList.add("open");
  const closePanel = () => searchWrap.classList.remove("open");

  function setSearch(value) {
    searchInput.value = value;
    currentSearch = value.trim();
  }

  function resetFilters() {
    setSearch("");
    currentMember = "ALL";
    currentSeries = "ALL";
    refreshUI();
  }

  function scrollToResults() {
    const target = activeFilters.getBoundingClientRect().top + window.scrollY - navbar.offsetHeight - 8;
    if (window.scrollY < target) window.scrollTo({ top: target, behavior: "smooth" });
  }

  // 搜尋框
  searchBox.addEventListener("click", () => searchInput.focus());
  searchInput.addEventListener("focus", openPanel);

  searchInput.addEventListener("input", e => {
    currentSearch = e.target.value.trim();
    refreshUI();
    openPanel();
  });

  searchInput.addEventListener("keydown", e => {
    if (e.key === "Enter") {
      closePanel();
      searchInput.blur();
      scrollToResults();
    } else if (e.key === "Escape") {
      closePanel();
      searchInput.blur();
    }
  });

  clearBtn.addEventListener("click", e => {
    e.stopPropagation();
    setSearch("");
    refreshUI();
    searchInput.focus();
  });

  // 面板內的按鈕
  panel.addEventListener("click", e => {
    const memberChip = e.target.closest("[data-member]");
    const seriesChip = e.target.closest("[data-series]");

    if (memberChip || seriesChip) {
      // 打字是為了找到這個標籤，選了之後就清掉文字
      setSearch("");
      if (memberChip) {
        const key = memberChip.dataset.member;
        currentMember = currentMember === key ? "ALL" : key;
      } else {
        const s = seriesChip.dataset.series;
        currentSeries = currentSeries === s ? "ALL" : s;
      }
      refreshUI();
      return;
    }

    if (e.target.closest("#category-sort")) {
      categoryOrder = categoryOrder === "asc" ? "desc" : "asc";
      renderPanel();
    } else if (e.target.closest("#panel-reset")) {
      resetFilters();
    } else if (e.target.closest("#panel-apply")) {
      closePanel();
      scrollToResults();
    }
  });

  // 點面板外面就收起（用 composedPath，標籤重新渲染後也判斷得到）
  document.addEventListener("click", e => {
    if (!e.composedPath().includes(searchWrap)) closePanel();
  });

  // 頁面上方的已選標籤
  activeFilters.addEventListener("click", e => {
    const tag = e.target.closest("[data-type]");
    if (!tag) return;
    const type = tag.dataset.type;
    if (type === "member") currentMember = "ALL";
    if (type === "series") currentSeries = "ALL";
    if (type === "search") setSearch("");
    if (type === "all") return resetFilters();
    refreshUI();
  });

  // 隨機看
  const randomModal = document.getElementById("random-modal");
  const randomThumb = document.getElementById("random-thumb");
  let lastRandomId = null;

  function pickAndShowRandomVideo() {
    if (allVideos.length === 0) return;
    closePanel();

    const pool = allVideos.filter(video =>
      matchesMember(video) && (currentSeries === "ALL" || video.series === currentSeries)
    );
    const sourceList = pool.length > 0 ? pool : allVideos;
    let candidates = sourceList.filter(v => v.videoId !== lastRandomId);
    if (candidates.length === 0) candidates = sourceList;

    const picked = candidates[Math.floor(Math.random() * candidates.length)];
    lastRandomId = picked.videoId;

    randomThumb.src = getThumbnailUrl(picked.videoId);
    attachThumbFallback(randomThumb, picked.videoId);
    randomThumb.alt = picked.title;
    document.getElementById("random-series").textContent = picked.series;
    document.getElementById("random-date").textContent = picked.date;
    document.getElementById("random-title").textContent = picked.title;
    document.getElementById("random-watch-btn").href = picked.url;

    randomModal.classList.add("open");
  }

  document.getElementById("random-btn").addEventListener("click", e => {
    e.stopPropagation();
    pickAndShowRandomVideo();
  });
  document.getElementById("random-reroll-btn").addEventListener("click", pickAndShowRandomVideo);
  document.getElementById("close-random").addEventListener("click", () => randomModal.classList.remove("open"));
  randomModal.addEventListener("click", e => {
    if (e.target === randomModal) randomModal.classList.remove("open");
  });

  // 回首頁
  document.getElementById("reset-home").addEventListener("click", e => {
    e.preventDefault();
    closePanel();
    resetFilters();
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  window.addEventListener("scroll", () => {
    navbar.classList.toggle("scrolled", window.scrollY > 40);
  });

  // 使用說明
  const helpModal = document.getElementById("help-modal");
  document.getElementById("help-btn").addEventListener("click", () => helpModal.classList.add("open"));
  document.getElementById("close-help").addEventListener("click", () => helpModal.classList.remove("open"));
  helpModal.addEventListener("click", e => {
    if (e.target === helpModal) helpModal.classList.remove("open");
  });
});
