"use strict";

(() => {
  const root = document.documentElement;
  const $ = id => document.getElementById(id);
  const hero = $("hero");
  const toggle = $("motion-toggle");
  const nav = document.querySelector(".topnav");
  const dialog = $("api-dialog");
  const topButton = $("back-to-top");
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const finePointer = matchMedia("(hover: hover) and (pointer: fine)");
  const storageKey = "api-tujian-motion-v1";
  const running = new Set();
  const active = new WeakMap();
  const pending = new Set();
  const counters = new Map();
  let preference = "on";
  let enabled = false;
  let booted = false;
  let entryHandoff = false;
  let refreshFrame = 0;
  let scrollFrame = 0;
  let pointerFrame = 0;
  let activeCard;
  let pointerX = 0;
  let pointerY = 0;
  let categoryHeight = 0;
  let closing;
  const introRunning = () => ["pending","playing","leaving"].includes(root.dataset.intro);
  try { preference = localStorage.getItem(storageKey) === "off" ? "off" : "on"; } catch {}

  function play(node, frames, options = {}) {
    if (!enabled || introRunning() || entryHandoff || !node?.isConnected || typeof node.animate !== "function") return null;
    active.get(node)?.cancel();
    const animation = node.animate(frames, {
      duration: 560, easing: "cubic-bezier(.2,.75,.25,1)", fill: "backwards", ...options,
    });
    active.set(node, animation);
    running.add(animation);
    const cleanup = () => {
      running.delete(animation);
      if (active.get(node) === animation) active.delete(node);
      if (animation.playState === "finished") animation.cancel();
    };
    animation.finished.then(cleanup, cleanup);
    return animation;
  }

  function enter(node, delay = 0, distance = 22) {
    return play(node, [
      { opacity: 0, translate: "0 " + distance + "px" },
      { opacity: 1, translate: "0 0" },
    ], { delay, duration: 650 });
  }

  const revealObserver = "IntersectionObserver" in window ? new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      const node = entry.target;
      revealObserver.unobserve(node);
      pending.delete(node);
      node.classList.remove("reveal-pending");
      node.dataset.motionSeen = "true";
      if (enabled) enter(node, Number(node.dataset.motionDelay || 0));
    }
  }, { threshold: 0.07, rootMargin: "0px 0px 35px 0px" }) : null;

  const revealSelector = ".section-head,.categories,.api-card,.lesson,.co-building-copy,.partner,.partnership > p,.footer-identity,.footer-links,.learn-next";
  function refresh() {
    refreshFrame = 0;
    if (!enabled || introRunning() || !revealObserver) return;
    for (const node of pending) if (!node.isConnected) {
      revealObserver.unobserve(node);
      pending.delete(node);
    }
    document.querySelectorAll(revealSelector).forEach(node => {
      if (node.dataset.motionSeen || pending.has(node) || !node.getClientRects().length) return;
      const cards = node.classList.contains("api-card");
      const index = cards ? [...node.parentElement.children].indexOf(node) : 0;
      node.dataset.motionDelay = String(cards ? (index % (innerWidth > 1190 ? 3 : innerWidth > 430 ? 2 : 1)) * 75 : 0);
      node.classList.add("reveal-pending");
      pending.add(node);
      revealObserver.observe(node);
    });
    observeCounters();
  }

  function scheduleRefresh() {
    if (!refreshFrame) refreshFrame = requestAnimationFrame(refresh);
  }

  function boot() {
    if (booted || !enabled || introRunning()) return;
    booted = true;
    enter(document.querySelector(".school-logo-link"), 40, 12);
    enter(document.querySelector(".header-utility"), 140, 12);
    enter(document.querySelector(".header-actions"), 250, 12);
    [...nav.querySelectorAll("a")].forEach((node,index) => enter(node, 100 + index * 65, 8));
    if (!hero.hidden) {
      enter(hero.querySelector(".hero-kicker"), 120, 13);
      hero.querySelectorAll(".hero-title-line > span").forEach((node,index) => {
        play(node, [
          { translate: "0 110%", opacity: 0 },
          { translate: "0 0", opacity: 1 },
        ], { duration: 900, delay: 180 + index * 160, easing: "cubic-bezier(.16,1,.3,1)" });
      });
      enter(hero.querySelector(".hero-intro"), 430, 16);
      enter($("search-form"), 560, 15);
      enter(hero.querySelector(".search-suggestions"), 680, 9);
      enter(hero.querySelector(".campus-caption"), 650, 15);
    }
  }

  // The data remains the same; only the visual display counts toward it.
  ["stat-entries","stat-categories","stat-keyless","stat-examples"].forEach(id => {
    const node = $(id);
    const finalText = node.textContent;
    const value = Number(finalText.replaceAll(",", ""));
    if (!Number.isFinite(value)) return;
    const display = document.createElement("span");
    display.setAttribute("aria-hidden", "true");
    display.textContent = finalText;
    node.setAttribute("aria-label", finalText);
    node.style.minWidth = Math.ceil(node.getBoundingClientRect().width) + "px";
    node.replaceChildren(display);
    counters.set(node.closest(".stat"), { node, display, value, finalText, started: false, done: false, frame: 0 });
  });
  const numberFormat = new Intl.NumberFormat("zh-CN");
  function finishCount(record) {
    cancelAnimationFrame(record.frame);
    record.frame = 0;
    record.display.textContent = record.finalText;
    record.done = true;
  }
  function count(record) {
    if (record.started || record.done) return;
    record.started = true;
    const start = performance.now();
    const tick = now => {
      if (!enabled) { finishCount(record); return; }
      const progress = Math.min(1, (now - start) / 1450);
      const eased = 1 - Math.pow(1 - progress, 4);
      record.display.textContent = numberFormat.format(Math.round(record.value * eased));
      if (progress < 1) record.frame = requestAnimationFrame(tick);
      else {
        finishCount(record);
        play(record.node, [{ scale: "1" }, { scale: "1.07" }, { scale: "1" }], { duration: 340 });
      }
    };
    record.frame = requestAnimationFrame(tick);
  }
  const counterObserver = "IntersectionObserver" in window ? new IntersectionObserver(entries => {
    for (const entry of entries) if (entry.isIntersecting) {
      counterObserver.unobserve(entry.target);
      const record = counters.get(entry.target);
      if (record) count(record);
    }
  }, { threshold: .25 }) : null;
  function observeCounters() {
    if (introRunning()) return;
    for (const [stat, record] of counters) {
      if (record.done) continue;
      if (!enabled || !counterObserver) finishCount(record);
      else if (!record.started) {
        record.display.textContent = "0";
        counterObserver.observe(stat);
      }
    }
  }

  // Navigation follows the active route and reading progress follows the scroll.
  const marker = document.createElement("span");
  marker.className = "nav-marker";
  marker.setAttribute("aria-hidden", "true");
  nav.append(marker);
  nav.classList.add("has-motion-marker");
  function moveMarker() {
    const selected = nav.querySelector('a[aria-current="page"]');
    marker.hidden = !selected;
    if (!selected) return;
    marker.style.width = selected.offsetWidth + "px";
    marker.style.setProperty("--nav-x", selected.offsetLeft + "px");
  }
  new MutationObserver(moveMarker).observe(nav, { attributes: true, attributeFilter: ["aria-current"], subtree: true });

  function updateScroll() {
    scrollFrame = 0;
    const maximum = Math.max(1, root.scrollHeight - innerHeight);
    const progress = Math.min(1, Math.max(0, scrollY / maximum));
    root.style.setProperty("--read-progress", progress.toFixed(4));
    topButton.hidden = scrollY < 480 || dialog.open || introRunning();
    const header = $("site-header");
    const overlay = document.body.dataset.view === "catalog" && scrollY < 40 && !header.classList.contains("is-menu-open");
    header.classList.toggle("is-overlay", overlay);
    header.classList.toggle("is-stuck", !overlay);
    const headerHeight = header.offsetHeight + "px";
    if (root.style.getPropertyValue("--site-header-height") !== headerHeight) root.style.setProperty("--site-header-height", headerHeight);
    hero.style.setProperty("--hero-scroll", enabled && finePointer.matches && innerWidth > 900 ? Math.min(17, scrollY * .07).toFixed(1) + "px" : "0px");
  }
  function scheduleScroll() { if (!scrollFrame) scrollFrame = requestAnimationFrame(updateScroll); }
  addEventListener("scroll", scheduleScroll, { passive: true });
  document.addEventListener("api:header", scheduleScroll);
  topButton.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: enabled ? "smooth" : "instant" });
  });

  // A canvas of slowly connected data points over the campus photograph.
  const canvas = $("hero-network");
  const context = canvas.getContext("2d", { alpha: true });
  let width = 0;
  let height = 0;
  let nodes = [];
  let links = [];
  let networkFrame = 0;
  let heroVisible = !hero.hidden;
  function resizeNetwork() {
    const bounds = canvas.getBoundingClientRect();
    if (!context || bounds.width < 1 || bounds.height < 1) return;
    width = bounds.width;
    height = bounds.height;
    const ratio = Math.min(devicePixelRatio || 1, 1.7);
    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(height * ratio);
    context.setTransform(ratio, 0, 0, ratio, 0, 0);
    let seed = 2217;
    const random = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
    const count = innerWidth > 900 ? 40 : 18;
    nodes = Array.from({ length: count }, (_,index) => ({
      x: (.31 + random() * .68) * width, y: (.09 + random() * .82) * height,
      phase: random() * Math.PI * 2, gold: index % 7 === 0,
    }));
    links = [];
    const used = new Set();
    nodes.forEach((node,i) => {
      const nearest = nodes.map((other,j) => ({ index: j, distance: Math.hypot(node.x-other.x,node.y-other.y) }))
        .filter(other => other.index !== i).sort((a,b) => a.distance-b.distance).slice(0,2);
      nearest.forEach(other => {
        const key = [i,other.index].sort((a,b) => a-b).join(":");
        if (used.has(key)) return;
        used.add(key);
        links.push({ a: i, b: other.index, phase: random(), gold: links.length % 5 === 0 });
      });
    });
    startNetwork();
  }
  function drawNetwork(now) {
    networkFrame = 0;
    if (!enabled || introRunning() || !heroVisible || hero.hidden || document.hidden || !context || !width) return;
    const time = now / 1000;
    context.clearRect(0, 0, width, height);
    const positions = nodes.map(node => ({
      x: node.x + Math.sin(time * .16 + node.phase) * 10,
      y: node.y + Math.cos(time * .19 + node.phase) * 8,
    }));
    links.forEach((link,index) => {
      const a = positions[link.a];
      const b = positions[link.b];
      context.beginPath();
      context.moveTo(a.x,a.y);
      context.lineTo(b.x,b.y);
      context.strokeStyle = link.gold ? "rgba(237,209,155,.29)" : "rgba(224,243,255,.21)";
      context.lineWidth = .65;
      context.stroke();
      if (index % 2) return;
      const progress = (time * .055 + link.phase) % 1;
      context.beginPath();
      context.arc(a.x+(b.x-a.x)*progress,a.y+(b.y-a.y)*progress,link.gold ? 2 : 1.5,0,Math.PI*2);
      context.fillStyle = link.gold ? "rgba(255,222,158,.86)" : "rgba(232,249,255,.82)";
      context.fill();
    });
    positions.forEach((position,index) => {
      const pulse = 1 + Math.sin(time * .8 + nodes[index].phase) * .25;
      context.beginPath();
      context.arc(position.x,position.y,(nodes[index].gold ? 2.4 : 1.5) * pulse,0,Math.PI*2);
      context.fillStyle = nodes[index].gold ? "rgba(243,214,163,.85)" : "rgba(234,249,255,.68)";
      context.fill();
    });
    networkFrame = requestAnimationFrame(drawNetwork);
  }
  function startNetwork() {
    if (!networkFrame && enabled && !introRunning() && heroVisible && !document.hidden && context && width) networkFrame = requestAnimationFrame(drawNetwork);
  }
  if ("IntersectionObserver" in window) new IntersectionObserver(entries => {
    heroVisible = entries[0].isIntersecting;
    if (heroVisible) startNetwork();
    else { cancelAnimationFrame(networkFrame); networkFrame = 0; }
  }).observe(hero);
  if ("ResizeObserver" in window) new ResizeObserver(() => {
    resizeNetwork(); moveMarker(); scheduleScroll();
  }).observe(hero);
  if ("ResizeObserver" in window) new ResizeObserver(() => {
    moveMarker(); scheduleScroll();
  }).observe($("site-header"), { box: "border-box" });
  addEventListener("resize", () => { resizeNetwork(); moveMarker(); scheduleScroll(); }, { passive: true });

  // Pointer feedback is delegated to the currently visible cards.
  function resetCard() {
    if (!activeCard) return;
    activeCard.style.removeProperty("--tilt-x");
    activeCard.style.removeProperty("--tilt-y");
    activeCard = null;
  }
  function updatePointer() {
    pointerFrame = 0;
    if (!enabled || !activeCard?.isConnected || !finePointer.matches) return;
    const bounds = activeCard.getBoundingClientRect();
    const x = Math.max(0, Math.min(1, (pointerX-bounds.left)/bounds.width));
    const y = Math.max(0, Math.min(1, (pointerY-bounds.top)/bounds.height));
    activeCard.style.setProperty("--pointer-x", (x*100).toFixed(1) + "%");
    activeCard.style.setProperty("--pointer-y", (y*100).toFixed(1) + "%");
    activeCard.style.setProperty("--tilt-x", ((.5-y)*4).toFixed(2) + "deg");
    activeCard.style.setProperty("--tilt-y", ((x-.5)*4).toFixed(2) + "deg");
  }
  document.addEventListener("pointermove", event => {
    if (!enabled || !finePointer.matches || event.pointerType !== "mouse" || dialog.open) return;
    const card = event.target.closest(".api-card");
    if (!card) { resetCard(); return; }
    if (activeCard !== card) { resetCard(); activeCard = card; }
    pointerX = event.clientX;
    pointerY = event.clientY;
    if (!pointerFrame) pointerFrame = requestAnimationFrame(updatePointer);
  }, { passive: true });
  document.addEventListener("pointerout", event => { if (!event.relatedTarget) resetCard(); }, { passive: true });

  function ripple(control, x, y) {
    if (!enabled || !control.isConnected || control.disabled) return;
    const bounds = control.getBoundingClientRect();
    control.classList.add("ink-host");
    const spot = document.createElement("span");
    spot.className = "ink-ripple";
    spot.setAttribute("aria-hidden", "true");
    const diameter = Math.max(bounds.width,bounds.height) * 2;
    spot.style.cssText = "width:" + diameter + "px;height:" + diameter + "px;left:" + x + "px;top:" + y + "px";
    control.append(spot);
    const animation = play(spot, [
      { transform: "translate(-50%,-50%) scale(0)", opacity: .17 },
      { transform: "translate(-50%,-50%) scale(1)", opacity: 0 },
    ], { duration: 520, easing: "ease-out" });
    if (animation) animation.finished.then(() => spot.remove(), () => spot.remove());
    else spot.remove();
  }
  const rippleSelector = ".button,.filter-chip,.page-button,.category-button,.category-more,.search-submit,.icon-button";
  document.addEventListener("pointerdown", event => {
    const control = event.target.closest(rippleSelector);
    if (!control || event.button !== 0) return;
    const bounds = control.getBoundingClientRect();
    ripple(control, event.clientX-bounds.left,event.clientY-bounds.top);
  }, { passive: true });

  function celebrate(control) {
    if (!enabled || !control.isConnected || control.getAttribute("aria-pressed") !== "true") return;
    play(control.querySelector(".ico"), [
      { scale: "1", rotate: "0deg" }, { scale: "1.45", rotate: "-18deg", offset: .45 }, { scale: "1", rotate: "0deg" },
    ], { duration: 520 });
    const badge = $("nav-favorite-count");
    if (!badge.hidden) play(badge, [{ scale: "1" }, { scale: "1.28" }, { scale: "1" }], { duration: 420 });
    const bounds = control.getBoundingClientRect();
    const host = dialog.open ? dialog : document.body;
    for (let i=0;i<7;i++) {
      const spark = document.createElement("span");
      spark.className = "favorite-spark";
      spark.setAttribute("aria-hidden", "true");
      const angle = i / 7 * Math.PI * 2;
      spark.style.left = (bounds.left+bounds.width/2) + "px";
      spark.style.top = (bounds.top+bounds.height/2) + "px";
      if (i%2) spark.style.background = "#4590b9";
      host.append(spark);
      const animation = play(spark, [
        { transform: "translate(-50%,-50%) scale(0)", opacity: 0 },
        { transform: "translate("+(Math.cos(angle)*16)+"px,"+(Math.sin(angle)*16)+"px) scale(1)", opacity: 1, offset: .32 },
        { transform: "translate("+(Math.cos(angle)*29)+"px,"+(Math.sin(angle)*29+8)+"px) scale(.2)", opacity: 0 },
      ], { duration: 620, easing: "ease-out" });
      if (animation) animation.finished.then(() => spark.remove(), () => spark.remove());
      else spark.remove();
    }
  }
  document.addEventListener("click", event => {
    const control = event.target.closest("button,a");
    if (!control || !enabled) return;
    if (event.detail === 0 && control.matches(rippleSelector)) ripple(control,control.clientWidth/2,control.clientHeight/2);
    if (control.dataset.save) queueMicrotask(() => {
      const current = control.isConnected ? control : document.querySelector('[data-save="' + CSS.escape(control.dataset.save) + '"]');
      if (current) celebrate(current);
    });
  }, true);

  // Render hooks keep transitions tied to real UI updates, including pagination.
  document.addEventListener("api:directory", () => {
    resetCard();
    scheduleRefresh();
    play($("result-count"), [{ opacity: .35, translate: "0 4px" }, { opacity: 1, translate: "0 0" }], { duration: 280 });
    scheduleScroll();
  });
  document.addEventListener("api:categories", () => {
    const panel = document.querySelector(".categories");
    active.get(panel)?.cancel();
    const nextHeight = panel.getBoundingClientRect().height;
    if (categoryHeight && Math.abs(nextHeight-categoryHeight)>3) play(panel, [
      { height: categoryHeight + "px" }, { height: nextHeight + "px" },
    ], { duration: 320 });
    categoryHeight = nextHeight;
  });
  document.addEventListener("api:code", () => {
    if (dialog.open) play($("request-code"), [{ opacity: .25 }, { opacity: 1 }], { duration: 220 });
  });
  document.addEventListener("api:toast", () => {
    enter($("toast"), 0, 9);
  });
  document.addEventListener("api:guide-open", () => {
    if (closing) { closing.animation.cancel(); closing = null; }
    dialog.classList.remove("is-leaving");
    play(dialog, [{ opacity: 0, translate: "0 23px", scale: ".97" }, { opacity: 1, translate: "0 0", scale: "1" }], { duration: 370 });
    dialog.querySelectorAll(".detail-head,.detail-description,.detail-tags,.detail-actions,.guide").forEach((node,index) => enter(node,index*45+70,10));
    scheduleScroll();
  });
  document.addEventListener("api:route", event => {
    const view = $("tutorials-view").hidden ? $("directory-view") : $("tutorials-view");
    if (event.detail.changed) {
      enter(view,0,12);
      if (!$("tutorials-view").hidden) enter(document.querySelector(".learn-hero"),100,15);
    }
    scheduleRefresh();
    moveMarker();
    scheduleScroll();
    startNetwork();
  });

  document.addEventListener("api:intro-start", () => {
    booted = true;
    for (const animation of running) animation.cancel();
    running.clear();
    cancelAnimationFrame(networkFrame);
    networkFrame = 0;
    for (const record of counters.values()) if (!record.done) {
      cancelAnimationFrame(record.frame);
      record.frame = 0;
      record.started = false;
    }
    resetCard();
    scheduleScroll();
  });
  document.addEventListener("api:intro-prepare", () => {
    booted = true;
    entryHandoff = true;
    root.setAttribute("data-entry-ready", "");
    for (const animation of running) animation.cancel();
    running.clear();
    document.querySelectorAll(revealSelector).forEach(node => {
      const bounds = node.getBoundingClientRect();
      if (!node.getClientRects().length || bounds.bottom <= 0 || bounds.top >= innerHeight) return;
      node.classList.remove("reveal-pending");
      node.dataset.motionSeen = "true";
      pending.delete(node);
      revealObserver?.unobserve(node);
    });
    for (const [stat, record] of counters) {
      const bounds = stat.getBoundingClientRect();
      if (bounds.bottom > 0 && bounds.top < innerHeight && stat.getClientRects().length) finishCount(record);
    }
    moveMarker();
    updateScroll();
  });
  document.addEventListener("api:intro-end", () => {
    booted = true;
    resizeNetwork();
    moveMarker();
    scheduleScroll();
    requestAnimationFrame(() => {
      entryHandoff = false;
      scheduleRefresh();
    });
  });

  function finishClosing() {
    if (!closing) return;
    const operation = closing;
    closing = null;
    dialog.classList.remove("is-leaving");
    if (dialog.open && location.hash === operation.hash) operation.done();
    scheduleScroll();
  }
  window.CampusMotion = {
    closeDialog(target, done) {
      if (!enabled || target !== dialog || !dialog.open) return false;
      if (closing) return true;
      dialog.classList.add("is-leaving");
      const animation = play(dialog, [{ opacity: 1, translate: "0 0", scale: "1" }, { opacity: 0, translate: "0 16px", scale: ".98" }], { duration: 190, easing: "ease-in" });
      if (!animation) { dialog.classList.remove("is-leaving"); return false; }
      closing = { animation, done, hash: location.hash };
      animation.finished.then(finishClosing, finishClosing);
      return true;
    },
  };

  function applyPreference() {
    enabled = preference !== "off" && !reduced.matches && typeof document.body.animate === "function";
    root.dataset.motion = enabled ? "on" : "off";
    toggle.hidden = false;
    toggle.disabled = reduced.matches;
    toggle.setAttribute("aria-pressed", String(enabled));
    toggle.setAttribute("aria-label", reduced.matches ? "已跟随系统减少动态效果" : enabled ? "暂停动态效果" : "开启动效");
    toggle.title = reduced.matches ? "已跟随系统减少动态效果" : enabled ? "暂停动态效果" : "开启动效";
    toggle.querySelector(".motion-toggle-label").textContent = enabled ? "动效开启" : "动效暂停";
    if (!enabled) {
      finishClosing();
      for (const animation of running) animation.cancel();
      running.clear();
      for (const node of pending) {
        node.classList.remove("reveal-pending");
        revealObserver?.unobserve(node);
      }
      pending.clear();
      for (const record of counters.values()) finishCount(record);
      resetCard();
      cancelAnimationFrame(networkFrame);
      networkFrame = 0;
      context?.clearRect(0,0,width,height);
    } else {
      boot();
      resizeNetwork();
      scheduleRefresh();
    }
    moveMarker();
    updateScroll();
  }
  toggle.addEventListener("click", () => {
    preference = enabled ? "off" : "on";
    try { localStorage.setItem(storageKey, preference); } catch {}
    applyPreference();
  });
  reduced.addEventListener("change", applyPreference);
  document.addEventListener("visibilitychange", () => {
    root.toggleAttribute("data-tab-hidden", document.hidden);
    if (document.hidden) {
      cancelAnimationFrame(networkFrame);
      networkFrame = 0;
      for (const animation of running) if (animation.playState === "running") animation.pause();
    } else {
      for (const animation of running) if (animation.playState === "paused") animation.play();
      startNetwork();
    }
  });
  applyPreference();
  categoryHeight = document.querySelector(".categories").getBoundingClientRect().height;
})();
