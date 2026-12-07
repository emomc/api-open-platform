"use strict";

(() => {
  const icons = {
    code: '<path d="m8 6-6 6 6 6m8-12 6 6-6 6m-2-15-4 18"/>',
    github: '<path d="M9 19c-4.3 1.3-4.3-2.3-6-2.8m12 4.8v-3.3a3 3 0 0 0-.9-2.3c3-.3 6.1-1.5 6.1-6.5A5 5 0 0 0 19 5.4 4.7 4.7 0 0 0 18.9 2s-1.2-.4-3.9 1.4a14 14 0 0 0-6 0C6.3 1.6 5.1 2 5.1 2A4.7 4.7 0 0 0 5 5.4a5 5 0 0 0-1.2 3.5c0 5 3.1 6.2 6.1 6.5A3 3 0 0 0 9 17.7V21"/>',
    external: '<path d="M13 5h6v6m0-6-8 8m6 0v6H5V7h6"/>',
    search: '<circle cx="10.8" cy="10.8" r="6.3"/><path d="m16 16 4 4"/>',
    close: '<path d="m6 6 12 12M18 6 6 18"/>',
    check: '<path d="m5 12 4 4L19 6"/>',
    database: '<ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14c0 4 16 4 16 0V5M4 12c0 4 16 4 16 0"/>',
    layers: '<path d="m12 3 9 5-9 5-9-5 9-5zm-9 9 9 5 9-5M3 16l9 5 9-5"/>',
    bolt: '<path d="m13 2-9 12h7l-1 8 10-12h-8z"/>',
    book: '<path d="M4 19V5a2 2 0 0 1 2-2h13v18H6a2 2 0 0 1 0-4h13M8 7h7m-7 4h7"/>',
    "arrow-right": '<path d="M4 12h15m-6-6 6 6-6 6"/>',
    sort: '<path d="M10 6h10m-10 6h7m-7 6h4M5 4v16m-3-3 3 3 3-3"/>',
    "chevron-down": '<path d="m6 9 6 6 6-6"/>',
    "chevron-left": '<path d="m15 6-6 6 6 6"/>',
    "chevron-right": '<path d="m9 6 6 6-6 6"/>',
    key: '<circle cx="8" cy="15.5" r="4.5"/><path d="m11.4 12.1 7.2-7.2m-2 2 2.7 2.7m-.7-4.7 2.2 2.2"/>',
    globe: '<circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><path d="M3 12h18"/>',
    terminal: '<rect x="3" y="4" width="18" height="16" rx="3"/><path d="m7 9 3 3-3 3m6 0h4"/>',
    sliders: '<path d="M4 6h6m4 0h6M4 12h10m4 0h2M4 18h3m4 0h9"/><circle cx="12" cy="6" r="2"/><circle cx="16" cy="12" r="2"/><circle cx="9" cy="18" r="2"/>',
    grid: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
    star: '<path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2-5.6-3-5.6 3 1.1-6.2L3 9.6l6.2-.9L12 3z"/>',
    copy: '<rect x="8" y="8" width="12" height="13" rx="2"/><path d="M16 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h3"/>',
    play: '<path d="m8 5 12 7-12 7z"/>',
    paw: '<ellipse cx="5" cy="9.3" rx="2" ry="2.6" transform="rotate(-18 5 9.3)"/><ellipse cx="10" cy="5.6" rx="1.9" ry="2.6"/><ellipse cx="15" cy="5.8" rx="1.9" ry="2.6"/><ellipse cx="19" cy="9.5" rx="1.9" ry="2.5" transform="rotate(18 19 9.5)"/><path d="M7.5 15.1c1.2-.7 2-3.5 4.6-3.5s3.4 2.8 4.6 3.5c3.5 3 1.4 6.8-1.9 5.5-2-.8-3.3-.8-5.3 0-3.2 1.3-5.5-2.4-2-5.5Z"/>',
    sparkles: '<path d="m12 2 1.9 5.9 5.9 1.9-5.9 1.9L12 18l-1.9-6.3-5.9-1.9 5.9-1.9L12 2zm7 13 1 2.8 2.8 1L20 20l-1 2.8L18 20l-2.8-1.2 2.8-1L19 15zM5 2v5M2.5 4.5h5"/>',
    shield: '<path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z"/><path d="m8 12 3 3 5-6"/>',
    palette: '<path d="M12 3a9 9 0 1 0 0 18h1.5a1.7 1.7 0 0 0 1.4-2.6 1.7 1.7 0 0 1 1.5-2.6H18A3 3 0 0 0 21 13c0-5.5-3.8-10-9-10Z"/><path d="M7.5 12h.01m2-4h.01m4.6-.5h.01m3.4 3h.01" stroke-width="3"/>',
    blocks: '<path d="m12 2 8 4.6v9.5l-8 4.7-8-4.7V6.6L12 2zM4 6.6l8 4.7 8-4.7m-8 4.7v9.5M8 4.3l8 4.7"/>',
    briefcase: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V4h8v3M3 12c6 3 12 3 18 0m-9 1v3"/>',
    calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 3v4m10-4v4M3 10h18m-13 5h2m4 0h2m-8 3h2"/>',
    cloud: '<path d="M7 19h12a4 4 0 0 0 .6-7.9 7 7 0 0 0-13.5 1.4A3.3 3.3 0 0 0 7 19Z"/>',
    git: '<circle cx="6" cy="5" r="2"/><circle cx="6" cy="19" r="2"/><circle cx="18" cy="6" r="2"/><path d="M6 7v10m12-9a7 7 0 0 1-7 7H6"/>',
    coins: '<ellipse cx="10" cy="6" rx="7" ry="3"/><path d="M3 6v8c0 3 8 4 12 1m2-9v4M3 10c0 3 10 4 13 1"/><circle cx="17.5" cy="16.5" r="4.5"/>',
    currency: '<path d="M3 7h17m-4-4 4 4-4 4m5 6H4m4-4-4 4 4 4"/>',
    dictionary: '<path d="M4 19V5a2 2 0 0 1 2-2h14v18H6a2 2 0 1 1 0-4h14m-13-4 3-7 3 7m-5-2h4m4-3h2m-2 4h2"/>',
    file: '<path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9l-6-6zm0 0v6h6M8 13h8m-8 4h6"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
    smile: '<circle cx="12" cy="12" r="9"/><path d="M8 14a4 4 0 0 0 8 0M9 9h.01m6 0h.01" stroke-width="2"/>',
    leaf: '<path d="M4 20c5-5 8-8 13-12m-8 9C4 17 3 11 7 7c3-3 7-3 13-4 0 6-.5 10-4 13-2 2-5 3-7 1Z"/>',
    ticket: '<path d="M3 6h18v4a2 2 0 0 0 0 4v4H3v-4a2 2 0 0 0 0-4V6Zm11 0v2m0 3v2m0 3v2"/>',
    chart: '<path d="M4 4v16h17M8 16l4-5 3 2 5-6m-3 0h3v3"/>',
    coffee: '<path d="M4 7h12v7a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4V7Zm12 2h2a2.5 2.5 0 1 1 0 5h-2M3 21h17M8 3v1m4-1v1"/>',
    game: '<path d="M7 7h10c3 0 4 3 4.5 7s-1.7 5-4 3l-2-2h-7l-2 2c-2.3 2-4.5 1-4-3S4 7 7 7Zm0 2.5v4m-2-2h4m6-1h.01m3 2h.01" stroke-width="1.8"/>',
    pin: '<path d="M20 10c0 5.5-8 11-8 11S4 15.5 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.6"/>',
    landmark: '<path d="m3 8 9-5 9 5H3Zm2 3v6m5-6v6m4-6v6m5-6v6M3 20h18"/>',
    heart: '<path d="M20.8 6a4.5 4.5 0 0 0-6.4-.2L12 8l-2.4-2.2a4.5 4.5 0 0 0-6.4.2c-1.7 1.8-1.6 4.8.1 6.5l8.7 8.3 8.7-8.3c1.7-1.7 1.8-4.7.1-6.5Z"/>',
    users: '<circle cx="9" cy="7" r="3.5"/><path d="M2 21v-2a5 5 0 0 1 5-5h4a5 5 0 0 1 5 5v2m.5-17a3.5 3.5 0 0 1 0 7m1 3a4.5 4.5 0 0 1 4.5 4.5V21"/>',
    cpu: '<rect x="5" y="5" width="14" height="14" rx="3"/><rect x="9" y="9" width="6" height="6" rx="1"/><path d="M9 2v3m6-3v3M9 19v3m6-3v3M2 9h3m-3 6h3m14-6h3m-3 6h3"/>',
    music: '<path d="M9 18V6l12-3v12M9 9l12-3"/><ellipse cx="6" cy="18.4" rx="3" ry="2.4"/><ellipse cx="18" cy="15.4" rx="3" ry="2.4"/>',
    news: '<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 7h8m-8 4h8m-8 4h5m-5 3h8"/>',
    stamp: '<path d="M4 18h16v3H4v-3Zm2 0v-2c0-1.5 2-2 4-2l-.7-5a3 3 0 1 1 5.4 0l-.7 5c2 0 4 .5 4 2v2"/>',
    user: '<circle cx="12" cy="7" r="4"/><path d="M4 21v-2a5 5 0 0 1 5-5h6a5 5 0 0 1 5 5v2"/>',
    phone: '<path d="m7 3 3 5-2 2a14 14 0 0 0 6 6l2-2 5 3-1 4C11 23 1 13 3 4l4-1Z"/>',
    camera: '<path d="M3 7h4l2-3h6l2 3h4v13H3V7Z"/><circle cx="12" cy="13" r="3.5"/>',
    flask: '<path d="M9 3h6m-5 0v7L4 19a1 1 0 0 0 1 2h14a1 1 0 0 0 1-2l-6-9V3M7 15h10"/>',
    lock: '<rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 1 1 8 0v3m-4 4v3"/>',
    cart: '<path d="M2 3h3l2 12h11l3-8H6"/><circle cx="9" cy="20" r="1"/><circle cx="17" cy="20" r="1"/>',
    messages: '<path d="M3 4h16v11H8l-5 4V4Zm6 14h7l5 3V8m-14 1h8m-8 3h5"/>',
    activity: '<path d="M3 12h4l3-7 4 14 3-7h4"/>',
    beaker: '<path d="M6 3h12M8 3v6L5 18a2 2 0 0 0 2 3h10a2 2 0 0 0 2-3l-3-9V3M7 14h10m-7 3h.01m4 2h.01"/>',
    text: '<path d="M3 5h18M3 9h13M3 13h18M3 17h11m2 1 2 2 4-5"/>',
    radar: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><path d="m12 12 7-7m-7 7h.01"/>',
    train: '<rect x="5" y="3" width="14" height="15" rx="3"/><path d="M5 11h14m-7-8v8m-4 7-2 3m10-3 2 3m-9-7h.01m6 0h.01"/>',
    link: '<path d="m10 13 4-4m-6 5-2 2a3.5 3.5 0 1 0 5 5l3-3a3.5 3.5 0 0 0 0-5m2-3 2-2a3.5 3.5 0 1 0-5-5l-3 3a3.5 3.5 0 0 0 0 5"/>',
    car: '<path d="M4 10 6 5h12l2 5m-17 1a1 1 0 0 1 1-1h16a1 1 0 0 1 1 1v7H3v-7Zm3 7v3m12-3v3M6 14h2m8 0h2"/>',
    video: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m10 9 5 3-5 3z"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M19 5l-1.5 1.5m-11 11L5 19"/>',
    plug: '<path d="M9 3v5m6-5v5M6 8h12v3a6 6 0 1 1-12 0V8Zm6 9v4"/>',
  };
  const icon = (name) => `<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${icons[name] || icons.grid}</svg>`;
  const $ = (id) => document.getElementById(id);
  const esc = (value = "") => String(value).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;","'":"&#39;"})[c]);
  const fmt = new Intl.NumberFormat("zh-CN");
  const text = (id, value) => { $(id).textContent = value; };
  const notify = (type, detail = {}) => document.dispatchEvent(new CustomEvent("api:" + type, { detail }));
  const platformName = "开放 API 平台";
  const schoolName = "内蒙古建筑职业技术大学";
  const teamName = "共建团队";
  document.querySelectorAll("[data-team-name]").forEach(node => { node.textContent = teamName; });
  document.querySelectorAll("[data-icon]").forEach(node => { node.innerHTML = icon(node.dataset.icon); });

  const data = window.API_CATALOG;
  if (!data) {
    $("api-grid").innerHTML = '<p class="empty-state">目录文件未加载。请确认 assets 文件夹与 index.html 一起部署。</p>';
    $("api-grid").setAttribute("aria-busy", "false");
    return;
  }
  const { meta } = data;
  const categoryByName = new Map(data.categories.map(cat => [cat.name, cat]));
  const normalize = value => value.normalize("NFKD").replace(/\p{M}/gu, "").toLowerCase();
  const rows = data.entries.map((row, index) => {
    const category = categoryByName.get(row.group);
    return { ...row, index, category, search: normalize([row.name, row.zh, row.en, row.group, category.label, category.keywords, row.url, row.transport || ""].join(" ")) };
  });
  const byId = new Map(rows.map(row => [row.id, row]));
  const featured = new Map([
    "open-meteo-36f6f649", "jsonplaceholder-a25bd675", "pok-api-06393c4c",
    "github-e0994ace", "dogs-084a8f0d", "frankfurter-86e258ec",
    "rest-countries-a52eabee", "open-library-ff4c58f6", "nager-date-d5c1c615",
  ].map((id, index) => [id, index]));
  const priorityGroups = ["Development", "Weather", "Geocoding", "Machine Learning", "Finance", "Games & Comics", "Open Data", "Animals", "Test Data", "MCP Servers", "APILayer APIs"];
  const pageSize = 15;
  const collator = new Intl.Collator("en", { sensitivity: "base", numeric: true });
  const storeKey = "api-tujian-bookmarks-v1";
  const saved = new Set();
  try {
    const stored = JSON.parse(localStorage.getItem(storeKey) || "[]");
    if (Array.isArray(stored)) stored.filter(id => byId.has(id)).forEach(id => saved.add(id));
  } catch { /* Favorites still work for the current page. */ }
  const state = { view: "catalog", query: "", group: "", auth: "", https: "", cors: false, examples: false, sort: "featured", page: 1, expanded: false };
  const query = $("query");
  const dialog = $("api-dialog");
  let lastHash = "#catalog";
  let lastTrigger = null;
  let activeId = "";
  let pendingIntroRoute = false;
  let activeLanguage = "curl";
  let activeCode = "";
  let requestController;
  let previewObjectUrl;
  let toastTimer;
  let renderTimer;

  const pinned = meta.repo + "/blob/" + meta.commit + "/README.md";
  text("stat-entries", fmt.format(meta.total));
  text("stat-categories", fmt.format(meta.categoryCount));
  text("stat-keyless", fmt.format(meta.authFree));
  text("stat-examples", fmt.format(meta.examples));
  text("snapshot-date", meta.snapshot);
  $("snapshot-date").dateTime = meta.snapshot;
  $("snapshot-link").href = pinned;
  $("footer-source").href = pinned;
  text("footer-version", meta.commit.slice(0, 8));

  const authLabel = (auth) => ({No:"无需鉴权",apiKey:"API Key",OAuth:"OAuth",Unknown:"鉴权未标注"})[auth] || auth;
  const flag = (value, label) => value === "Yes" ? label : value === "No" ? "无 " + label : label + " 未标注";
  const extLink = (url, label, className = "") =>
    `<a class="${esc(className)}" href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(label)} ${icon("external")}</a>`;
  const categoryBadge = (cat, className) => `<span class="${className} tint-${esc(cat.tint)}">${icon(cat.icon)}</span>`;
  const tag = (label, tone = "") => `<span class="tag ${tone ? "tag-" + tone : ""}">${esc(label)}</span>`;
  const isVerified = row => Boolean(row.example?.verified);
  const bookButton = (row, large = false) => {
    const selected = saved.has(row.id);
    const label = selected ? "取消收藏" : "收藏";
    return `<button type="button" class="${large ? "button button-outline" : "icon-button star-button"}" data-save="${esc(row.id)}" aria-label="${label} ${esc(row.name)}" aria-pressed="${selected}" title="${label}">${icon("star")}${large ? " " + label : ""}</button>`;
  };
  const tags = (row, detail = false) => {
    const base = tag(authLabel(row.auth), row.auth === "No" ? "positive" : "");
    if (row.kind === "mcp") return base + tag(row.transport || "传输方式未标注");
    if (detail) return base + tag(flag(row.https, "HTTPS"), row.https === "Yes" ? "positive" : "") +
      tag(flag(row.cors, "CORS"), row.cors === "Yes" ? "positive" : "");
    return base + (row.https === "Yes" ? tag("HTTPS") : "") + (isVerified(row) ? tag("实调示例", "example") : "");
  };
  const card = row => `<article class="api-card">
    <div class="card-top"><div class="card-identity">${categoryBadge(row.category, "card-icon")}<div><h4><a href="#api/${esc(row.id)}" title="查看 ${esc(row.name)} 接入指南">${esc(row.name)}</a></h4><span class="card-category-label">${esc(row.category.label)}</span></div></div>${bookButton(row)}</div>
    <p class="card-description">${esc(row.zh)}</p>
    <div class="card-foot"><span class="card-tags">${tags(row)}</span><span class="card-arrow">${icon("arrow-right")}</span></div>
  </article>`;

  function updateFavorites() {
    $("nav-favorite-count").hidden = saved.size === 0;
    text("nav-favorite-count", saved.size);
  }

  function renderCategories() {
    const counts = new Map();
    if (state.view === "favorites") {
      for (const id of saved) {
        const row = byId.get(id);
        counts.set(row.group, (counts.get(row.group) || 0) + 1);
      }
    }
    const all = { name: "", label: "全部 API", icon: "grid", tint: "mint", count: state.view === "favorites" ? saved.size : meta.total };
    const priority = priorityGroups.map(name => categoryByName.get(name)).filter(Boolean);
    const base = state.expanded ? data.categories : priority;
    const visible = [all, ...base];
    const selected = categoryByName.get(state.group);
    if (selected && !visible.includes(selected)) visible.push(selected);
    $("category-list").innerHTML = visible.map(cat => {
      const count = state.view === "favorites" && cat.name ? counts.get(cat.name) || 0 : cat.count;
      return `<button type="button" class="category-button" data-category="${esc(cat.name)}" aria-pressed="${cat.name === state.group}">${categoryBadge(cat, "category-icon")}<span>${esc(cat.label)}</span><span class="category-total">${fmt.format(count)}</span></button>`;
    }).join("");
    text("category-count", meta.categoryCount);
    $("category-more").setAttribute("aria-expanded", state.expanded);
    $("category-more").innerHTML = (state.expanded ? "收起分类" : "展开全部 " + meta.categoryCount + " 类") + icon("chevron-down");
    if (state.expanded && selected) {
      const list = $("category-list");
      const node = list.querySelector('[aria-pressed="true"]');
      if (node && node.offsetTop > list.offsetTop + list.clientHeight - 40) list.scrollTop = node.offsetTop - list.offsetTop - 40;
    }
    notify("categories");
  }

  function matchingRows() {
    const queryText = normalize(state.query.trim());
    const tokens = queryText.split(/\s+/u).filter(Boolean);
    const filtered = rows.filter(row =>
      (state.view !== "favorites" || saved.has(row.id)) &&
      (!state.group || row.group === state.group) &&
      (!state.auth || (state.auth === "other" ? !["No","apiKey","OAuth","Unknown"].includes(row.auth) : row.auth === state.auth)) &&
      (!state.https || row.https === state.https) &&
      (!state.cors || row.cors === "Yes") &&
      (!state.examples || isVerified(row)) &&
      tokens.every(token => row.search.includes(token))
    );
    if (state.sort === "name") return filtered.sort((a, b) => collator.compare(a.name, b.name) || a.index - b.index);
    if (state.sort === "upstream") return filtered;
    const score = (row) => {
      const name = normalize(row.name);
      const rank = featured.get(row.id);
      return (queryText && name === queryText ? -4000 : queryText && name.startsWith(queryText) ? -2000 :
        queryText && name.includes(queryText) ? -1200 : 0) + (rank ?? (isVerified(row) ? 50 : 100));
    };
    return filtered.sort((a, b) => score(a) - score(b) || a.index - b.index);
  }

  function paginate(total, pages) {
    if (pages < 2) { $("pagination").innerHTML = ""; return; }
    const numbers = [...new Set([1, pages, state.page - 1, state.page, state.page + 1].filter(p => p >= 1 && p <= pages))].sort((a,b) => a-b);
    const pageButton = (page, body, label, disabled = false) =>
      `<button type="button" class="page-button" data-page="${page}" aria-label="${label}" ${disabled ? "disabled" : ""} ${body === page && state.page === page ? 'aria-current="page"' : ""}>${body}</button>`;
    let html = pageButton(state.page - 1, icon("chevron-left"), "上一页", state.page === 1);
    numbers.forEach((page, i) => {
      if (i && page - numbers[i - 1] > 1) html += '<span class="page-gap" aria-hidden="true">…</span>';
      html += pageButton(page, page, "第 " + page + " 页");
    });
    html += pageButton(state.page + 1, icon("chevron-right"), "下一页", state.page === pages);
    const start = (state.page - 1) * pageSize + 1;
    $("pagination").innerHTML = html + `<span class="page-summary">${fmt.format(start)}–${fmt.format(Math.min(total, state.page * pageSize))} / ${fmt.format(total)}</span>`;
  }

  function renderDirectory() {
    const matches = matchingRows();
    const pages = Math.max(1, Math.ceil(matches.length / pageSize));
    state.page = Math.min(pages, Math.max(1, state.page));
    const start = (state.page - 1) * pageSize;
    const isEmptyFavorite = state.view === "favorites" && !saved.size;
    const label = state.group ? categoryByName.get(state.group).label : state.view === "favorites" ? "已收藏的 API" : "全部 API";
    text("list-title", label);
    text("result-count", fmt.format(matches.length) + " 个结果");
    $("query-indicator").hidden = !state.query.trim();
    text("query-indicator", "正在搜索：“" + state.query.trim() + "”");
    $("search-clear").hidden = !query.value;
    $("api-grid").innerHTML = matches.length ? matches.slice(start, start + pageSize).map(card).join("") :
      `<div class="empty-state">${icon(isEmptyFavorite ? "star" : "search")}<strong>${isEmptyFavorite ? "还没有收藏" : "没有找到符合条件的 API"}</strong><p>${isEmptyFavorite ? "点击任意条目右上角的星标，稍后回来查看。" : "试试缩短关键词，或者清除当前筛选。"}</p>${isEmptyFavorite ? '<a class="button button-outline" href="#catalog">浏览 API 目录</a>' : '<button class="button button-outline" type="button" data-reset>清除搜索和筛选</button>'}</div>`;
    $("api-grid").setAttribute("aria-busy", "false");
    $("auth").value = state.auth;
    $("https-filter").value = state.https;
    $("sort").value = state.sort;
    $("auth").parentElement.classList.toggle("is-filtered", Boolean(state.auth));
    $("https-filter").parentElement.classList.toggle("is-filtered", Boolean(state.https));
    document.querySelectorAll("[data-filter]").forEach(button => {
      const active = {noauth: state.auth === "No", cors: state.cors, example: state.examples};
      button.setAttribute("aria-pressed", active[button.dataset.filter]);
    });
    $("reset-filters").hidden = !(state.auth || state.https || state.cors || state.examples || state.query || state.group);
    paginate(matches.length, pages);
    notify("directory");
  }

  function resetFilters() {
    Object.assign(state, { query: "", group: "", auth: "", https: "", cors: false, examples: false, page: 1 });
    query.value = "";
  }

  function resultsTop() {
    $("browse").scrollIntoView({ block: "start" });
  }

  function search(value, scroll = false) {
    clearTimeout(renderTimer);
    state.query = value;
    state.page = 1;
    query.value = value;
    renderDirectory();
    if (scroll) resultsTop();
  }

  function toast(message) {
    const node = $("toast");
    (dialog.open ? dialog : document.body).append(node);
    text("toast", message);
    node.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { node.hidden = true; }, 2200);
    notify("toast");
  }

  function toggleSave(id, control) {
    const row = byId.get(id);
    if (!row) return;
    const selected = !saved.has(id);
    selected ? saved.add(id) : saved.delete(id);
    let stored = true;
    try { localStorage.setItem(storeKey, JSON.stringify([...saved])); } catch { stored = false; }
    updateFavorites();
    if (state.view === "favorites") {
      renderCategories();
      renderDirectory();
    } else {
      document.querySelectorAll("[data-save]").forEach(button => {
        if (button.dataset.save !== id) return;
        button.setAttribute("aria-pressed", selected);
        button.setAttribute("aria-label", (selected ? "取消收藏 " : "收藏 ") + row.name);
        button.title = selected ? "取消收藏" : "收藏";
        if (button.closest("#api-dialog")) button.innerHTML = icon("star") + (selected ? " 取消收藏" : " 收藏");
      });
    }
    if (control?.isConnected && control.closest("#api-dialog")) {
      control.setAttribute("aria-pressed", selected);
      control.setAttribute("aria-label", (selected ? "取消收藏 " : "收藏 ") + row.name);
      control.title = selected ? "取消收藏" : "收藏";
      control.innerHTML = icon("star") + (selected ? " 取消收藏" : " 收藏");
    }
    toast(selected ? (stored ? "已收藏" : "已收藏（仅此会话）") : "已取消收藏");
  }

  const authSteps = {
    No: "上游标注为无需鉴权。先使用官方的匿名示例；遇到 401 或 403 时，核对端点是否改为要求注册或凭证。",
    apiKey: "在服务商后台开通对应产品并生成 API Key。按官方要求将密钥放在指定的请求头或参数中，正式密钥存入服务端环境变量。",
    OAuth: "在服务商后台注册应用。依文档选择授权流程、设置回调地址并申请最小权限；如果端点允许公开读取，可先测试匿名请求。",
    "X-Mashape-Key": "到服务商所用的 API 市场订阅此接口，核对当前需要的主机名和鉴权头。历史文档中的 X-Mashape-Key 可能已变更。",
    "User-Agent": "使用文档要求的 User-Agent 标识你的应用；需要联系方式时使用项目邮箱或网站，并遵守限流规则。",
    Unknown: "上游没有标注鉴权。查看服务商文档的 Authentication 或 Quickstart，确认是否需要账户、密钥或订阅。",
  };
  const requestAuth = row => authSteps[row.auth] || "依服务商文档确认凭证格式、权限与传输位置。";
  const networkNote = row => {
    if (row.https === "No") return "上游标注不支持 HTTPS。先核对当前文档；不要通过明文 HTTP 发送密钥或用户数据。HTTPS 网页也会阻止许多 HTTP 请求。";
    if (row.cors === "No") return "上游标注未开放跨域。先用终端或服务端试调；网页接入可通过自己的服务端转发。";
    if (row.cors === "Unknown") return "跨域状态未标注。先在终端或服务端试调，再从实际网页的域名检查 CORS。";
    return "上游标注支持跨域；浏览器仍会按端点、请求头和来源域名检查 CORS，实际密钥应留在服务端。";
  };
  const guideMode = row => {
    if (row.kind !== "api") return row.kind;
    const original = [row.name, row.en].join(" ");
    if (/\bMCP(?: server)?\b/i.test(original) && !/\b(?:REST|HTTP API)\b/i.test(original)) return "mcp";
    if (/\bWebSocket\b/i.test(original) && !/\bREST\b/i.test(original)) return "websocket";
    if (/\bGraphQL\b/i.test(original) && !/\bREST\b/i.test(original)) return "graphql";
    if (/\bSOAP\b|\bWSDL\b/i.test(original)) return "soap";
    if (/\.(?:csv|tsv|zip|json)(?:$|[?#])/i.test(row.url) && /\b(?:dataset|datasets|csv|dump|archive|download)\b/i.test(original)) return "file";
    return "http";
  };
  const practicalTask = row => {
    const original = row.en;
    if (/\b(?:barcode|ISBN|UPC|EAN)\b/i.test(original)) return "找一个文档已知的条码或标识符，按字符串原样提交；分别检查找到、找不到和输入错误时的响应。";
    if (/\b(?:coordinates|geocoding|geocode|longitude|latitude)\b/i.test(original)) return "用一个公开地点做样本。对地址编码，按文档填写经纬度，再核对结果坐标顺序与精度。";
    if (/\b(?:webhook|webhooks)\b/i.test(original)) return "在测试环境配置接收地址，触发一个测试事件，并核对签名、事件 ID 与重复投递行为。";
    if (/\b(?:random|generates? (?:fake|mock|test))\b/i.test(original)) return "先请求一条样本，检查返回类型；如果文档支持固定种子或结果数量，再用于可复现的测试。";
    if (/\b(?:historical|history|time series|time-series)\b/i.test(original)) return "用一个资源和很短的日期区间查询，核对时间粒度、时区及缺失日期后，再扩大范围。";
    if (/\b(?:convert|conversion|converts)\b/i.test(original)) return "选一组已知输入和目标格式或单位，运行文档示例，与手工计算或已知结果对照。";
    if (/\b(?:upload|uploads|file sharing)\b/i.test(original)) return "使用一份不含敏感信息的小文件，确认上传的 MIME 类型、大小限制，以及成功后返回的文件标识。";
    if (/\b(?:search|searches)\b/i.test(original)) return "从一个能预期命中结果的关键词开始，先限制条数；检查列表排序、唯一 ID 和分页字段。";
    if (/\b(?:validation|validate|verify|verification)\b/i.test(original)) return "分别提交一个文档中的正常输入和一个无效输入，比较字段类型、错误码及失败原因。";
    return row.category.task;
  };
  const steps = items => '<ol class="guide-steps">' + items.map(([title, body]) => `<li><strong>${esc(title)}</strong>${esc(body)}</li>`).join("") + "</ol>";
  const guideHeading = (title, badge, copy = "") =>
    `<div class="guide-title-line"><h3>${esc(title)}</h3>${tag(badge, badge === "实调通过" ? "positive" : "")}</div>${copy ? "<p>" + esc(copy) + "</p>" : ""}`;
  const quoteShell = (value) => "'" + String(value).replace(/'/g, "'\\''") + "'";
  const headerArgs = (headers) => Object.entries(headers).map(([name,value]) => " -H " + quoteShell(name + ": " + value)).join("");

  function sampleCode(example, language) {
    const endpoint = example.endpoint;
    const headers = example.headers || {};
    const headerKeys = Object.keys(headers);
    const image = example.responseType === "image";
    if (language === "curl") return "curl -sS" + headerArgs(headers) + (image ? " -o http-cat.jpg" : "") + " " + quoteShell(endpoint);
    if (language === "javascript") {
      if (image) return '// 把这个元素放进网页；浏览器会加载图片。\nconst image = document.createElement("img");\nimage.src = ' +
        JSON.stringify(endpoint) + ';\nimage.alt = "HTTP 200 猫咪插图";\ndocument.body.append(image);';
      const call = headerKeys.length ? ", { headers: " + JSON.stringify(headers) + " }" : "";
      return "// " + (example.live ? "浏览器控制台或 Node.js" : "在 Node.js 18+ 中运行") +
        "\n(async () => {\n  const response = await fetch(" + JSON.stringify(endpoint) + call + ");\n" +
        '  if (!response.ok) throw new Error("HTTP " + response.status);\n  console.log(await response.json());\n})().catch(console.error);';
    }
    if (language === "python") return "from urllib.request import Request, urlopen\n" +
      (image ? "from pathlib import Path\n" : "import json\n") + "\nrequest = Request(" + JSON.stringify(endpoint) +
      (headerKeys.length ? ", headers=" + JSON.stringify(headers) : "") + ")\nwith urlopen(request, timeout=15) as response:\n" +
      (image ? '    Path("http-cat.jpg").write_bytes(response.read())' : "    print(json.dumps(json.load(response), ensure_ascii=False, indent=2))");
    return endpoint;
  }

  function templateCode(language, graphql = false) {
    if (graphql) {
      if (language === "javascript") return '// 用服务商文档中的 GraphQL 地址和查询替换占位内容。\nconst endpoint = "https://YOUR_API_HOST/YOUR_GRAPHQL_PATH";\nconst query = "query { __typename }";\nfetch(endpoint, {\n  method: "POST",\n  headers: { "Content-Type": "application/json" },\n  body: JSON.stringify({ query }),\n}).then(response => response.json()).then(console.log);';
      if (language === "python") return 'import json\nfrom urllib.request import Request, urlopen\n\npayload = json.dumps({"query": "query { __typename }"}).encode()\nrequest = Request("https://YOUR_API_HOST/YOUR_GRAPHQL_PATH",\n                  data=payload, headers={"Content-Type": "application/json"}, method="POST")\nwith urlopen(request, timeout=15) as response:\n    print(json.load(response))';
      return "# 先换成官方文档的 GraphQL 地址和查询。\ncurl -i -X POST 'https://YOUR_API_HOST/YOUR_GRAPHQL_PATH' \\\n  -H 'Content-Type: application/json' \\\n  --data '{\"query\":\"query { __typename }\"}'";
    }
    if (language === "javascript") return '// 在 Node.js 18+ 中按文档替换 URL、方法和选项。\nconst endpoint = "https://YOUR_API_HOST/YOUR_API_PATH";\n(async () => {\n  const response = await fetch(endpoint, { method: "METHOD" });\n  console.log(response.status, await response.text());\n})().catch(console.error);';
    if (language === "python") return 'from urllib.request import Request, urlopen\n\n# 依官方文档替换 URL 和请求方法。\nrequest = Request("https://YOUR_API_HOST/YOUR_API_PATH", method="METHOD")\nwith urlopen(request, timeout=15) as response:\n    print(response.status, response.read(2000).decode("utf-8", errors="replace"))';
    return "# 用官方文档的请求方法和完整端点替换占位符。\ncurl -i -X 'METHOD' 'https://YOUR_API_HOST/YOUR_API_PATH'";
  }

  function codeBox(languages = [["curl","cURL"],["javascript","JavaScript"],["python","Python"]]) {
    return `<div class="request-box">
      <div class="request-toolbar"><div class="language-tabs" role="group" aria-label="示例语言">${languages.map(([key,label]) => `<button type="button" data-language="${key}" aria-pressed="${key === activeLanguage}">${label}</button>`).join("")}</div>
      <button class="copy-code" type="button" data-copy="code">${icon("copy")} 复制代码</button></div>
      <pre tabindex="0" aria-label="调用代码"><code id="request-code"></code></pre>
    </div>`;
  }

  function exampleGuide(row) {
    const sample = row.example;
    const paramList = sample.params.length ? '<h4>参数说明</h4><dl class="param-list">' + sample.params.map(([name,value]) =>
      `<div><dt>${esc(name)}</dt><dd>${esc(value)}</dd></div>`).join("") + "</dl>" : "";
    return guideHeading(sample.title, isVerified(row) ? "实调通过" : "文档示例", isVerified(row) ? "复制下方示例即可发送读取请求。运行时的可用性和额度取决于服务商。" : "此示例依据服务商文档编写，本次未通过实调核验。若服务商要求密钥，先按文档完成配置。") +
      codeBox() + paramList + `<h4>如何读取响应</h4><p>${esc(sample.result)}</p><p class="guide-note">${esc(sample.note)}</p>` +
      (sample.live ? `<div class="live-controls"><button class="button button-dark" type="button" data-run>${icon("play")} 运行示例</button><span>向服务商发送一次只读请求</span></div>
      <div class="live-output" id="live-output" role="status" hidden></div>` : "") +
      `<p>参考：${extLink(sample.docs, "该示例的官方文档")}</p>`;
  }

  function mcpGuide(row) {
    const trans = row.transport || "以服务商文档为准";
    const links = (row.links || []).map(item => extLink(item.url, item.label, "button button-outline")).join("");
    return guideHeading("将此工具加入 MCP 客户端", "MCP 安装指南", "支持的传输方式：" + trans + "。先查看服务端的安装说明，选择支持该方式的客户端。") +
      steps([
        ["选择客户端", "在客户端的 MCP 或连接器设置里查看支持的传输方式。检查服务发布者和需要授予的权限。"],
        ["填写官方配置", /stdio/i.test(trans) ? "使用 stdio 时，将文档中的启动命令和参数写入客户端配置；若文档也提供 HTTP 地址，可改用远程配置。" : /http/i.test(trans) ? "使用 HTTP 时，将官方 MCP 服务地址添加到客户端；确认传输类型，并按文档配置鉴权。" : "从服务商文档复制其配置。stdio 使用启动命令和参数；HTTP 使用远程服务地址。"],
        ["完成认证", requestAuth(row)],
        ["验证工具调用", "重新加载客户端，查看工具列表。依服务文档选择一个只读工具，使用公开样本试一次；失败时查看客户端的连接日志。"],
      ]) + `<p class="guide-note">${esc(row.kind === "mcp" ? row.category.check : "先确认远程服务可接收哪些数据、本地进程可访问哪些文件，再授权工具。")}</p>${links ? '<div class="detail-actions">' + links + "</div>" : ""}`;
  }

  function vendorGuide(row) {
    const links = (row.links || []).map(item => extLink(item.url, item.label, "button button-outline")).join("");
    return guideHeading("通过 APILayer 接入", "产品接入指南", "目标：跑通 " + row.name + " 的一条官方请求。") +
      steps([
        ["开通产品", "打开产品文档或 APILayer 套件，在控制台选择这个产品，查看套餐额度、可用端点与是否提供试用。"],
        ["准备请求", "依产品文档创建凭证。若有 Postman 集合，将其导入自己的工作区，用环境变量填写服务商要求的密钥。"],
        ["发送一条示例请求", "挑选和上方用途匹配的端点，从文档的示例参数开始；检查状态码和响应体，再替换自己的测试值。"],
        ["准备上线", row.category.check + " 先验证一次失败响应和限流处理。"],
      ]) + (links ? '<div class="detail-actions">' + links + "</div>" : "");
  }

  function genericGuide(row, mode) {
    const task = practicalTask(row);
    const protocol = {
      http: ["查找官方端点", "在官方文档找与上述用途对应的 Quickstart。记下请求方法、完整 URL、参数示例及响应格式。"],
      graphql: ["定位 GraphQL 端点", "打开文档的 GraphQL 说明或 Explorer，复制一段只读 query，确认变量类型、API 地址与所需请求头。"],
      websocket: ["建立 WebSocket 连接", "使用文档的 wss:// 地址。按文档完成握手，并用一条公开的订阅示例核对服务返回的数据帧。"],
      soap: ["读取 WSDL", "从文档取得 WSDL 与服务地址，使用 SOAP 客户端导入，选择一项读取操作并确认命名空间和请求参数。"],
      file: ["定位数据文件", "查找数据集的下载链接和字段字典，先下载小样本或指定版本，查看编码、表头和分隔符。"],
    }[mode];
    const verify = {
      http: ["核对响应", "先在终端按文档运行最小请求。比较状态码、Content-Type 和预期字段；失败时先查 URL 版本、鉴权和必填参数。"],
      graphql: ["检查 data 和 errors", "GraphQL 请求可能在 HTTP 200 时同时包含 errors。先验证返回字段，再替换变量、增加字段或做分页。"],
      websocket: ["校验订阅结果", "区分订阅确认、数据更新和错误帧，按文档实现心跳、重连与退避。"],
      soap: ["检查响应和 Fault", "依官方样例核对返回的 XML 与命名空间，区分 HTTP 错误和 SOAP Fault。"],
      file: ["读取数据样本", "验证文件版本、列类型与空值，再导入应用或数据库；自动更新时保留原始文件及采集日期。"],
    }[mode];
    return guideHeading("开始使用 " + row.name, "按文档接入", "以下步骤适用于这个条目。请从官方文档复制真实的请求地址与参数。") +
      steps([["选一个最小任务", task], protocol, ["准备鉴权", requestAuth(row)], verify]) +
      (mode === "http" || mode === "graphql" ? '<h4>请求模板 · 替换占位内容</h4><p>如需请求头、参数或请求体，按文档添加。</p>' + codeBox() : "") +
      `<p class="guide-note">${esc(row.category.check)} ${esc(networkNote(row))}</p>`;
  }

  function updateCode() {
    const row = byId.get(activeId);
    const target = $("request-code");
    if (!row || !target) return;
    activeCode = row.example ? sampleCode(row.example, activeLanguage) : templateCode(activeLanguage, guideMode(row) === "graphql");
    target.textContent = activeCode;
    dialog.querySelectorAll("[data-language]").forEach(button => button.setAttribute("aria-pressed", button.dataset.language === activeLanguage));
    notify("code");
  }

  function cleanSample() {
    requestController?.abort();
    requestController = null;
    if (previewObjectUrl) URL.revokeObjectURL(previewObjectUrl);
    previewObjectUrl = "";
  }

  function renderDetail(row) {
    cleanSample();
    activeId = row?.id || "";
    activeLanguage = "curl";
    activeCode = "";
    if (!row) {
      $("detail-content").innerHTML = '<div class="empty-state"><strong id="detail-title">未找到该条目</strong><p>链接可能来自旧版本的目录。</p><a class="button button-outline" href="#catalog">返回 API 目录</a></div>';
      return;
    }
    const mode = guideMode(row);
    const primaryDocs = row.example?.docs || row.url;
    const guide = row.example ? exampleGuide(row) : mode === "mcp" ? mcpGuide(row) : mode === "vendor" ? vendorGuide(row) : genericGuide(row, mode);
    const extra = (row.links || []).filter(item => mode !== "vendor" && mode !== "mcp").map(item => extLink(item.url, item.label)).join(" · ");
    $("detail-content").innerHTML = `<header>
      <div class="detail-head">${categoryBadge(row.category, "card-icon")}<div><p class="detail-category">${esc(row.category.label)}</p><h2 class="detail-title" id="detail-title">${esc(row.name)}</h2></div></div>
      <p class="detail-description">${esc(row.zh)}</p>
      <div class="detail-tags"><span class="detail-category">上游标注</span>${tags(row, true)}</div>
      <div class="detail-actions">${extLink(primaryDocs, row.kind === "mcp" ? "官方安装文档" : "官方文档 / 站点", "button button-dark")}
        ${bookButton(row, true)}<button type="button" class="button button-outline" data-copy="link">${icon("link")} 复制条目链接</button></div>
    </header>
    <section class="guide" aria-label="接入步骤">${guide}</section>
    <details class="detail-origin"><summary>上游原文与标注</summary><p lang="en">${esc(row.en)}</p>
      <p>鉴权与网络标注来自 ${extLink(pinned + "#L" + row.line, "上游快照第 " + row.line + " 行")}。现行支持情况以服务商文档为准。</p>
      <p>${extLink(row.url, "上游提供的地址")}${extra ? " · " + extra : ""}</p></details>`;
    updateCode();
  }

  async function runSample(control) {
    const row = byId.get(activeId);
    if (!row?.example?.live || requestController) return;
    const { example } = row;
    const output = $("live-output");
    const controller = new AbortController();
    requestController = controller;
    const timeout = setTimeout(() => controller.abort(), 11000);
    control.disabled = true;
    output.hidden = false;
    output.innerHTML = "<p>正在请求…</p>";
    if (previewObjectUrl) URL.revokeObjectURL(previewObjectUrl);
    previewObjectUrl = "";
    try {
      const response = await fetch(example.endpoint, { method: "GET", credentials: "omit", signal: controller.signal, referrerPolicy: "no-referrer" });
      if (!response.ok) throw new Error("HTTP " + response.status);
      const isImage = example.responseType === "image";
      const payload = isImage ? await response.blob() : await response.json();
      if (controller.signal.aborted || !output.isConnected) return;
      const title = document.createElement("p");
      title.textContent = "HTTP " + response.status + " · " + (isImage ? "图片响应" : "JSON 响应");
      output.replaceChildren(title);
      if (isImage) {
        const img = document.createElement("img");
        previewObjectUrl = URL.createObjectURL(payload);
        img.src = previewObjectUrl;
        img.alt = example.title;
        output.append(img);
      } else {
        const pre = document.createElement("pre");
        const string = JSON.stringify(payload, null, 2);
        pre.textContent = string.length > 8200 ? string.slice(0, 8200) + "\n…（已截断）" : string;
        pre.tabIndex = 0;
        output.append(pre);
      }
    } catch (error) {
      if (!output.isConnected || requestController !== controller) return;
      const status = /^HTTP \d+$/.test(error.message) ? error.message + "。请查看服务商的权限或限流说明。" :
        controller.signal.aborted ? "请求超时。可复制代码在终端重试。" : "浏览器未能读取响应。可复制代码在终端试调，并检查网络和 CORS。";
      const message = document.createElement("p");
      message.textContent = status;
      output.replaceChildren(message);
    } finally {
      clearTimeout(timeout);
      if (requestController === controller) requestController = null;
      if (control.isConnected) control.disabled = false;
    }
  }

  async function copy(value) {
    try {
      if (navigator.clipboard && window.isSecureContext) await navigator.clipboard.writeText(value);
      else {
        const textarea = document.createElement("textarea");
        textarea.value = value;
        textarea.style.cssText = "position:fixed;inset:0 auto auto 0;opacity:0";
        const focused = document.activeElement;
        (dialog.open ? dialog : document.body).append(textarea);
        textarea.select();
        const success = document.execCommand("copy");
        textarea.remove();
        focused?.focus({preventScroll: true});
        if (!success) throw new Error("copy unavailable");
      }
      toast("已复制");
    } catch {
      toast("复制失败，请手动选择并复制");
    }
  }

  let screenHash = "";
  function applyRoute(initial = false) {
    const hash = location.hash;
    if (hash.startsWith("#api/") && ["pending","playing","leaving"].includes(document.documentElement.dataset.intro)) {
      pendingIntroRoute = true;
      return;
    }
    pendingIntroRoute = false;
    if (hash.startsWith("#api/")) {
      const identifier = hash.slice(5);
      renderDetail(byId.get(identifier));
      if (!dialog.open) dialog.showModal();
      dialog.scrollTop = 0;
      $("detail-close").focus({preventScroll: true});
      notify("guide-open");
      document.title = (byId.get(identifier)?.name || "条目") + " · " + platformName;
      return;
    }
    if (dialog.open) {
      cleanSample();
      dialog.close();
      activeId = "";
      $("toast").hidden = true;
      if (lastTrigger?.isConnected) lastTrigger.focus({preventScroll: true});
      lastTrigger = null;
    }
    const view = hash === "#tutorials" ? "tutorials" : hash === "#favorites" ? "favorites" : "catalog";
    const nextScreen = hash === "#examples" ? "#examples" : "#" + view;
    const changed = nextScreen !== screenHash;
    if (changed && screenHash) resetFilters();
    if (changed && hash === "#examples") state.examples = true;
    screenHash = nextScreen;
    state.view = view;
    document.body.dataset.view = view;
    $("directory-view").hidden = view === "tutorials";
    $("tutorials-view").hidden = view !== "tutorials";
    $("hero").hidden = view === "favorites";
    $("stats").hidden = view === "favorites";
    $("intro-link").hidden = view === "favorites";
    document.querySelectorAll("[data-nav]").forEach(link => {
      if (link.dataset.nav === (hash === "#co-building" ? "co-building" : hash === "#browse" ? "resources" : view)) link.setAttribute("aria-current", "page");
      else link.removeAttribute("aria-current");
    });
    document.title = view === "catalog" ? platformName + " · " + schoolName :
      (view === "tutorials" ? "接入指南" : "我的收藏") + " · " + platformName;
    if (view !== "tutorials" && (changed || initial)) {
      $("directory-eyebrow").innerHTML = "<span></span> " + (view === "favorites" ? "MY RESOURCE COLLECTION" : "RESOURCE DIRECTORY");
      text("directory-title", view === "favorites" ? "我的资源收藏" : "开放资源目录");
      text("directory-subtitle", view === "favorites" ? "收藏保存在当前浏览器，便于继续学习和查阅。" : "发现适合课程实践、课题探索与项目开发的开放接口。");
      renderCategories();
      renderDirectory();
    }
    if (hash === "#browse") requestAnimationFrame(resultsTop);
    else if (hash === "#co-building") requestAnimationFrame(() => $("co-building").scrollIntoView({block: "start"}));
    else if (changed && hash === "#examples") requestAnimationFrame(resultsTop);
    else if (changed && !initial && hash !== "#main-content") window.scrollTo(0, 0);
    lastHash = nextScreen;
    notify("route", { changed, initial });
  }

  function closeGuide() {
    if (window.CampusMotion?.closeDialog(dialog, finishCloseGuide)) return;
    finishCloseGuide();
  }

  function finishCloseGuide() {
    if (location.hash.startsWith("#api/")) {
      history.replaceState(null, "", lastHash);
      applyRoute();
    } else if (dialog.open) {
      cleanSample();
      dialog.close();
    }
  }

  $("search-form").addEventListener("submit", event => { event.preventDefault(); search(query.value, true); });
  document.addEventListener("api:focus-search", () => {
    if (document.querySelector("dialog[open]")) return;
    if (state.view !== "catalog") {
      history.pushState(null, "", "#catalog");
      applyRoute();
    }
    window.scrollTo({ top: 0, behavior: document.documentElement.dataset.motion === "on" ? "smooth" : "instant" });
    query.focus({ preventScroll: true });
  });
  $("search-clear").addEventListener("click", () => { search(""); query.focus(); });
  query.addEventListener("input", () => {
    clearTimeout(renderTimer);
    $("search-clear").hidden = !query.value;
    renderTimer = setTimeout(() => search(query.value), 75);
  });
  $("auth").addEventListener("change", event => { state.auth = event.target.value; state.page = 1; renderDirectory(); });
  $("https-filter").addEventListener("change", event => { state.https = event.target.value; state.page = 1; renderDirectory(); });
  $("sort").addEventListener("change", event => { state.sort = event.target.value; state.page = 1; renderDirectory(); });
  $("detail-close").addEventListener("click", closeGuide);
  dialog.addEventListener("cancel", event => { event.preventDefault(); closeGuide(); });
  dialog.addEventListener("click", event => {
    if (event.target !== dialog) return;
    const box = dialog.getBoundingClientRect();
    if (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom) closeGuide();
  });
  window.addEventListener("hashchange", () => applyRoute());
  document.addEventListener("api:intro-end", () => {
    if (pendingIntroRoute) applyRoute(true);
  });
  window.addEventListener("keydown", event => {
    if (event.key !== "/" || event.metaKey || event.ctrlKey || event.altKey || document.querySelector("dialog[open]") ||
      event.target.closest?.("input, textarea, select, [contenteditable]")) return;
    event.preventDefault();
    if (state.view !== "catalog") {
      history.pushState(null, "", "#catalog");
      applyRoute();
    }
    query.focus();
  });

  document.addEventListener("click", event => {
    const control = event.target.closest("button, a");
    if (!control) return;
    const { dataset } = control;
    const href = control.getAttribute("href");
    if (href?.startsWith("#api/") && !event.ctrlKey && !event.metaKey && !event.shiftKey && !event.altKey) {
      lastTrigger = control;
    } else if (href === "#catalog" && !dialog.open && state.view === "catalog" && screenHash === "#catalog") {
      window.scrollTo(0, 0);
    }
    if (dataset.suggest !== undefined) {
      resetFilters(); renderCategories(); search(dataset.suggest, true);
    } else if (dataset.category !== undefined) {
      state.group = dataset.category;
      state.page = 1;
      renderCategories();
      renderDirectory();
      $("category-list").querySelector('[aria-pressed="true"]')?.focus({preventScroll: true});
    } else if (control.id === "category-more") {
      state.expanded = !state.expanded;
      renderCategories();
    } else if (dataset.filter) {
      if (dataset.filter === "noauth") state.auth = state.auth === "No" ? "" : "No";
      if (dataset.filter === "cors") state.cors = !state.cors;
      if (dataset.filter === "example") state.examples = !state.examples;
      state.page = 1; renderDirectory();
    } else if (control.id === "reset-filters" || dataset.reset !== undefined) {
      resetFilters(); renderCategories(); renderDirectory();
      $("browse").focus({preventScroll: true});
    } else if (dataset.page) {
      state.page = Number(dataset.page);
      renderDirectory();
      resultsTop();
      $("browse").focus({preventScroll: true});
    } else if (dataset.save) {
      toggleSave(dataset.save, control);
    } else if (dataset.language) {
      activeLanguage = dataset.language; updateCode();
    } else if (dataset.copy === "code") {
      copy(activeCode);
    } else if (dataset.copy === "link") {
      copy(location.href);
    } else if (dataset.run !== undefined) {
      runSample(control);
    }
  });

  updateFavorites();
  // Render the underlying catalog too when opening a guide from a shared URL.
  if (location.hash.startsWith("#api/")) {
    screenHash = "#catalog";
    renderCategories();
    renderDirectory();
  }
  applyRoute(true);
})();
