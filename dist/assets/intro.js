"use strict";

(() => {
  const root = document.documentElement;
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const home = !location.hash || location.hash === "#catalog";
  root.dataset.intro = "pending";
  if (home && "scrollRestoration" in history) history.scrollRestoration = "manual";
  const fallback = setTimeout(() => {
    if (root.dataset.intro === "pending") delete root.dataset.intro;
  }, 7000);

  function initialize() {
    clearTimeout(fallback);
    const intro = document.getElementById("campus-intro");
    const replay = document.getElementById("intro-replay");
    if (!intro || typeof intro.showModal !== "function") { delete root.dataset.intro; return; }
    let automatic;
    let previousFocus;
    let active = false;

    function hasMotion() {
      return !reduced.matches && root.dataset.motion !== "off";
    }

    function finish() {
      if (!active) return;
      active = false;
      clearTimeout(automatic);
      document.dispatchEvent(new CustomEvent("api:intro-prepare"));
      if (intro.open) intro.close();
      intro.hidden = true;
      intro.classList.remove("is-animated","is-static");
      delete root.dataset.intro;
      document.dispatchEvent(new CustomEvent("api:intro-end"));
      if (!document.querySelector("dialog[open]")) {
        const visiblePreviousFocus = previousFocus?.isConnected && previousFocus.getClientRects().length && getComputedStyle(previousFocus).visibility !== "hidden";
        const target = visiblePreviousFocus ? previousFocus : document.getElementById("main-content");
        target?.focus({ preventScroll: true });
      }
      previousFocus = null;
    }

    function play(trigger) {
      if (intro.open || document.querySelector("dialog[open]")) {
        if (root.dataset.intro === "pending") delete root.dataset.intro;
        return;
      }
      previousFocus = trigger || null;
      intro.hidden = false;
      intro.classList.remove("is-animated","is-static");
      intro.classList.add(hasMotion() ? "is-animated" : "is-static");
      try { intro.showModal(); }
      catch { intro.hidden = true; delete root.dataset.intro; return; }
      active = true;
      root.dataset.intro = "playing";
      document.dispatchEvent(new CustomEvent("api:intro-start"));
      if (!trigger && home) window.scrollTo({ top: 0, behavior: "instant" });
      automatic = setTimeout(finish, hasMotion() ? 4500 : 1200);
    }

    intro.querySelector("#intro-skip").addEventListener("click", finish);
    intro.querySelector("#intro-enter").addEventListener("click", finish);
    intro.addEventListener("cancel", event => { event.preventDefault(); finish(); });
    replay.hidden = false;
    replay.addEventListener("click", () => play(replay));
    reduced.addEventListener("change", () => { if (intro.open && reduced.matches) finish(); });
    addEventListener("hashchange", () => {
      if (intro.open && location.hash && location.hash !== "#catalog") finish();
    });
    play();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", initialize, { once: true });
  else initialize();
})();
