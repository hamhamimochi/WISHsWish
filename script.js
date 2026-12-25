const HERO_CONFIG = {
  title: "NCT WISH 'I SPY' MV",
  description: "NCT WISH's 4th mini album 'I SPY' is out!",
  youtubeUrl: "https://youtu.be/xIlFjHHUfI0"
};


const MEMBERS = [
  { key: "OT6", label: "團體" },
  { key: "SION", label: "SION" },
  { key: "RIKU", label: "RIKU" },
  { key: "YUSHI", label: "YUSHI" },
  { key: "JAEHEE", label: "JAEHEE" },
  { key: "RYO", label: "RYO" },
  { key: "SAKUYA", label: "SAKUYA" }
];
const MEMBER_ALIASES = {
  SION: ["sion", "是溫"],
  RIKU: ["riku", "陸"],
  YUSHI: ["yushi", "勇志"],
  JAEHEE: ["jaehee", "栽禧"],
  RYO: ["ryo", "遼"],
  SAKUYA: ["sakuya", "咲哉"]
};

let allVideos = [];
let currentMember = "ALL";
let currentSeries = "ALL";
let currentType = "ALL";


const DEFAULT_TYPE = "自製內容";
const TYPE_ORDER = ["自製內容", "幕後花絮", "外部節目"];
let currentSearch = "";
let categoryOrder = "desc";

const FAV_KEY = "wish-favorites";
const HEART_SVG = `<svg class="heart" viewBox="-1 -1 9 8" aria-hidden="true"><path d="M1 0h2v1h1v-1h2v1h1v2h-1v1h-1v1h-1v1h-1v-1h-1v-1h-1v-1h-1v-2h1z"/></svg>`;
let onlyFav = false;
let favorites = loadFavorites();

function loadFavorites() {
  try {
    const saved = JSON.parse(localStorage.getItem(FAV_KEY));
    return new Set(Array.isArray(saved) ? saved : []);
  } catch {
    return new Set();
  }
}

function toggleFavorite(videoId) {
  favorites = loadFavorites();
  if (favorites.has(videoId)) favorites.delete(videoId);
  else favorites.add(videoId);
  try {
    localStorage.setItem(FAV_KEY, JSON.stringify([...favorites]));
  } catch {}
  return favorites.has(videoId);
}

function matchesFav(video) {
  return !onlyFav || favorites.has(video.videoId);
}



function escapeHTML(str) {
  return String(str).replace(/[&<>"']/g, c => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  }[c]));
}

function normalizeText(str) {
  return String(str).normalize("NFKC").toLowerCase();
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



let throwbackList = [];
let throwbackIndex = 0;

function getTodayMMDD() {
  const test = new URLSearchParams(location.search).get("today");
  if (test && /^\d{2}-\d{2}$/.test(test)) return test;
  const d = new Date();
  return String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
}

function getThrowbackVideos() {
  const mmdd = getTodayMMDD();
  const thisYear = new Date().getFullYear();
  return allVideos
    .filter(v => /^\d{4}-\d{2}-\d{2}$/.test(v.date))
    .filter(v => v.date.slice(5) === mmdd && Number(v.date.slice(0, 4)) < thisYear)
    .sort((a, b) => b.date.localeCompare(a.date));
}

function setHeroBackground(videoId) {
  const bg = document.getElementById("hero-bg");
  const maxres = `https://img.youtube.com/vi/${videoId}/maxresdefault.jpg`;
  const hq = `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`;
  const probe = new Image();
  probe.onload = () => {
    bg.style.backgroundImage = `url('${probe.naturalWidth <= 120 ? hq : maxres}')`;
  };
  probe.onerror = () => { bg.style.backgroundImage = `url('${hq}')`; };
  probe.src = maxres;
}

const HERO_INTERVAL = 6000;   
let heroTimer = null;

function renderHeroDots() {
  const dots = document.getElementById("hero-dots");
  if (throwbackList.length < 2) { dots.hidden = true; dots.innerHTML = ""; return; }
  dots.hidden = false;
  dots.innerHTML = throwbackList.map((_, i) =>
    `<button type="button" class="hero-dot${i === throwbackIndex ? " active" : ""}" data-index="${i}" aria-label="第 ${i + 1} 部"></button>`
  ).join("");
}

function fillThrowback(v) {
  const yearsAgo = new Date().getFullYear() - Number(v.date.slice(0, 4));
  document.getElementById("hero-kicker").textContent = `那年今日・${yearsAgo} 年前`;
  document.getElementById("hero-title").textContent = v.title;
  document.getElementById("hero-desc").textContent = v.series;
  document.getElementById("hero-link").href = v.url;
  setHeroBackground(v.videoId);
}

function goToThrowback(i, animate = true) {
  const n = throwbackList.length;
  throwbackIndex = (i + n) % n;
  const hero = document.getElementById("hero-banner");
  if (!animate) {
    fillThrowback(throwbackList[throwbackIndex]);
    renderHeroDots();
    return;
  }
  hero.classList.add("is-switching");
  setTimeout(() => {
    fillThrowback(throwbackList[throwbackIndex]);
    renderHeroDots();
    hero.classList.remove("is-switching");
  }, 250);
}

function restartHeroTimer() {
  clearInterval(heroTimer);
  if (throwbackList.length > 1) {
    heroTimer = setInterval(() => goToThrowback(throwbackIndex + 1), HERO_INTERVAL);
  }
}

function initHeroBanner() {
  const hero = document.getElementById("hero-banner");
  throwbackList = getThrowbackVideos();

  if (throwbackList.length) {
    hero.classList.add("is-throwback");
    
    throwbackList.forEach(v => { new Image().src = `https://img.youtube.com/vi/${v.videoId}/hqdefault.jpg`; });
    goToThrowback(0, false);
    restartHeroTimer();
    } else {
    const latest = allVideos[0];
    hero.classList.toggle("is-throwback", !!latest);
    document.getElementById("hero-kicker").textContent = latest ? "最新影片" : "";
    document.getElementById("hero-title").textContent = latest ? latest.title : HERO_CONFIG.title;
    document.getElementById("hero-desc").textContent = latest ? latest.series : HERO_CONFIG.description;
    const heroUrl = latest ? latest.url : HERO_CONFIG.youtubeUrl;
    document.getElementById("hero-link").href = heroUrl;
    renderHeroDots();
    const heroId = extractYouTubeID(heroUrl);
    if (heroId) setHeroBackground(heroId);
  }
  hero.classList.add("is-ready");
}

function initHeroControls() {
  const hero = document.getElementById("hero-banner");

  
  document.getElementById("hero-dots").addEventListener("click", e => {
    const dot = e.target.closest(".hero-dot");
    if (!dot) return;
    goToThrowback(Number(dot.dataset.index));
    restartHeroTimer();
  });

  
  let startX = 0, startY = 0;
  hero.addEventListener("touchstart", e => {
    startX = e.touches[0].clientX;
    startY = e.touches[0].clientY;
  }, { passive: true });
  hero.addEventListener("touchend", e => {
    if (throwbackList.length < 2) return;
    const dx = e.changedTouches[0].clientX - startX;
    const dy = e.changedTouches[0].clientY - startY;
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) {
      goToThrowback(throwbackIndex + (dx < 0 ? 1 : -1));
      restartHeroTimer();
    }
  }, { passive: true });

  
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) clearInterval(heroTimer);
    else restartHeroTimer();
  });
}

function loadCSVData() {
    if (typeof Papa === "undefined") {
    initHeroBanner();
    document.getElementById("content-container").innerHTML =
      `<div class="empty-state">片單載入失敗，請重新整理看看 (´･ω･\`)</div>`;
    return;
  }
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
          const type = (row.Type || row.type || row["類型"] || "").trim() || DEFAULT_TYPE;
          const tags = (row.Tags || row.tags || row["標籤"] || "").trim();

          return {
            title,
            series,
            url,
            date,
            type,
            tags,
            members: membersRaw.split(",").map(m => m.trim().toUpperCase()),
            videoId: extractYouTubeID(url)
          };
        })
        .filter(item => item.videoId && item.title && /^https?:\/\//i.test(item.url));

      allVideos.sort((a, b) => b.date.localeCompare(a.date));
      initHeroBanner();
      refreshUI();
    },
        error: function () {
      initHeroBanner();
      document.getElementById("content-container").innerHTML =
        `<div class="empty-state">片單載入失敗，請重新整理看看 (´･ω･\`)</div>`;
    }
  });
}

function matchesMember(video) {
  return currentMember === "ALL" || video.members.includes(currentMember);
}

function matchesType(video) {
  return currentType === "ALL" || video.type === currentType;
}


function getTypes() {
  const types = [...new Set(allVideos.map(v => v.type))];
  const rank = t => (TYPE_ORDER.indexOf(t) + 1) || 99;
  return types.sort((a, b) => rank(a) - rank(b));
}


function getSeriesType() {
  const map = {};
  allVideos.forEach(v => { if (!map[v.series]) map[v.series] = v.type; });
  return map;
}

function toDateQuery(text) {
  const s = text.trim().replace(/\s+/g, "");
  const p = n => String(n).padStart(2, "0");
  const okM = m => m >= 1 && m <= 12;
  const okD = d => d >= 1 && d <= 31;
  let m;
  if ((m = s.match(/^(\d{2})(\d{2})(\d{2})$/)) && okM(+m[2]) && okD(+m[3]))
    return `20${m[1]}-${m[2]}-${m[3]}`;
  if ((m = s.match(/^(\d{4})(\d{2})(\d{2})$/)) && okM(+m[2]) && okD(+m[3]))
    return `${m[1]}-${m[2]}-${m[3]}`;
  if ((m = s.match(/^(\d{2})[\/.\-](\d{1,2})[\/.\-](\d{1,2})$/)) && okM(+m[2]) && okD(+m[3]))
    return `20${m[1]}-${p(m[2])}-${p(m[3])}`;
  if ((m = s.match(/^(\d{2})(\d{2})$/)) && okM(+m[1]) && okD(+m[2]))
    return `-${m[1]}-${m[2]}`;
  if ((m = s.match(/^(\d{2})(\d{2})$/)) && okM(+m[2]))
    return `20${m[1]}-${m[2]}`;
  if ((m = s.match(/^(\d{4})[\/.\-年](\d{1,2})[\/.\-月](\d{1,2})日?$/)) && okM(+m[2]) && okD(+m[3]))
    return `${m[1]}-${p(m[2])}-${p(m[3])}`;
  if ((m = s.match(/^(\d{4})[\/.\-年](\d{1,2})月?$/)) && okM(+m[2]))
    return `${m[1]}-${p(m[2])}`;
  if ((m = s.match(/^(\d{4})年$/)))
    return m[1];
  if ((m = s.match(/^(\d{1,2})[\/.\-月](\d{1,2})日?$/)) && okM(+m[1]) && okD(+m[2]))
    return `-${p(m[1])}-${p(m[2])}`;
  if ((m = s.match(/^(\d{2})[\/.\-](\d{1,2})$/)) && okM(+m[2]))
    return `20${m[1]}-${p(m[2])}`;
  if ((m = s.match(/^(\d{1,2})月$/)) && okM(+m[1]))
    return `-${p(m[1])}-`;
  return null;
}

function getFiltered() {
  const keyword = normalizeText(currentSearch);
  const dateKey = toDateQuery(currentSearch.normalize("NFKC"));
  return allVideos.filter(video => {
    const matchSeries = currentSeries === "ALL" || video.series === currentSeries;
    const matchSearch =
      !keyword ||
      normalizeText(video.title).includes(keyword) ||
      normalizeText(video.series).includes(keyword) ||
      normalizeText(video.tags).includes(keyword) ||
      video.members.some(m => (MEMBER_ALIASES[m] || []).includes(keyword)) ||
      video.date.includes(keyword) ||
      (dateKey !== null && video.date.includes(dateKey));
    return matchesMember(video) && matchesType(video) && matchesFav(video) && matchSeries && matchSearch;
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
    if (a === "外部節目") return 1;
    if (b === "外部節目") return -1;
    if (!seriesOldestDate[a]) return 1;
    if (!seriesOldestDate[b]) return -1;
    return categoryOrder === "asc"
      ? seriesOldestDate[a].localeCompare(seriesOldestDate[b])
      : seriesOldestDate[b].localeCompare(seriesOldestDate[a]);
  });
}



function renderPanel() {
  const keyword = normalizeText(currentSearch);

 
  const members = MEMBERS.filter(m =>
    !keyword || normalizeText(m.label).includes(keyword) || normalizeText(m.key).includes(keyword) ||
    (MEMBER_ALIASES[m.key] || []).includes(keyword)
  );
  document.getElementById("member-chips").innerHTML = members.map(m =>
    `<button type="button" class="panel-chip${currentMember === m.key ? " active" : ""}" data-member="${m.key}">${escapeHTML(m.label)}</button>`
  ).join("");
  document.getElementById("member-section").hidden = members.length === 0;

 
  
  const types = getTypes();
  const showTabs = types.length > 1;
  const tabs = document.getElementById("type-tabs");
  tabs.hidden = !showTabs;
  document.getElementById("series-heading").hidden = showTabs;
  tabs.innerHTML = ["ALL", ...types].map(t =>
    `<button type="button" class="type-tab${currentType === t ? " active" : ""}" data-type="${escapeHTML(t)}">${t === "ALL" ? "全部" : escapeHTML(t)}</button>`
  ).join("");

  
  const counts = {};
  allVideos.forEach(v => {
    if (matchesMember(v) && matchesType(v) && matchesFav(v)) counts[v.series] = (counts[v.series] || 0) + 1;
  });
  const seriesType = getSeriesType();
  const series = getSortedSeries().filter(s =>
    (currentType === "ALL" || seriesType[s] === currentType) &&
    (!keyword || normalizeText(s).includes(keyword))
  );
  const seriesBtn = s => {
    const n = counts[s] || 0;
    const cls = "panel-chip" + (s === currentSeries ? " active" : "") + (n === 0 ? " is-empty" : "");
    return `<button type="button" class="${cls}" data-series="${escapeHTML(s)}">
        ${escapeHTML(s)}<span class="chip-count">${n}</span>
      </button>`;
  };
  
  document.getElementById("series-chips").innerHTML = (showTabs && currentType === "ALL")
    ? types.map(t => {
        const group = series.filter(s => seriesType[s] === t);
        return group.length
          ? `<div class="series-group-label">${escapeHTML(t)}</div>` + group.map(seriesBtn).join("")
          : "";
      }).join("")
    : (series.length === 1 && series[0] === currentType ? "" : series.map(seriesBtn).join(""));
  document.getElementById("series-section").hidden = series.length === 0 && !showTabs;

  document.getElementById("category-sort").textContent =
    `⇅ ${categoryOrder === "asc" ? "由舊到新" : "由新到舊"}`;


  const hint = document.getElementById("panel-hint");
  const noChips = keyword && members.length === 0 && series.length === 0;
  const memberHint = currentMember !== "ALL" && currentType !== "ALL" && currentType !== "自製內容" && currentType !== "外部節目";
  if (noChips) {
    hint.textContent = `沒有符合的成員或節目，點下方按鈕查看「${currentSearch}」的搜尋結果`;
  } else if (memberHint) {
    hint.textContent = "想找個別成員先去自製內容找找吧～";
  }
  hint.hidden = !(noChips || memberHint);

  document.getElementById("panel-apply").textContent = `查看 ${getFiltered().length} 部影片`;
}
function renderActiveFilters() {
  const box = document.getElementById("active-filters");
  const tags = [];
  if (onlyFav) tags.push({ type: "fav", label: "我的收藏" });
  if (currentMember !== "ALL") tags.push({ type: "member", label: getMemberLabel(currentMember) });
  if (currentType !== "ALL") tags.push({ type: "type", label: currentType });
  if (currentSeries !== "ALL") tags.push({ type: "series", label: currentSeries });
  if (currentSearch) tags.push({ type: "search", label: `「${currentSearch}」` });

  box.innerHTML = tags.map(t =>
    `<button type="button" class="active-tag" data-type="${t.type}" title="移除這個篩選">
      ${escapeHTML(t.label)}<span class="active-tag-x" aria-hidden="true">✕</span>
    </button>`
  ).join("") + (tags.length > 1
    ? `<button type="button" class="active-clear" data-type="all">清除全部</button>`
    : "");

  
  const badge = document.getElementById("filter-badge");
  const n = (currentMember !== "ALL") + (currentType !== "ALL") + (currentSeries !== "ALL");
  badge.textContent = n;
  badge.hidden = n === 0;
}



function createFavButton(video) {
  const btn = document.createElement("button");
  btn.type = "button";
  btn.className = "fav-toggle";
  btn.innerHTML = HEART_SVG;
  const sync = on => {
    btn.classList.toggle("active", on);
    btn.setAttribute("aria-pressed", on);
    btn.title = on ? "取消收藏" : "加入收藏";
    btn.setAttribute("aria-label", btn.title);
  };
  sync(favorites.has(video.videoId));
  btn.addEventListener("click", e => {
    e.preventDefault();
    e.stopPropagation();
    sync(toggleFavorite(video.videoId));
  });
  return btn;
}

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
  card.appendChild(createFavButton(video));
  return card;
}

function renderContent() {
  const container = document.getElementById("content-container");
  container.innerHTML = "";

  
    const filtered = getFiltered();

  if (filtered.length === 0 && onlyFav && favorites.size === 0) {
    container.innerHTML = `<div class="empty-state">還沒有收藏的影片，<br class="mobile-br">點影片右上角的愛心就會出現在這裡！</div>`;
    return;
  }

  if (filtered.length === 0) {
    container.innerHTML = `<div class="empty-state"><span style="font-size:1.6em">(´･ω･\`)</span><br>找不到符合條件的影片，<br class="mobile-br">試試看其他關鍵字或用日期搜尋吧！</div>`;
    return;
  }

 
  if (currentSearch !== "" || currentMember !== "ALL" || currentType !== "ALL" || currentSeries !== "ALL" || onlyFav) {
    if (categoryOrder === "asc") filtered.sort((a, b) => a.date.localeCompare(b.date)); 
    const header = document.createElement("div");
    header.className = "series-header";
    const headerTitle = currentSeries !== "ALL" ? currentSeries
      : currentType !== "ALL" ? currentType : onlyFav ? "我的收藏" : "篩選結果";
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
  document.getElementById("panel-reset").disabled =
    !currentSearch && currentMember === "ALL" && currentType === "ALL" && currentSeries === "ALL" && !onlyFav;

  const favBtn = document.getElementById("fav-btn");
  favBtn.classList.toggle("active", onlyFav);
  favBtn.setAttribute("aria-pressed", onlyFav);
}



document.addEventListener("DOMContentLoaded", () => {
  const favBtn = document.createElement("button");
  favBtn.type = "button";
  favBtn.id = "fav-btn";
  favBtn.className = "btn-outline";
  favBtn.title = "我的收藏";
  favBtn.setAttribute("aria-label", "我的收藏");
  favBtn.innerHTML = HEART_SVG;
  document.getElementById("random-btn").before(favBtn);

  renderPanel();
  loadCSVData();

  initHeroControls();

  const navbar = document.getElementById("navbar");
  const searchWrap = document.getElementById("search-wrap");
  const searchBox = document.getElementById("search-box");
  const searchInput = document.getElementById("search-input");
  const clearBtn = document.getElementById("clear-search");
  const panel = document.getElementById("filter-panel");
  const activeFilters = document.getElementById("active-filters");


  const syncNavHeight = () => navbar.style.setProperty("--nav-h", navbar.offsetHeight + "px");
  syncNavHeight();
  window.addEventListener("resize", syncNavHeight);

  const openPanel = () => {
    syncNavHeight();
    searchWrap.classList.add("open");
  };
  const closePanel = () => searchWrap.classList.remove("open");

  function setSearch(value) {
    searchInput.value = value;
    currentSearch = value.trim();
  }

  function resetFilters() {
    setSearch("");
    currentMember = "ALL";
    currentType = "ALL";
    currentSeries = "ALL";
    onlyFav = false;
    refreshUI();
  }

  function scrollToResults() {
    const target = activeFilters.getBoundingClientRect().top + window.scrollY - navbar.offsetHeight - 8;
    if (window.scrollY < target) window.scrollTo({ top: target, behavior: "smooth" });
  }

  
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


  panel.addEventListener("click", e => {
    const typeTab = e.target.closest(".type-tab");
    if (typeTab) {
      currentType = typeTab.dataset.type;
      
      if (currentType !== "ALL" && currentSeries !== "ALL" &&
          getSeriesType()[currentSeries] !== currentType) currentSeries = "ALL";
      refreshUI();
      return;
    }

    const memberChip = e.target.closest("[data-member]");
    const seriesChip = e.target.closest("[data-series]");

    if (memberChip || seriesChip) {
      
      setSearch("");
      if (memberChip) {
        const key = memberChip.dataset.member;
        currentMember = currentMember === key ? "ALL" : key;
      } else {
        const s = seriesChip.dataset.series;
        currentSeries = currentSeries === s ? "ALL" : s;
      }
      refreshUI();
      
      if (seriesChip && currentSeries !== "ALL") {
        closePanel();
        scrollToResults();
      }
      return;
    }

    if (e.target.closest("#category-sort")) {
      categoryOrder = categoryOrder === "asc" ? "desc" : "asc";
      refreshUI();
    } else if (e.target.closest("#panel-reset")) {
      resetFilters();
    } else if (e.target.closest("#panel-apply")) {
      closePanel();
      scrollToResults();
    }
  });

  
  document.addEventListener("click", e => {
    if (!e.composedPath().includes(searchWrap)) closePanel();
  });

  
  activeFilters.addEventListener("click", e => {
    const tag = e.target.closest("[data-type]");
    if (!tag) return;
    const type = tag.dataset.type;
    if (type === "member") currentMember = "ALL";
    if (type === "series") currentSeries = "ALL";
    if (type === "type") currentType = "ALL";
    if (type === "fav") onlyFav = false;
    if (type === "search") setSearch("");
    if (type === "all") return resetFilters();
    refreshUI();
  });

  
  favBtn.addEventListener("click", () => {
    onlyFav = !onlyFav;
    favorites = loadFavorites();
    closePanel();
    refreshUI();
    if (onlyFav) {
      const top = activeFilters.getBoundingClientRect().top + window.scrollY - navbar.offsetHeight - 8;
      window.scrollTo({ top, behavior: "smooth" });
    }
  });

  const randomModal = document.getElementById("random-modal");
  const randomThumb = document.getElementById("random-thumb");
  let lastRandomId = null;

  function pickAndShowRandomVideo() {
    if (allVideos.length === 0) return;
    closePanel();

    const pool = getFiltered();
    const sourceList = pool.length > 0 ? pool : allVideos;
    let candidates = sourceList.filter(v => v.videoId !== lastRandomId);
    if (candidates.length === 0) candidates = sourceList;

    const picked = candidates[Math.floor(Math.random() * candidates.length)];
    lastRandomId = picked.videoId;

    randomThumb.removeAttribute("src");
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
  document.addEventListener("keydown", e => {
    if (e.key === "Escape") randomModal.classList.remove("open");
  });

  
  document.getElementById("reset-home").addEventListener("click", e => {
    e.preventDefault();
    closePanel();
    resetFilters();
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  window.addEventListener("scroll", () => {
    navbar.classList.toggle("scrolled", window.scrollY > 40);
  });


});
