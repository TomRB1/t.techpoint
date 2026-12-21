(() => {
  "use strict";
  const S = window.SITE;
  if (!S) return;

  const $ = (s) => document.querySelector(s);
  const esc = (v) => String(v == null ? "" : v).replace(/[&<>"']/g, (c) => (
    { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]
  ));
  const wa = (msg) => "https://wa.me/" + S.whatsappNumber + "?text=" + encodeURIComponent(msg);

  const ICONS = {
    pc: '<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/>',
    console: '<path d="M4.5 16.5 6.4 9a3 3 0 0 1 2.9-2.2h5.4A3 3 0 0 1 17.6 9l1.9 7.5a2 2 0 0 1-3.4 1.8L14 16h-4l-2.1 2.3a2 2 0 0 1-3.4-1.8z"/><path d="M7.5 11h3M9 9.5v3"/><circle cx="15" cy="10.5" r=".7"/><circle cx="16.8" cy="12.3" r=".7"/>',
    tool: '<path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.4 2.4-2.6-.6-.6-2.6z"/>',
    wa: '<path d="M21 12a9 9 0 0 1-13.3 7.9L3 21l1.2-4.5A9 9 0 1 1 21 12z"/><path d="M9 9.5c0 3 2.5 5.5 5.5 5.5l1-1.5-2-1-1 .8a4 4 0 0 1-1.8-1.8l.8-1-1-2z"/>',
    camera: '<path d="M4 8h3l2-2h6l2 2h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>',
    menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
    close: '<path d="M6 6l12 12M18 6 6 18"/>'
  };
  const icon = (n) => '<svg class="i" viewBox="0 0 24 24" aria-hidden="true" focusable="false">' + (ICONS[n] || ICONS.tool) + "</svg>";

  const waBtn = (msg) =>
    '<a class="btn" href="' + esc(wa(msg)) + '" target="_blank" rel="noopener noreferrer">' +
    icon("wa") + "Consultar por WhatsApp" + '<span class="sr"> (se abre en una pestaña nueva)</span></a>';

  /* Hero */
  $("#heroCta").innerHTML = waBtn(S.heroMessage);
  $("#gallery").innerHTML = S.gallery.map((g, i) => g.src
    ? '<figure class="shot"><img src="' + esc(g.src) + '" alt="' + esc(g.alt) + '" loading="' + (i === 0 ? "eager" : "lazy") + '" decoding="async">' +
      (g.caption ? "<figcaption>" + esc(g.caption) + "</figcaption>" : "") + "</figure>"
    : '<figure class="shot ph">' + icon("camera") + "<strong>Sin foto todavia!</strong><span></span></figure>"
  ).join("");

  /* Secciones de servicios */
  $("#sections").innerHTML = S.sections.map((s, i) =>
    '<section class="sec' + (i % 2 === 0 ? " alt" : "") + '" id="' + esc(s.id) + '" aria-labelledby="' + esc(s.id) + '-t">' +
      '<span class="wm" aria-hidden="true">' + esc(s.tag || s.nav) + "</span>" +
      '<div class="wrap reveal">' +
        '<div class="chip">' + icon(s.icon) + "</div>" +
        '<h2 id="' + esc(s.id) + '-t">' + esc(s.title) + "</h2>" +
        '<p class="desc">' + esc(s.description) + "</p>" +
        '<ul class="cards">' + s.services.map((v) =>
          '<li class="card' + (v.placeholder ? " ph" : "") + '">' + icon(v.icon) +
          "<h3>" + esc(v.title) + "</h3><p>" + esc(v.description) + "</p>" +
          (v.price ? '<p class="price">' + esc(v.price) + "</p>" : "") +
          (v.placeholder ? '<span class="tag">Ejemplo editable</span>' : "") + "</li>"
        ).join("") + "</ul>" +
        waBtn(s.message) +
      "</div></section>"
  ).join("");

  /* Navegación y footer */
  const links = [{ id: "home", label: "Home" }].concat(S.sections.map((s) => ({ id: s.id, label: s.nav })));
  const linksHtml = links.map((l) => '<li><a href="#' + esc(l.id) + '">' + esc(l.label) + "</a></li>").join("");
  $("#navList").innerHTML = linksHtml;
  $("#footLinks").innerHTML = linksHtml;
  $("#year").textContent = new Date().getFullYear();
  if (S.instagramUrl) {
    $("#social").innerHTML = '<h2 class="fh">Redes</h2><ul><li><a href="' + esc(S.instagramUrl) +
      '" target="_blank" rel="noopener noreferrer">Instagram<span class="sr"> (se abre en una pestaña nueva)</span></a></li></ul>';
  }

  /* Menú móvil */
  const nav = $("#nav"), burger = $("#burger");
  const setMenu = (open) => {
    nav.classList.toggle("open", open);
    burger.setAttribute("aria-expanded", String(open));
    burger.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");
    burger.innerHTML = icon(open ? "close" : "menu");
  };
  setMenu(false);
  burger.addEventListener("click", () => setMenu(!nav.classList.contains("open")));
  nav.addEventListener("click", (e) => { if (e.target.closest("a")) setMenu(false); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") setMenu(false); });

  /* Sección activa y aparición al hacer scroll */
  if ("IntersectionObserver" in window) {
    const navAs = Array.prototype.slice.call(document.querySelectorAll("#navList a"));
    const spy = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        navAs.forEach((a) => {
          if (a.hash === "#" + en.target.id) a.setAttribute("aria-current", "true");
          else a.removeAttribute("aria-current");
        });
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    links.forEach((l) => { const el = document.getElementById(l.id); if (el) spy.observe(el); });

    document.documentElement.classList.add("js");
    const rev = new IntersectionObserver((entries, o) => {
      entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("in"); o.unobserve(en.target); } });
    }, { threshold: 0.1 });
    document.querySelectorAll(".reveal").forEach((n) => rev.observe(n));
  }

  if (/^5490+$/.test(S.whatsappNumber)) {
    console.warn("[t.techpoint] Falta configurar whatsappNumber en js/config.js");
  }
})();
