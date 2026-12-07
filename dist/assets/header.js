"use strict";

(() => {
  const header = document.getElementById("site-header");
  const button = document.getElementById("header-menu");
  const panel = document.getElementById("header-panel");
  const mobile = matchMedia("(max-width: 1024px)");
  const announce = () => document.dispatchEvent(new CustomEvent("api:header"));
  let open = false;
  if (document.body.dataset.view !== "catalog" || scrollY >= 40) {
    header.classList.remove("is-overlay");
    header.classList.add("is-stuck");
  }

  function setMenu(next, restoreFocus = false) {
    open = next && mobile.matches;
    header.classList.toggle("is-menu-open", open);
    button.setAttribute("aria-expanded", String(open));
    button.setAttribute("aria-label", open ? "关闭导航菜单" : "展开导航菜单");
    if (open) {
      header.classList.remove("is-overlay");
      header.classList.add("is-stuck");
    }
    announce();
    if (!open && restoreFocus) button.focus({ preventScroll: true });
  }

  button.addEventListener("click", () => setMenu(!open));
  document.getElementById("header-backdrop").addEventListener("click", () => setMenu(false, true));
  document.getElementById("header-search").addEventListener("click", () => {
    setMenu(false);
    document.dispatchEvent(new CustomEvent("api:focus-search"));
  });
  panel.addEventListener("click", event => { if (event.target.closest("a")) setMenu(false); });
  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && open && !document.querySelector("dialog[open]")) {
      event.preventDefault();
      setMenu(false, true);
    }
  });
  document.addEventListener("focusin", event => {
    if (open && !header.contains(event.target) && !document.querySelector("dialog[open]")) setMenu(false);
  });
  document.addEventListener("api:route", () => setMenu(false));
  document.addEventListener("api:intro-start", () => setMenu(false));
  mobile.addEventListener("change", () => setMenu(false));
})();
