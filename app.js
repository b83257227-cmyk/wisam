(function () {
  "use strict";

  const ICONS = {
    bolt: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon></svg>',
    shield: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path><path d="m9 12 2 2 4-4"></path></svg>',
    layers: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 2 7 12 12 22 7 12 2"></polygon><polyline points="2 17 12 22 22 17"></polyline><polyline points="2 12 12 17 22 12"></polyline></svg>',
    sync: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"></path><path d="M3 3v5h5"></path><path d="M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16"></path><path d="M16 16h5v5"></path></svg>',
    bell: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"></path><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"></path></svg>',
    sparkles: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3L12 3Z"></path></svg>'
  };

  function phoneNav(active) {
    return `
      <div class="mk-nav" aria-hidden="true">
        <div class="mk-nav-item${active === "home" ? " active" : ""}">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5.5v-6h-5v6H4a1 1 0 0 1-1-1z"/></svg>
          <span>الرئيسية</span>
        </div>
        <div class="mk-nav-item${active === "stats" ? " active" : ""}">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/></svg>
          <span>الأداء</span>
        </div>
        <div class="mk-nav-item${active === "spaces" ? " active" : ""}">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg>
          <span>المساحات</span>
        </div>
        <div class="mk-nav-item">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="8" r="4"/><path d="M4 20a8 8 0 0 1 16 0"/></svg>
          <span>حسابي</span>
        </div>
      </div>`;
  }

  function statusBar() {
    return `<div class="mk-status" aria-hidden="true"><span>9:41</span><span>5G • 100%</span></div>`;
  }

  function buildMockup(type, appName) {
    const initial = (appName || "و").trim().charAt(0) || "و";
    const safeName = escapeHtml(appName || "وِسام");

    if (type === "mockup-analytics") {
      return `
        <div class="mk">
          ${statusBar()}
          <div class="mk-head">
            <div>
              <span class="mk-greet-sub">تحليل الأداء</span>
              <span class="mk-greet-title">مؤشرات الإنجاز</span>
            </div>
            <div class="mk-seg"><span class="on">أسبوع</span><span>شهر</span></div>
          </div>
          <div class="mk-chart-card">
            <svg viewBox="0 0 240 112" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
              <defs>
                <linearGradient id="mkGoldFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stop-color="currentColor" stop-opacity="0.32"/>
                  <stop offset="100%" stop-color="currentColor" stop-opacity="0"/>
                </linearGradient>
              </defs>
              <g style="color: var(--accent)">
                <line x1="8" y1="24" x2="232" y2="24" stroke="rgba(255,255,255,0.06)" stroke-dasharray="3 3"/>
                <line x1="8" y1="56" x2="232" y2="56" stroke="rgba(255,255,255,0.06)" stroke-dasharray="3 3"/>
                <line x1="8" y1="88" x2="232" y2="88" stroke="rgba(255,255,255,0.08)"/>
                <path d="M12 78 C46 72, 60 44, 92 50 C124 56, 138 26, 170 30 C196 34, 212 14, 228 16 L228 96 L12 96 Z" fill="url(#mkGoldFill)"/>
                <path d="M12 78 C46 72, 60 44, 92 50 C124 56, 138 26, 170 30 C196 34, 212 14, 228 16" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/>
                <circle cx="92" cy="50" r="3.5" fill="#11100D" stroke="currentColor" stroke-width="2"/>
                <circle cx="170" cy="30" r="3.5" fill="#11100D" stroke="currentColor" stroke-width="2"/>
                <circle cx="228" cy="16" r="4.5" fill="currentColor"/>
              </g>
            </svg>
          </div>
          <div class="mk-stat-pair">
            <div class="mk-stat-mini">
              <div class="mk-card-label">جلسات التركيز</div>
              <div class="mk-stat-num">248</div>
              <div class="mk-stat-delta">+14% هذا الأسبوع</div>
            </div>
            <div class="mk-stat-mini">
              <div class="mk-card-label">معدل الالتزام</div>
              <div class="mk-stat-num">96%</div>
              <div class="mk-stat-delta">أعلى مستوى</div>
            </div>
          </div>
          <div class="mk-section-lbl"><span>أحدث الإنجازات</span><em>عرض الكل</em></div>
          <div class="mk-list">
            <div class="mk-row"><span class="mk-check">✓</span><div class="mk-row-text"><span class="mk-row-title">إغلاق خطة الربع الأول</span><span class="mk-row-meta">منذ ساعتين • مكتمل</span></div></div>
            <div class="mk-row"><span class="mk-check">✓</span><div class="mk-row-text"><span class="mk-row-title">مراجعة مؤشرات النمو</span><span class="mk-row-meta">اليوم • ١٠:٣٠ صباحاً</span></div></div>
            <div class="mk-row"><span class="mk-check">✓</span><div class="mk-row-text"><span class="mk-row-title">تحديث التقرير التنفيذي</span><span class="mk-row-meta">أمس • معتمد</span></div></div>
          </div>
          ${phoneNav("stats")}
        </div>`;
    }

    if (type === "mockup-spaces") {
      return `
        <div class="mk">
          ${statusBar()}
          <div class="mk-head">
            <div>
              <span class="mk-greet-sub">تنظيم شخصي</span>
              <span class="mk-greet-title">المساحات المختارة</span>
            </div>
            <div class="mk-avatar">${escapeHtml(initial)}</div>
          </div>
          <div class="mk-search">
            <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>
            <span>ابحث في المشاريع والأفكار...</span>
          </div>
          <div class="mk-pills">
            <span class="on">الكل</span>
            <span>المشاريع</span>
            <span>الأفكار</span>
            <span>الأرشيف</span>
          </div>
          <div class="mk-featured">
            <span class="mk-featured-kicker">مجموعة مميزة</span>
            <span class="mk-featured-title">مساحة الإطلاق الرسمي</span>
            <span class="mk-featured-sub">٦ ملفات • آخر تحديث اليوم</span>
          </div>
          <div class="mk-mini-grid">
            <div class="mk-mini-card">
              <div class="mk-mini-dot">✦</div>
              <div><strong>مذكرة الصباح</strong><span>أهداف الأسبوع</span></div>
            </div>
            <div class="mk-mini-card">
              <div class="mk-mini-dot">◈</div>
              <div><strong>خطة التوسّع</strong><span>الربع القادم</span></div>
            </div>
            <div class="mk-mini-card">
              <div class="mk-mini-dot">◎</div>
              <div><strong>الهوية البصرية</strong><span>الألوان والخطوط</span></div>
            </div>
            <div class="mk-mini-card">
              <div class="mk-mini-dot">◇</div>
              <div><strong>ملاحظات العملاء</strong><span>١٢ عنصراً</span></div>
            </div>
          </div>
          ${phoneNav("spaces")}
        </div>`;
    }

    // Default: mockup-home
    return `
      <div class="mk">
        ${statusBar()}
        <div class="mk-head">
          <div style="display:flex;align-items:center;gap:9px">
            <div class="mk-avatar">${escapeHtml(initial)}</div>
            <div>
              <span class="mk-greet-sub">${safeName} • صباح الخير</span>
              <span class="mk-greet-title">أولويات اليوم</span>
            </div>
          </div>
          <div class="mk-bell">
            <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/></svg>
          </div>
        </div>
        <div class="mk-hero-card">
          <div class="mk-hero-top">
            <span class="mk-card-label">نسبة الإنجاز اليومي</span>
            <span class="mk-pct">88%</span>
          </div>
          <div class="mk-hero-sub">١٤ من ١٦ أولوية مكتملة بنجاح</div>
          <div class="mk-bar-track"><div class="mk-bar-fill"></div></div>
          <div class="mk-hero-foot">متبقي أولويتان فقط لإتمام يومك</div>
        </div>
        <div class="mk-section-lbl"><span>قائمة التركيز</span><em>٤ مكتملة</em></div>
        <div class="mk-list">
          <div class="mk-row"><span class="mk-check">✓</span><div class="mk-row-text"><span class="mk-row-title">مراجعة خطة الإطلاق</span><span class="mk-row-meta">٠٩:٣٠ صباحاً • أولوية قصوى</span></div></div>
          <div class="mk-row"><span class="mk-check">✓</span><div class="mk-row-text"><span class="mk-row-title">اعتماد النسخة النهائية</span><span class="mk-row-meta">١١:١٥ صباحاً • التصميم</span></div></div>
          <div class="mk-row"><span class="mk-check">✓</span><div class="mk-row-text"><span class="mk-row-title">اجتماع الفريق التنفيذي</span><span class="mk-row-meta">٠٢:٠٠ ظهراً • تم الإنجاز</span></div></div>
          <div class="mk-row"><span class="mk-check pending">•</span><div class="mk-row-text"><span class="mk-row-title">ملخص الأداء الأسبوعي</span><span class="mk-row-meta">٠٥:٠٠ مساءً • قيد التنفيذ</span></div></div>
        </div>
        ${phoneNav("home")}
      </div>`;
  }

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
    showToast._t = setTimeout(() => el.classList.remove("show"), 2700);
  }

  function applyAccent(color) {
    document.documentElement.style.setProperty("--accent", color || "#C9A45C");
  }

  function renderQr(containerId, targetUrl) {
    const box = $(containerId);
    if (!box) return;
    if (typeof window.qrcode !== "function") {
      box.innerHTML = '<span style="font-size:11px;color:#64748B">QR</span>';
      return;
    }
    try {
      const qr = window.qrcode(0, "M");
      qr.addData(targetUrl);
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

  function renderShotContent(s) {
    if (s && s.src) {
      return `<img src="${escapeHtml(s.src)}" alt="${escapeHtml(s.title)}" style="width:100%;height:100%;object-fit:cover" />`;
    }
    return buildMockup((s && s.type) || "mockup-home", cfg.name);
  }

  function renderPage() {
    document.title = `${cfg.name} (${cfg.englishName || "Wisam"}) — الصفحة الرسمية للتحميل`;
    applyAccent(cfg.accentColor || "#C9A45C");

    // Brand & Hero
    $("nav-name").textContent = cfg.name;
    $("nav-en").textContent = (cfg.englishName || "WISAM").toUpperCase();
    $("nav-icon").src = cfg.icon;
    $("hero-icon").src = cfg.icon;
    $("hero-category").textContent = cfg.category;
    $("hero-dev").textContent = cfg.developer;
    $("hero-title").textContent = cfg.name;
    $("hero-wordmark").textContent = (cfg.englishName || "WISAM").toUpperCase();
    $("hero-tagline").textContent = cfg.tagline;
    $("hero-desc").textContent = cfg.description;

    const hasDirectApk = Boolean(cfg.apkUrl && /^https?:\/\//.test(cfg.apkUrl) && !cfg.isDemoApkLink);
    const isComingSoon = Boolean(cfg.apkComingSoon && !hasDirectApk);

    $("hero-btn-label").textContent = hasDirectApk
      ? "تحميل للأندرويد (APK)"
      : isComingSoon
        ? "قريباً — الإصدار التأسيسي"
        : "تحميل للأندرويد (APK)";
    $("hero-btn-meta").textContent = `الإصدار ${cfg.version} • ${cfg.fileSize}`;

    [$("hero-apk-btn"), $("panel-apk-btn")].forEach((btn) => {
      btn.href = hasDirectApk ? cfg.apkUrl : "#download-section";
      if (hasDirectApk) {
        btn.setAttribute("download", "");
        btn.setAttribute("rel", "noopener");
      } else {
        btn.removeAttribute("download");
      }
    });

    $("panel-apk-btn").lastChild.textContent = hasDirectApk
      ? " تحميل ملف APK الرسمي الآن"
      : isComingSoon
        ? " ملف APK قيد التجهيز للنشر"
        : " تحميل ملف APK الرسمي الآن";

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

    // Hero phone mockup
    const primaryShot = (cfg.screenshots && cfg.screenshots[0]) || { type: "mockup-home" };
    $("hero-screen-slot").innerHTML = renderShotContent(primaryShot);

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

    // Screenshots Gallery
    $("screenshots-grid").innerHTML = (cfg.screenshots || [])
      .map(
        (s, idx) => `
      <figure class="shot-card reveal" data-shot-index="${idx}" tabindex="0" role="button" aria-label="عرض شاشة ${escapeHtml(s.title)}">
        <div class="shot-img-wrap">
          <div class="shot-screen-slot">${renderShotContent(s)}</div>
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
    document.querySelectorAll("[data-shot-index]").forEach((card) => {
      const open = () => {
        const s = cfg.screenshots[Number(card.dataset.shotIndex)];
        if (!s) return;
        $("lightbox-slot").innerHTML = renderShotContent(s);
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
      { threshold: 0.1 }
    );
    items.forEach((el) => io.observe(el));
    isLiveUpdate = true;
  }

  // Theme toggle (defaults to luxury dark obsidian)
  function initTheme() {
    const saved = localStorage.getItem("wisam_site_theme");
    setTheme(saved || "dark");
    $("theme-toggle-btn").addEventListener("click", () => {
      const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
      setTheme(next);
      localStorage.setItem("wisam_site_theme", next);
    });
  }

  function setTheme(theme) {
    document.documentElement.dataset.theme = theme;
    const isDark = theme === "dark";
    $("theme-icon-moon").style.display = isDark ? "none" : "block";
    $("theme-icon-sun").style.display = isDark ? "block" : "none";
  }

  // Lightbox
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

  // Copy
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

  // APK button feedback
  [$("hero-apk-btn"), $("panel-apk-btn")].forEach((btn) => {
    btn.addEventListener("click", (e) => {
      const hasDirectApk = Boolean(cfg.apkUrl && /^https?:\/\//.test(cfg.apkUrl) && !cfg.isDemoApkLink);
      if (!hasDirectApk && cfg.apkComingSoon) {
        e.preventDefault();
        showToast("الإصدار التأسيسي قيد التجهيز — سيتم تفعيل التحميل فور النشر");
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
    $("cfg-en").value = cfg.englishName || "";
    $("cfg-tagline").value = cfg.tagline;
    $("cfg-desc").value = cfg.description;
    $("cfg-category").value = cfg.category;
    $("cfg-dev").value = cfg.developer;
    $("cfg-version").value = cfg.version;
    $("cfg-size").value = cfg.fileSize;
    $("cfg-android").value = cfg.minAndroid;
    $("cfg-email").value = cfg.email;
    $("cfg-apk").value = cfg.apkUrl || "";
    $("cfg-web").value = cfg.webAppUrl || "";
    updateSwatchState();
  }

  function updateSwatchState() {
    document.querySelectorAll(".swatch").forEach((sw) => {
      sw.classList.toggle("active", sw.dataset.color.toLowerCase() === (cfg.accentColor || "").toLowerCase());
    });
  }

  [
    ["cfg-name", "name"],
    ["cfg-en", "englishName"],
    ["cfg-tagline", "tagline"],
    ["cfg-desc", "description"],
    ["cfg-category", "category"],
    ["cfg-dev", "developer"],
    ["cfg-version", "version"],
    ["cfg-size", "fileSize"],
    ["cfg-android", "minAndroid"],
    ["cfg-email", "email"],
    ["cfg-web", "webAppUrl"]
  ].forEach(([id, key]) => {
    $(id).addEventListener("input", (e) => {
      cfg[key] = e.target.value;
      renderPage();
    });
  });

  $("cfg-apk").addEventListener("input", (e) => {
    const val = e.target.value.trim();
    cfg.apkUrl = val;
    cfg.isDemoApkLink = false;
    cfg.apkComingSoon = !val;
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
    showToast("تمت إعادة إعدادات وِسام الافتراضية");
  });

  $("download-config-btn").addEventListener("click", () => {
    const content = `/**\n * إعدادات التطبيق — تم إنشاؤها من لوحة التخصيص\n */\nwindow.APP_CONFIG = ${JSON.stringify(cfg, null, 2)};\n`;
    const blob = new Blob([content], { type: "application/javascript;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "config.js";
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    showToast("تم تحميل config.js بنجاح ✓");
  });

  initTheme();
  renderPage();
})();
