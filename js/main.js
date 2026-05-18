// ============================================================
// MUSHROOM KINGDOM ARCHIVE — MAIN.JS
// ============================================================

(function () {
  "use strict";

  // ── STATE ─────────────────────────────────────────────────
  let currentTheme = "modern"; // 'modern' | 'retro'
  let activeTab = "characters"; // 'characters' | 'enemies' | 'powerups' | 'timeline'
  let searchQuery = "";

  // ── DOM REFS ─────────────────────────────────────────────
  const body = document.body;
  const btnToggle = document.getElementById("btn-toggle-theme");
  const eraLabel = document.getElementById("era-label");
  const searchInput = document.getElementById("search-input");
  const btnSearch = document.getElementById("btn-search-api");
  const btnClear = document.getElementById("btn-search-clear");
  const apiResult = document.getElementById("api-result");
  const tabBtns = document.querySelectorAll(".tab-btn");
  const panels = document.querySelectorAll(".section-panel");
  const pixelRain = document.getElementById("pixel-rain");

  // ── PIXEL RAIN (Retro Canvas Effect) ─────────────────────
  const ctx = pixelRain.getContext("2d");
  let rainDrops = [];
  let rainInterval = null;

  function initRain() {
    pixelRain.width = window.innerWidth;
    pixelRain.height = window.innerHeight;
    rainDrops = [];
    const cols = Math.floor(pixelRain.width / 16);
    for (let i = 0; i < cols; i++) {
      rainDrops.push({
        x: i * 16,
        y: Math.random() * -200,
        speed: 1 + Math.random() * 2,
      });
    }
  }

  const RAIN_CHARS = [
    "★",
    "◆",
    "●",
    "▲",
    "♦",
    "♥",
    "☆",
    "◇",
    "1",
    "0",
    "♪",
    "◉",
  ];

  function drawRain() {
    ctx.clearRect(0, 0, pixelRain.width, pixelRain.height);
    ctx.font = '12px "Press Start 2P", monospace';
    rainDrops.forEach((drop) => {
      const char = RAIN_CHARS[Math.floor(Math.random() * RAIN_CHARS.length)];
      ctx.fillStyle = `rgba(255, 224, 102, ${0.04 + Math.random() * 0.06})`;
      ctx.fillText(char, drop.x, drop.y);
      drop.y += drop.speed;
      if (drop.y > pixelRain.height + 20) {
        drop.y = -20;
      }
    });
  }

  function startRain() {
    if (rainInterval) return;
    initRain();
    rainInterval = setInterval(drawRain, 80);
  }
  function stopRain() {
    if (rainInterval) {
      clearInterval(rainInterval);
      rainInterval = null;
    }
    ctx.clearRect(0, 0, pixelRain.width, pixelRain.height);
  }

  window.addEventListener("resize", () => {
    if (currentTheme === "retro") initRain();
  });

  // ── THEME TOGGLE ─────────────────────────────────────────
  function applyTheme(theme) {
    currentTheme = theme;

    if (theme === "retro") {
      body.classList.add("theme-retro");
      btnToggle.innerHTML =
        '<span class="btn-icon">🌅</span><span>MODERN ERA</span>';
      eraLabel.textContent = "8-BIT ERA";
      startRain();
    } else {
      body.classList.remove("theme-retro");
      btnToggle.innerHTML =
        '<span class="btn-icon">⏰</span><span>Time Travel</span>';
      eraLabel.textContent = "MODERN ERA";
      stopRain();
    }

    renderActivePanel();
    localStorage.setItem("mka-theme", theme);
  }

  btnToggle.addEventListener("click", () => {
    const next = currentTheme === "modern" ? "retro" : "modern";
    applyTheme(next);
  });

  // ── TABS ─────────────────────────────────────────────────
  tabBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      tabBtns.forEach((b) => b.classList.remove("active"));
      panels.forEach((p) => p.classList.remove("active"));
      btn.classList.add("active");
      activeTab = btn.dataset.tab;
      document.getElementById(`panel-${activeTab}`).classList.add("active");
      renderActivePanel();
    });
  });

  // ── SEARCH (LOCAL FILTER) ─────────────────────────────────
  searchInput.addEventListener("input", (e) => {
    searchQuery = e.target.value.toLowerCase().trim();
    if (activeTab !== "timeline") renderActivePanel();
  });

  // ── API SEARCH ────────────────────────────────────────────
  async function apiRequest() {
    const name = searchInput.value.trim();
    if (!name) return;

    apiResult.classList.remove("visible");
    apiResult.innerHTML = `<p class="api-error">Searching for "${name}"...</p>`;
    apiResult.classList.add("visible");

    try {
      const res = await fetch(
        `https://super-mario-bros-character-api.onrender.com/api/${name.toLowerCase()}`,
      );
      const data = await res.json();

      if (data && data.name) {
        apiResult.innerHTML = `
          <div class="api-result-inner">
            <div class="api-result-img-wrap">
              <img src="${data.image || ""}" alt="${data.name}" onerror="this.src=''; this.style.display='none';" />
            </div>
            <div class="api-result-info">
              <div class="api-result-name" id="name">${data.name}</div>
              <div class="api-result-detail">💪 Strength: <span id="strength">${data.strength || "N/A"}</span></div>
              <div class="api-result-detail">🌍 Origin: <span id="origin">${data.origin || "N/A"}</span></div>
            </div>
          </div>`;
      } else {
        apiResult.innerHTML = `<p class="api-error">❓ Character "${name}" not found in the API. Try: mario, luigi, bowser, toad...</p>`;
      }
    } catch (err) {
      apiResult.innerHTML = `<p class="api-error">⚠️ API unavailable. Try: mario, luigi, peach, bowser, toad, goomba</p>`;
      console.warn("API error:", err);
    }

    apiResult.classList.add("visible");
  }

  btnSearch.addEventListener("click", apiRequest);
  searchInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") apiRequest();
  });

  btnClear.addEventListener("click", () => {
    searchInput.value = "";
    searchQuery = "";
    apiResult.classList.remove("visible");
    renderActivePanel();
  });

  // ── BUILD STAT BARS ───────────────────────────────────────
  function buildStatBars(stats) {
    if (!stats) return "";
    return Object.entries(stats)
      .map(([key, val]) => {
        const pct = Math.round((val / 10) * 100);
        return `
        <div class="stat-row">
          <span class="stat-label">${key}</span>
          <div class="stat-bar-bg">
            <div class="stat-bar-fill" style="width:${pct}%"></div>
          </div>
          <span class="stat-val">${val}</span>
        </div>`;
      })
      .join("");
  }

  // ── BUILD CARD HTML ───────────────────────────────────────
  function buildCard(item, type) {
    const tag = item.tag || item.threat || item.rarity || item.era || "";
    const meta = item.capability || item.weakness || item.effect || "";

    return `
      <article class="card" id="${item.id}">
        <div class="card-accent"></div>
        <div class="card-img-wrap">
          <img
            class="card-img"
            src="${item.sprite || ""}"
            alt="${item.name}"
            loading="lazy"
            onerror="this.classList.add('error')"
          />
          <span class="card-emoji-fallback">${item.fallbackEmoji || "⭐"}</span>
        </div>
        <div class="card-body">
          <div class="card-top">
            <h3 class="card-name">${item.name}</h3>
            ${tag ? `<span class="card-tag">${tag}</span>` : ""}
          </div>
          <p class="card-game">📅 ${item.game}</p>
          ${meta ? `<p class="card-game">⚡ ${meta}</p>` : ""}
          <p class="card-desc">${item.description}</p>
          <div class="card-stats">
            ${buildStatBars(item.stats)}
          </div>
        </div>
      </article>`;
  }

  // ── FILTER HELPER ─────────────────────────────────────────
  function filterItems(items) {
    if (!searchQuery) return items;
    return items.filter((item) => {
      const haystack = [
        item.name,
        item.game,
        item.description,
        item.tag,
        item.rarity,
        item.era,
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(searchQuery);
    });
  }

  // ── RENDER PANEL ─────────────────────────────────────────
  function renderPanel(containerId, items, type) {
    const container = document.getElementById(containerId);
    if (!container) return;

    const filtered = filterItems(items);

    if (filtered.length === 0) {
      container.innerHTML = `
        <div class="no-results">
          <span class="no-results-icon">🔍</span>
          <p>No ${type} found for "${searchQuery}"</p>
          <p style="margin-top:0.5rem; font-size:0.8em; opacity:0.6;">Try a different keyword</p>
        </div>`;
      return;
    }

    container.innerHTML = filtered
      .map((item) => buildCard(item, type))
      .join("");
  }

  // ── RENDER TIMELINE ──────────────────────────────────────
  function renderTimeline() {
    const container = document.getElementById("timeline-grid");
    if (!container) return;
    container.innerHTML = marioData.games
      .map(
        (g, i) => `
      <div class="timeline-item" style="animation-delay:${i * 0.05}s">
        <div class="timeline-year">${g.year}</div>
        <div class="timeline-info">
          <div class="timeline-title-item">${g.title}</div>
          <div class="timeline-platform">${g.platform}</div>
        </div>
        <span class="timeline-era-badge era-${g.era.toLowerCase()}">${g.era}</span>
      </div>`,
      )
      .join("");
  }

  // ── RENDER ACTIVE PANEL ──────────────────────────────────
  function renderActivePanel() {
    const theme = currentTheme; // 'modern' or 'retro'

    switch (activeTab) {
      case "characters":
        renderPanel(
          "characters-grid",
          marioData.characters[theme],
          "characters",
        );
        updateCount("char-count", marioData.characters[theme]);
        break;
      case "enemies":
        renderPanel("enemies-grid", marioData.enemies[theme], "enemies");
        updateCount("enemy-count", marioData.enemies[theme]);
        break;
      case "powerups":
        renderPanel("powerups-grid", marioData.powerups[theme], "power-ups");
        updateCount("powerup-count", marioData.powerups[theme]);
        break;
      case "timeline":
        renderTimeline();
        break;
    }
  }

  function updateCount(id, items) {
    const el = document.getElementById(id);
    if (el) el.textContent = filterItems(items).length + " entries";
  }

  // ── INIT ─────────────────────────────────────────────────
  function init() {
    // Restore saved theme
    const saved = localStorage.getItem("mka-theme") || "modern";
    applyTheme(saved);

    // Activate first tab
    document
      .querySelector('.tab-btn[data-tab="characters"]')
      .classList.add("active");
    document.getElementById("panel-characters").classList.add("active");

    renderActivePanel();
  }

  // Wait for DOM
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
