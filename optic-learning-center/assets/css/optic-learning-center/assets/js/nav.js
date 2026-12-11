/* Header bersama: logo lensa, navigasi responsif, dan penanda halaman aktif. */
(function () {
    "use strict";
  
    var script = document.currentScript;
    if (!script || !script.src) return;
  
    // Menghitung root proyek dari lokasi assets/js/nav.js.
    var root = new URL("../../", script.src);
    var rootPath = root.pathname.replace(/\/+$/, "") + "/";
    var currentPath = window.location.pathname;
  
    var items = [
      { label: "Beranda", path: "" },
      { label: "Modul", path: "modul/" },
      { label: "Latihan", path: "latihan/" },
      { label: "Simulasi", path: "simulasi/" },
      { label: "Admin", path: "admin/importer-katalog.html" }
    ];
  
    var relativePath = currentPath.indexOf(rootPath) === 0
      ? currentPath.slice(rootPath.length)
      : currentPath.replace(/^\/+/, "");
  
    relativePath = relativePath.replace(/\/+$/, "");
    if (relativePath === "index.html") relativePath = "";
  
    var header = document.createElement("header");
    header.className = "site-header";
  
    var brand = document.createElement("a");
    brand.className = "brand";
    brand.href = root.href;
    brand.setAttribute("aria-label", "Optic Learning Center, beranda");
    brand.innerHTML =
      '<span class="lens-logo" aria-hidden="true">' +
        '<span class="lens-logo-eye lens-logo-eye-left"></span>' +
        '<span class="lens-logo-eye lens-logo-eye-right"></span>' +
      '</span>' +
      '<span class="brand-copy">' +
        '<strong>Optic Learning Center</strong>' +
        '<small>Belajar optik dengan yakin</small>' +
      '</span>';
  
    var toggle = document.createElement("button");
    toggle.className = "menu-toggle";
    toggle.type = "button";
    toggle.setAttribute("aria-label", "Buka navigasi");
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-controls", "main-nav");
    toggle.innerHTML = "<span></span><span></span><span></span>";
  
    var nav = document.createElement("nav");
    nav.className = "site-nav";
    nav.id = "main-nav";
    nav.setAttribute("aria-label", "Navigasi utama");
  
    items.forEach(function (item) {
      var link = document.createElement("a");
      var targetPath = item.path.replace(/\/+$/, "");
      var isActive = item.path
        ? relativePath === targetPath || relativePath.indexOf(targetPath + "/") === 0
        : relativePath === "";
  
      link.href = new URL(item.path, root).href;
      link.className = "site-nav-link" + (isActive ? " on" : "");
      link.textContent = item.label;
  
      if (isActive) link.setAttribute("aria-current", "page");
      nav.appendChild(link);
    });
  
    header.appendChild(brand);
    header.appendChild(toggle);
    header.appendChild(nav);
  
    var stylesheet = document.createElement("link");
    stylesheet.rel = "stylesheet";
    stylesheet.href = new URL("assets/css/site.css", root).href;
    document.head.appendChild(stylesheet);
  
    document.body.insertBefore(header, document.body.firstChild);
  
    function closeMenu() {
      nav.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
      toggle.setAttribute("aria-label", "Buka navigasi");
    }
  
    toggle.addEventListener("click", function () {
      var isOpen = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(isOpen));
      toggle.setAttribute(
        "aria-label",
        isOpen ? "Tutup navigasi" : "Buka navigasi"
      );
    });
  
    nav.addEventListener("click", function (event) {
      if (event.target.closest("a")) closeMenu();
    });
  
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") {
        closeMenu();
        toggle.focus();
      }
    });
  
    window.addEventListener("resize", function () {
      if (window.innerWidth > 640) closeMenu();
    });
  })();