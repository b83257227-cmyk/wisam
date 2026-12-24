(function () {
  "use strict";

  const ICONS = {
    bolt: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon></svg>',
    shield: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path><path d="m9 12 2 2 4-4"></path></svg>',
    layers: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 2 7 12 12 22 7 12 2"></polygon><polyline points="2 17 12 22 22 17"></polyline><polyline points="2 12 12 17 22 12"></polyline></svg>',
    sync: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"></path><path d="M3 3v5h5"></path><path d="M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16"></path><path d="M16 16h5v5"></path></svg>',
    bell: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"></path><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"></path></svg>',
    sparkles: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3L12 3Z"></path></svg>'
  };

  const baseConfig = structuredClone(window.APP_CONFIG || {});
  let cfg = structuredClone(baseConfig);
  let isLiveUpdate = false;

  function $(id) {
    return document.getElementById(id);
  }

  function showToast(msg) {
    const el = $("toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => el.classList.remove("show"), 2600);
  }

  function applyAccent(color) {
    document.documentElement.style.setProperty("--accent", color || "#0F766E");
  }

  function renderQr(containerId, targetUrl) {
    const box = $(containerId);
    if (!box) return;
    if (typeof window.qrcode !== "function") {
      box.innerHTML = '<span style="font-size:11px;color:#64748B">QR</span>';
      return;
    }
    const url =
      targetUrl && targetUrl.startsWith("http")
        ? targetUrl
        : window.location.href && window.location.href.startsWith("http")
          ? window.location.href
          : "https://example.com/app.apk";
    try {
      const qr = window.qrcode(0, "M");
      qr.addData(url);
      qr.make();
      box.innerHTML = qr.createSvgTag({ scalable: true, margin: 1 });
    } catch (_) {
      box.innerHTML = "";
    }
  }

  function escapeHtml(str) {
    return String(str || "").replace(/[&<>"']/g, (ch) => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    }[ch]));
  }

  function renderPage() {
    document.title = `تحميل ${cfg.name} — الصفحة الرسمية`;
    applyAccent(cfg.accentColor || "#0F766E");

    // Brand & Hero
    $("nav-name").textContent = cfg.name;
    $("nav-icon").src = cfg.icon;
    $("hero-icon").src = cfg.icon;
    $("hero-category").textContent = cfg.category;
    $("hero-dev").textContent = cfg.developer;
    $("hero-title").textContent = cfg.name;
    $("hero-tagline").textContent = cfg.tagline;
    $("hero-desc").textContent = cfg.description;
    $("hero-btn-meta").textContent = `الإصدار ${cfg.version} • ${cfg.fileSize}`;

    const hasDirectApk = Boolean(cfg.apkUrl && /^https?:\/\//.test(cfg.apkUrl) && !cfg.isDemoApkLink);
    const isComingSoon = Boolean(cfg.apkComingSoon && !hasDirectApk);

    const heroBtnLabel = $("hero-btn-label");
    if (heroBtnLabel) {
      heroBtnLabel.textContent = hasDirectApk ? "تحميل للأندرويد (APK)" : isComingSoon ? "قريباً — الإصدار الأول" : "تحميل للأندرويد (APK)";
    }
    $("hero-btn-meta").textContent = `الإصدار ${cfg.version} • ${cfg.fileSize}`;

    [$("hero-apk-btn"), $("panel-apk-btn")].forEach((btn) => {
      if (!btn) return;
      btn.href = hasDirectApk ? cfg.apkUrl : "#download-section";
      if (hasDirectApk) {
        btn.setAttribute("download", "");
        btn.setAttribute("rel", "noopener");
      } else {
        btn.removeAttribute("download");
      }
    });

    if ($("panel-apk-btn")) {
      $("panel-apk-btn").lastChild.textContent = hasDirectApk
        ? " تحميل ملف APK الآن"
        : isComingSoon
          ? " ملف APK قيد التجهيز للنشر"
          : " تحميل ملف APK الآن";
    }

    const webBtn = $("hero-web-btn");
    if (cfg.webAppUrl && cfg.webAppUrl.trim()) {
      webBtn.href = cfg.webAppUrl.trim();
      webBtn.style.display = "inline-flex";
    } else {
      webBtn.style.display = "none";
    }

    const iosBtn = $("panel-ios-btn");
    if (cfg.iosUrl && cfg.iosUrl.trim()) {
      iosBtn.href = cfg.iosUrl.trim();
      iosBtn.style.display = "inline-flex";
    } else {
      iosBtn.style.display = "none";
    }

    $("meta-version").textContent = `v${cfg.version}`;
    $("meta-size").textContent = cfg.fileSize;
    $("meta-android").textContent = cfg.minAndroid.replace(/\s*أو أحدث/, "+");
    $("meta-price").textContent = cfg.priceLabel || "مجاني";

    $("demo-banner").style.display = isComingSoon ? "flex" : "none";

    // Download Panel
    $("panel-icon").src = cfg.icon;
    $("panel-name").textContent = cfg.name;
    $("spec-version").textContent = cfg.version;
    $("spec-date").textContent = cfg.releaseDate;
    $("spec-size").textContent = cfg.fileSize;
    $("spec-android").textContent = `Android ${cfg.minAndroid}`;
    $("spec-package").textContent = cfg.packageName;

    if (cfg.sha256 && cfg.sha256.trim()) {
      $("hash-box").style.display = "flex";
      $("hash-value").textContent = cfg.sha256.trim();
    } else {
      $("hash-box").style.display = "none";
    }

    // Hero primary screen
    if (cfg.screenshots && cfg.screenshots.length > 0) {
      $("hero-screen").src = cfg.screenshots[0].src;
    }

    // QR codes
    const qrTarget = hasDirectApk
      ? cfg.apkUrl
      : window.location.href.startsWith("http")
        ? window.location.href
        : "https://b83257227-cmyk.github.io/app-download-site/";
    renderQr("hero-qr", qrTarget);
    renderQr("panel-qr", qrTarget);

    // Features
    $("features-grid").innerHTML = (cfg.features || [])
      .map(
        (f) => `
      <article class="feature-card reveal">
        <div class="feature-icon" aria-hidden="true">${ICONS[f.icon] || ICONS.sparkles}</div>
        <h3>${escapeHtml(f.title)}</h3>
        <p>${escapeHtml(f.text)}</p>
      </article>`
      )
      .join("");

    // Screenshots
    $("screenshots-grid").innerHTML = (cfg.screenshots || [])
      .map(
        (s, idx) => `
      <figure class="shot-card reveal" data-shot-index="${idx}" tabindex="0" role="button" aria-label="تكبير صورة ${escapeHtml(s.title)}">
        <div class="shot-img-wrap">
          <img src="${escapeHtml(s.src)}" alt="${escapeHtml(s.title)}" loading="lazy" />
        </div>
        <figcaption class="shot-caption">
          <strong>${escapeHtml(s.title)}</strong>
          <span>${escapeHtml(s.caption)}</span>
        </figcaption>
      </figure>`
      )
      .join("");

    // Changelog
    $("changelog-list").innerHTML = (cfg.changelog || [])
      .map(
        (r) => `
      <article class="release-card reveal">
        <div class="release-head">
          <span class="release-ver">v${escapeHtml(r.version)}</span>
          ${r.badge ? `<span class="release-badge">${escapeHtml(r.badge)}</span>` : ""}
          <span class="release-date">${escapeHtml(r.date)}</span>
        </div>
        <ul class="release-notes">
          ${(r.notes || []).map((n) => `<li>${escapeHtml(n)}</li>`).join("")}
        </ul>
      </article>`
      )
      .join("");

    // FAQ
    $("faq-list").innerHTML = (cfg.faqs || [])
      .map(
        (item, idx) => `
      <div class="faq-item${idx === 0 ? " open" : ""}">
        <button class="faq-q" type="button" aria-expanded="${idx === 0 ? "true" : "false"}">
          <span>${escapeHtml(item.q)}</span>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <polyline points="6 9 12 15 18 9"></polyline>
          </svg>
        </button>
        <div class="faq-a">
          <div class="faq-a-inner">${escapeHtml(item.a)}</div>
        </div>
      </div>`
      )
      .join("");

    // Set initial open FAQ height
    document.querySelectorAll(".faq-item.open .faq-a").forEach((el) => {
      el.style.maxHeight = el.scrollHeight + "px";
    });

    // Footer
    $("footer-name").textContent = cfg.name;
    $("footer-year").textContent = String(new Date().getFullYear());
    const footerLink = $("footer-email");
    if (cfg.contactUrl) {
      footerLink.href = cfg.contactUrl;
      footerLink.setAttribute("target", "_blank");
      footerLink.setAttribute("rel", "noopener");
    } else {
      footerLink.href = `mailto:${cfg.email}`;
      footerLink.removeAttribute("target");
      footerLink.removeAttribute("rel");
    }

    bindDynamicEvents();
    observeReveals();
  }

  function bindDynamicEvents() {
    // Screenshots lightbox
    document.querySelectorAll("[data-shot-index]").forEach((card) => {
      const open = () => {
        const s = cfg.screenshots[Number(card.dataset.shotIndex)];
        if (!s) return;
        $("lightbox-img").src = s.src;
        $("lightbox-img").alt = s.title;
        $("lightbox-caption").textContent = `${s.title} — ${s.caption}`;
        $("lightbox").classList.add("open");
      };
      card.addEventListener("click", open);
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          open();
        }
      });
    });

    // FAQ accordion
    document.querySelectorAll(".faq-q").forEach((btn) => {
      btn.addEventListener("click", () => {
        const item = btn.parentElement;
        const answer = item.querySelector(".faq-a");
        const isOpen = item.classList.contains("open");
        item.classList.toggle("open", !isOpen);
        btn.setAttribute("aria-expanded", String(!isOpen));
        answer.style.maxHeight = !isOpen ? answer.scrollHeight + "px" : "0px";
      });
    });
  }

  function observeReveals() {
    const items = document.querySelectorAll(".reveal");
    if (isLiveUpdate || !("IntersectionObserver" in window)) {
      items.forEach((el) => el.classList.add("in"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    items.forEach((el) => io.observe(el));
    isLiveUpdate = true;
  }

  // Theme toggle
  function initTheme() {
    const saved = localStorage.getItem("app_site_theme");
    const theme = saved || (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
    setTheme(theme);
    $("theme-toggle-btn").addEventListener("click", () => {
      const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
      setTheme(next);
      localStorage.setItem("app_site_theme", next);
    });
  }

  function setTheme(theme) {
    document.documentElement.dataset.theme = theme;
    const isDark = theme === "dark";
    $("theme-icon-moon").style.display = isDark ? "none" : "block";
    $("theme-icon-sun").style.display = isDark ? "block" : "none";
  }

  // Lightbox close
  $("lightbox-close").addEventListener("click", () => $("lightbox").classList.remove("open"));
  $("lightbox").addEventListener("click", (e) => {
    if (e.target === $("lightbox")) $("lightbox").classList.remove("open");
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      $("lightbox").classList.remove("open");
      closeDrawer();
    }
  });

  // Copy page link & hash
  $("copy-link-btn").addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      showToast("تم نسخ رابط الصفحة ✓");
    } catch (_) {
      showToast("انسخ الرابط من شريط المتصفح");
    }
  });

  $("copy-hash-btn").addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(cfg.sha256);
      showToast("تم نسخ بصمة SHA-256 ✓");
    } catch (_) {
      showToast("تعذر النسخ التلقائي");
    }
  });

  // Handle pre-release / demo APK click gracefully
  [$("hero-apk-btn"), $("panel-apk-btn")].forEach((btn) => {
    btn.addEventListener("click", (e) => {
      const hasDirectApk = Boolean(cfg.apkUrl && /^https?:\/\//.test(cfg.apkUrl) && !cfg.isDemoApkLink);
      if (!hasDirectApk) {
        if (cfg.apkComingSoon) {
          e.preventDefault();
          showToast("الإصدار الأول قيد التجهيز — سيتم تفعيل التحميل فور النشر");
        } else if (cfg.isDemoApkLink) {
          e.preventDefault();
          openDrawer();
          showToast("أضف رابط ملف الـ APK الحقيقي أولاً من لوحة التخصيص");
        }
      }
    });
  });

  // Customizer Drawer
  function openDrawer() {
    fillDrawer();
    $("customizer-drawer").classList.add("open");
    $("customizer-drawer").setAttribute("aria-hidden", "false");
    $("drawer-backdrop").classList.add("open");
  }

  function closeDrawer() {
    $("customizer-drawer").classList.remove("open");
    $("customizer-drawer").setAttribute("aria-hidden", "true");
    $("drawer-backdrop").classList.remove("open");
  }

  function fillDrawer() {
    $("cfg-name").value = cfg.name;
    $("cfg-tagline").value = cfg.tagline;
    $("cfg-desc").value = cfg.description;
    $("cfg-category").value = cfg.category;
    $("cfg-dev").value = cfg.developer;
    $("cfg-version").value = cfg.version;
    $("cfg-size").value = cfg.fileSize;
    $("cfg-android").value = cfg.minAndroid;
    $("cfg-email").value = cfg.email;
    $("cfg-apk").value = cfg.isDemoApkLink ? "" : cfg.apkUrl;
    $("cfg-web").value = cfg.webAppUrl || "";
    updateSwatchState();
  }

  function updateSwatchState() {
    document.querySelectorAll(".swatch").forEach((sw) => {
      sw.classList.toggle("active", sw.dataset.color.toLowerCase() === (cfg.accentColor || "").toLowerCase());
    });
  }

  const bindings = [
    ["cfg-name", "name"],
    ["cfg-tagline", "tagline"],
    ["cfg-desc", "description"],
    ["cfg-category", "category"],
    ["cfg-dev", "developer"],
    ["cfg-version", "version"],
    ["cfg-size", "fileSize"],
    ["cfg-android", "minAndroid"],
    ["cfg-email", "email"],
    ["cfg-web", "webAppUrl"]
  ];

  bindings.forEach(([id, key]) => {
    $(id).addEventListener("input", (e) => {
      cfg[key] = e.target.value;
      renderPage();
    });
  });

  $("cfg-apk").addEventListener("input", (e) => {
    const val = e.target.value.trim();
    if (val) {
      cfg.apkUrl = val;
      cfg.isDemoApkLink = false;
      cfg.apkComingSoon = false;
    } else {
      cfg.apkUrl = "";
      cfg.isDemoApkLink = false;
      cfg.apkComingSoon = true;
    }
    renderPage();
  });

  document.querySelectorAll(".swatch").forEach((sw) => {
    sw.addEventListener("click", () => {
      cfg.accentColor = sw.dataset.color;
      updateSwatchState();
      renderPage();
    });
  });

  $("open-customizer-btn").addEventListener("click", openDrawer);
  $("close-customizer-btn").addEventListener("click", closeDrawer);
  $("drawer-backdrop").addEventListener("click", closeDrawer);

  $("reset-config-btn").addEventListener("click", () => {
    cfg = structuredClone(baseConfig);
    fillDrawer();
    renderPage();
    showToast("تمت إعادة البيانات الافتراضية");
  });

  $("download-config-btn").addEventListener("click", () => {
    const content = `/**\n * ملف إعدادات التطبيق — تم إنشاؤه من لوحة التخصيص\n */\nwindow.APP_CONFIG = ${JSON.stringify(cfg, null, 2)};\n`;
    const blob = new Blob([content], { type: "application/javascript;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "config.js";
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    showToast("تم تحميل config.js — استبدله داخل مجلد الموقع ✓");
  });

  initTheme();
  renderPage();
})();
