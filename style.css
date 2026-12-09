:root {
  --bg-main: #FFFFFF;
  --bg-soft: #F7FBFC;
  --bg-card: #EAF3F9;
  --bg-nav: rgba(255, 255, 255, 0.92);

  --accent: #769FCD;          
  --accent-strong: #4F7DB3;   
  --accent-hover: #426DA0;
  --accent-light: #B9D7EA;
  --accent-pale: #E3EFF8;
  --mist: #BAD7DF;
  --mist-2: #BED7DC;

  --text-primary: #2B3A4F;
  --text-secondary: #6B7C93;
  --border: #D8E6F0;
  --shadow: rgba(79, 125, 179, 0.18);
}

* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

[hidden] {
  display: none !important;
}

::selection {
  background: var(--accent-light);
  color: var(--text-primary);
}

body {
  background-color: var(--bg-main);
  color: var(--text-primary);
  font-family: 'Huninn', -apple-system, BlinkMacSystemFont, sans-serif;
  line-height: 1.5;
  overflow-x: hidden;
}

button,
input {
  font-family: inherit;
}



.navbar {
  --ctrl-h: 40px;               
  position: fixed;
  top: 0;
  width: 100%;
  z-index: 100;
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 16px 4%;
  background: linear-gradient(to bottom, rgba(255, 255, 255, 0.9) 0%, rgba(255, 255, 255, 0) 100%);
  transition: background-color 0.3s ease;
}

.navbar.scrolled {
  background-color: var(--bg-nav);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  border-bottom: 1px solid var(--border);
}

.nav-left {
  flex-shrink: 0;
  display: flex;
}

.logo {
  display: flex;
  align-items: center;
  height: var(--ctrl-h);
}

.logo img {
  height: 100%;
  width: auto;
  display: block;
  border-radius: 10px;
  image-rendering: pixelated;
}

.nav-right {
  flex: 1;
  min-width: 0;
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 12px;
}


.search-wrap {
  position: relative;
  flex: 1;
  min-width: 0;
  max-width: 520px;
}

.search-box {
  position: relative;
  display: flex;
  align-items: center;
  background-color: rgba(255, 255, 255, 0.9);
  border: 1px solid var(--accent);
  border-radius: 999px;
  height: var(--ctrl-h);
  padding: 0 14px;
  cursor: text;
  transition: border-color 0.25s ease, box-shadow 0.25s ease;
}

.search-wrap.open .search-box,
.search-box:focus-within {
  border-color: var(--accent);
  
}

.search-icon {
  color: var(--accent);
  margin-right: 8px;
  flex-shrink: 0;
}

#search-input {
  background: transparent;
  border: none;
  color: var(--text-primary);
  font-size: 0.9rem;
  flex: 1;
  min-width: 0;
  width: 100%;
  outline: none;
}

#search-input::placeholder {
  color: #9AAABD;
}

.filter-badge {
  flex-shrink: 0;
  min-width: 18px;
  height: 18px;
  padding: 0 5px;
  margin-left: 4px;
  border-radius: 999px;
  background: var(--accent-strong);
  color: #fff;
  font-size: 0.7rem;
  font-weight: 700;
  line-height: 18px;
  text-align: center;
}

.clear-btn {
  display: none;
  background: none;
  border: none;
  color: #9AAABD;
  cursor: pointer;
  font-size: 0.85rem;
  padding-left: 6px;
}

.clear-btn:hover {
  color: var(--accent-strong);
}

.clear-btn.visible {
  display: block;
}



.filter-panel {
  display: none;
  position: absolute;
  top: calc(100% + 10px);
  right: 0;
  width: 100%;
  min-width: 440px;
  max-height: min(72vh, 580px);
  overflow-y: auto;
  background: #fff;
  border: 1px solid var(--border);
  border-radius: 16px;
  box-shadow: 0 18px 40px var(--shadow);
  padding: 18px 18px 0;
}

.search-wrap.open .filter-panel {
  display: block;
  animation: panelIn 0.18s ease;
}

@keyframes panelIn {
  from { opacity: 0; transform: translateY(-6px); }
  to   { opacity: 1; transform: translateY(0); }
}

.panel-section + .panel-section {
  margin-top: 18px;
  padding-top: 16px;
  border-top: 1px solid var(--border);
}

.panel-heading {
  font-size: 0.95rem;
  font-weight: 700;
  color: var(--text-primary);
  margin-bottom: 10px;
}

.panel-heading-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 10px;
}

.panel-heading-row .panel-heading {
  margin-bottom: 0;
}

.category-sort {
  background: none;
  border: none;
  color: var(--text-secondary);
  font-size: 0.78rem;
  cursor: pointer;
  padding: 2px 4px;
}

.category-sort:hover {
  color: var(--accent-strong);
}

.chip-group {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.panel-chip {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  background: #fff;
  color: var(--text-primary);
  border: 1px solid var(--border);
  padding: 6px 14px;
  border-radius: 999px;
  font-size: 0.85rem;
  cursor: pointer;
  transition: all 0.15s ease;
}

.panel-chip:hover {
  border-color: var(--accent);
  background: var(--bg-soft);
}

.chip-count {
  font-size: 0.72rem;
  color: var(--text-secondary);
}

.panel-chip.is-empty {
  opacity: 0.45;
}

.panel-chip.active {
  background: var(--accent-strong);
  border-color: var(--accent-strong);
  color: #fff;
  font-weight: 700;
  opacity: 1;
}

.panel-chip.active .chip-count {
  color: rgba(255, 255, 255, 0.8);
}

.panel-hint {
  font-size: 0.85rem;
  color: var(--text-secondary);
  padding: 8px 0 4px;
}

.panel-footer {
  position: sticky;
  bottom: 0;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  margin-top: 16px;
  padding: 12px 0 16px;
  background: #fff;
  border-top: 1px solid var(--border);
}

.panel-reset {
  background: none;
  border: none;
  color: var(--text-secondary);
  font-size: 0.85rem;
  text-decoration: underline;
  cursor: pointer;
}

.panel-reset:hover {
  color: var(--accent-strong);
}

.panel-apply {
  border: none;
  cursor: pointer;
  padding: 9px 20px;
}



.btn-primary {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  background-color: var(--accent-strong);
  color: #fff;
  font-weight: 700;
  font-size: 0.95rem;
  padding: 11px 24px;
  border-radius: 6px;
  text-decoration: none;
  transition: transform 0.2s ease, background-color 0.2s ease;
}

.btn-primary:hover {
  background-color: var(--accent-hover);
  transform: translateY(-2px);
}

.btn-outline {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background-color: rgba(255, 255, 255, 0.9);
  color: var(--accent-strong);
  border: 1px solid var(--accent);
  padding: 0 14px;
  border-radius: 999px;
  font-size: 0.85rem;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s ease;
  white-space: nowrap;
}

.navbar .btn-outline {
  height: var(--ctrl-h);
  flex-shrink: 0;
}

.btn-outline:hover {
  background-color: var(--accent-strong);
  border-color: var(--accent-strong);
  color: #fff;
}



.hero {
  position: relative;
  height: 62vh;
  min-height: 420px;
  max-height: 620px;
  display: flex;
  align-items: flex-end;
  padding: 0 4% 48px;
}

.hero-bg {
  position: absolute;
  inset: 0;
  background-size: cover;
  background-position: center 25%;
  z-index: 0;
}

.hero-gradient {
  position: absolute;
  inset: 0;
  background:
    linear-gradient(to top, var(--bg-main) 3%, rgba(255, 255, 255, 0.7) 40%, rgba(255, 255, 255, 0.05) 100%),
    linear-gradient(to right, rgba(247, 251, 252, 0.9) 0%, rgba(247, 251, 252, 0.25) 55%, transparent 100%);
  z-index: 1;
}

.hero-content {
  position: relative;
  z-index: 2;
  max-width: 600px;
}

.hero-title {
  font-size: 2.2rem;
  font-weight: 700;
  margin-bottom: 10px;
  line-height: 1.25;
  color: var(--text-primary);
}

.hero-desc {
  color: var(--text-secondary);
  font-size: 0.95rem;
  margin-bottom: 22px;
}



.active-filters {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  padding: 0 4%;
  margin-bottom: 18px;
}

.active-filters:empty {
  display: none;
}

.active-tag {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  background: var(--accent-pale);
  color: var(--accent-strong);
  border: 1px solid var(--accent-light);
  border-radius: 999px;
  padding: 5px 12px 5px 14px;
  font-size: 0.85rem;
  font-weight: 700;
  cursor: pointer;
  transition: all 0.15s ease;
}

.active-tag:hover {
  background: var(--accent-light);
}

.active-tag-x {
  font-size: 0.75rem;
  opacity: 0.7;
}

.active-clear {
  background: none;
  border: none;
  color: var(--text-secondary);
  font-size: 0.82rem;
  text-decoration: underline;
  cursor: pointer;
}



.main-content {
  padding: 0 4% 60px;
}

.series-section {
  margin-bottom: 38px;
}

.series-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 14px;
}

.series-title {
  font-size: 1.2rem;
  font-weight: 700;
  color: var(--text-primary);
  display: flex;
  align-items: center;
  gap: 10px;
}

.series-title::before {
  content: "";
  display: inline-block;
  width: 4px;
  height: 18px;
  background-color: var(--accent);
  border-radius: 2px;
}

.series-count {
  font-size: 0.8rem;
  color: var(--accent-strong);
  font-weight: 500;
}

.row-slider {
  display: flex;
  gap: 14px;
  overflow-x: auto;
  padding: 6px 2px 14px;
  scroll-behavior: smooth;
}

.row-slider::-webkit-scrollbar {
  height: 10px;
}

.row-slider::-webkit-scrollbar-track {
  background: var(--bg-soft);
  border-radius: 3px;
}

.row-slider::-webkit-scrollbar-thumb {
  background: var(--accent-light);
  border-radius: 3px;
}

.row-slider::-webkit-scrollbar-thumb:hover {
  background: var(--accent);
}

.grid-wall {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
  gap: 18px;
}

.video-card {
  position: relative;
  flex: 0 0 270px;
  aspect-ratio: 16 / 9;
  border-radius: 8px;
  overflow: hidden;
  background-color: var(--bg-card);
  border: 1px solid transparent;
  display: block;
  text-decoration: none;
  transition: transform 0.28s cubic-bezier(0.25, 0.8, 0.25, 1), border-color 0.28s ease, box-shadow 0.28s ease;
}

.grid-wall .video-card {
  flex: unset;
  width: 100%;
}

.video-card img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.card-hover-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(to top, rgba(31, 52, 82, 0.92) 0%, rgba(31, 52, 82, 0.45) 55%, rgba(31, 52, 82, 0.05) 100%);
  opacity: 0;
  padding: 14px;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  transition: opacity 0.25s ease;
}

.video-card:hover {
  transform: scale(1.04);
  border-color: var(--accent);
  box-shadow: 0 10px 24px var(--shadow);
  z-index: 5;
}

.video-card:hover .card-hover-overlay {
  opacity: 1;
}

.hover-title {
  color: #fff;
  font-size: 0.9rem;
  font-weight: 700;
  line-height: 1.35;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.hover-meta {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-top: 6px;
  font-size: 0.75rem;
  color: var(--accent-light);
}

.empty-state,
.loading-state {
  text-align: center;
  padding: 60px 20px;
  color: var(--text-secondary);
}

.footer {
  text-align: center;
  padding: 28px 4%;
  background: var(--bg-soft);
  border-top: 1px solid var(--border);
  color: #8A9BB0;
  font-size: 0.8rem;
}

.footer-link {
  background: none;
  border: none;
  color: var(--accent-strong);
  font-size: inherit;
  font-family: inherit;
  text-decoration: underline;
  cursor: pointer;
  padding: 0;
  transition: color 0.2s ease;
}

.footer-link:hover {
  color: var(--accent-hover);
}



.modal-backdrop {
  display: none;
  position: fixed;
  inset: 0;
  background-color: rgba(43, 58, 79, 0.4);
  backdrop-filter: blur(5px);
  -webkit-backdrop-filter: blur(5px);
  z-index: 200;
  align-items: center;
  justify-content: center;
  padding: 20px;
}

.modal-backdrop.open {
  display: flex;
}

@keyframes popIn {
  from { opacity: 0; transform: scale(0.95); }
  to   { opacity: 1; transform: scale(1); }
}

.random-card {
  position: relative;
  background-color: #fff;
  border: 1px solid var(--border);
  border-radius: 16px;
  max-width: 420px;
  width: 100%;
  overflow: hidden;
  box-shadow: 0 18px 44px var(--shadow);
  animation: popIn 0.2s ease;
}

.random-close {
  position: absolute;
  top: 10px;
  right: 10px;
  width: 30px;
  height: 30px;
  border-radius: 50%;
  background-color: rgba(255, 255, 255, 0.9);
  border: 1px solid var(--border);
  color: var(--text-primary);
  font-size: 0.9rem;
  cursor: pointer;
  z-index: 2;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s ease;
}

.random-close:hover {
  border-color: var(--accent);
  color: var(--accent-strong);
}

.random-thumb-wrap {
  width: 100%;
  aspect-ratio: 16 / 9;
  background-color: var(--bg-card);
  overflow: hidden;
}

.random-thumb-wrap img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.random-info {
  padding: 18px 20px 20px;
}

.random-meta {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  margin-bottom: 8px;
}

.random-badge {
  background-color: var(--accent-pale);
  color: var(--accent-strong);
  font-size: 0.78rem;
  font-weight: 700;
  padding: 3px 10px;
  border-radius: 999px;
}

.random-date {
  font-size: 0.8rem;
  color: var(--text-secondary);
}

.random-title {
  font-size: 1.05rem;
  line-height: 1.45;
  color: var(--text-primary);
  margin-bottom: 16px;
}

.random-actions {
  display: flex;
  gap: 10px;
}

.random-actions .btn-primary,
.random-actions .btn-outline {
  flex: 1;
  justify-content: center;
  text-align: center;
  height: 46px;
  padding: 0 16px;
  border-radius: 10px;
}

.modal-card {
  background-color: #fff;
  border: 1px solid var(--border);
  border-radius: 16px;
  max-width: 440px;
  width: 100%;
  padding: 22px 24px;
  box-shadow: 0 18px 44px var(--shadow);
  animation: popIn 0.2s ease;
}

.modal-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 14px;
  padding-bottom: 10px;
  border-bottom: 1px solid var(--border);
}

.modal-header h3 {
  font-size: 1.05rem;
  color: var(--accent-strong);
}

.modal-close {
  background: none;
  border: none;
  color: var(--text-secondary);
  font-size: 1rem;
  cursor: pointer;
  padding: 2px 6px;
  transition: color 0.2s ease;
}

.modal-close:hover {
  color: var(--text-primary);
}

.modal-body ul {
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 10px;
  font-size: 0.88rem;
  color: var(--text-secondary);
  line-height: 1.55;
}

.modal-body strong {
  color: var(--text-primary);
}

.modal-body code {
  background-color: var(--accent-pale);
  color: var(--accent-strong);
  padding: 1px 5px;
  border-radius: 4px;
  font-size: 0.82rem;
}



::-webkit-scrollbar {
  width: 10px;
  height: 10px;
}

::-webkit-scrollbar-track {
  background: var(--bg-soft);
}

::-webkit-scrollbar-thumb {
  background: var(--accent-light);
  border-radius: 999px;
  border: 2px solid var(--bg-soft);
}

::-webkit-scrollbar-thumb:hover {
  background: var(--accent);
}



@media (max-width: 768px) {
  .navbar {
    --ctrl-h: 36px;
    padding: 10px 4%;
    gap: 8px;
  }
  .logo img {
    border-radius: 8px;
  }
  .nav-right {
    gap: 8px;
  }
  .search-wrap {
    max-width: none;
  }
  .search-box {
    padding: 0 10px;
  }
  .search-icon {
    width: 14px;
    height: 14px;
    margin-right: 6px;
  }
  #search-input {
    font-size: 16px;  
  }
  .filter-badge {
    min-width: 16px;
    height: 16px;
    line-height: 16px;
    font-size: 0.65rem;
  }
  .btn-outline {
    padding: 0 10px;
    font-size: 0.78rem;
  }

  
  .filter-panel {
    position: fixed;
    top: calc(var(--nav-h, 56px) + 4px);
    left: 3%;
    right: 3%;
    width: auto;
    min-width: 0;
    max-height: calc(100vh - var(--nav-h, 56px) - 16px);
    max-height: calc(100dvh - var(--nav-h, 56px) - 16px);
    padding: 16px 14px 0;
  }
  .panel-chip {
    padding: 6px 12px;
    font-size: 0.82rem;
  }
  .panel-apply {
    flex: 1;
    justify-content: center;
  }

  .hero {
    height: 44vh;
    min-height: 290px;
    padding: 0 4% 24px;
  }
  .hero-title {
    font-size: 1.35rem;
    margin-bottom: 6px;
  }
  .hero-desc {
    font-size: 0.82rem;
    margin-bottom: 14px;
  }
  .btn-primary {
    padding: 8px 16px;
    font-size: 0.82rem;
  }

  .active-tag {
    font-size: 0.8rem;
    padding: 4px 10px 4px 12px;
  }

  .series-section {
    margin-bottom: 24px;
  }
  .series-title {
    font-size: 1.02rem;
  }
  .row-slider {
    gap: 10px;
  }
  .video-card {
    flex: 0 0 165px;
    border-radius: 6px;
  }
  .grid-wall {
    grid-template-columns: repeat(2, 1fr);
    gap: 10px;
  }
}

@media (max-width: 380px) {
  .navbar { --ctrl-h: 34px; }
  .btn-outline { padding: 0 8px; }
}

#series-chips { flex-direction: column; flex-wrap: nowrap; gap: 2px; }
#series-chips .panel-chip {
  width: 100%; border: none; border-radius: 8px; background: transparent;
  padding: 10px 12px; font-size: 0.92rem; text-align: left; line-height: 1.4;
  justify-content: space-between;
}
#series-chips .panel-chip:hover { background: var(--bg-soft); }
#series-chips .panel-chip.active {
  background: var(--accent-pale); color: var(--accent-strong);
  
}
#series-chips .chip-count { flex-shrink: 0; font-size: 0.8rem; }
#series-chips .panel-chip.active .chip-count { color: var(--accent-strong); }

.footer a {
  color: var(--accent-strong);
}
.footer p + p {
  margin-top: 4px;
}

.panel-reset:disabled {
  opacity: 0.4;
  cursor: default;
  text-decoration: none;
}
.panel-reset:disabled:hover {
  color: var(--text-secondary);
}
/* ---------- 類型分頁（全部／綜藝／幕後花絮…） ---------- */
.type-tabs {
  display: flex;
  gap: 4px;
  overflow-x: auto;
  scrollbar-width: none;
  min-width: 0;
}
.type-tabs::-webkit-scrollbar { display: none; }
.type-tab {
  flex-shrink: 0;
  border: none;
  background: none;
  color: var(--text-secondary);
  font-size: 0.95rem;
  padding: 4px 10px;
  border-radius: 999px;
  cursor: pointer;
  transition: all 0.15s ease;
}
.type-tab:hover { color: var(--text-primary); }
.type-tab.active {
  background: var(--accent-strong);
  color: #fff;
  font-weight: 700;
}
.series-group-label {
  font-size: 0.75rem;
  color: var(--text-secondary);
  padding: 10px 12px 2px;
}
.series-group-label:first-child { padding-top: 0; }
