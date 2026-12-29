(function () {
  const root = document.documentElement;
  const themeToggle = document.getElementById("themeToggle");
  const themeIcon = themeToggle ? themeToggle.querySelector(".theme-icon") : null;
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");
  const copyEmailBtn = document.getElementById("copyEmailBtn");
  const yearEl = document.getElementById("year");

  // Set current year in footer
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // Theme initialization
  const savedTheme = localStorage.getItem("rkp-theme");
  const initialTheme = savedTheme === "light" || savedTheme === "dark" ? savedTheme : "dark";
  applyTheme(initialTheme);

  function applyTheme(theme) {
    root.setAttribute("data-theme", theme);
    if (themeIcon) {
      themeIcon.textContent = theme === "dark" ? "☀️" : "🌙";
    }
  }

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const nextTheme = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      applyTheme(nextTheme);
      localStorage.setItem("rkp-theme", nextTheme);
    });
  }

  // Mobile navigation toggle
  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
    });

    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Copy email button
  if (copyEmailBtn) {
    copyEmailBtn.addEventListener("click", async () => {
      const email = copyEmailBtn.getAttribute("data-email") || "";
      if (!email) return;

      try {
        await navigator.clipboard.writeText(email);
        const original = copyEmailBtn.textContent;
        copyEmailBtn.textContent = "Email Copied!";
        setTimeout(() => {
          copyEmailBtn.textContent = original;
        }, 2000);
      } catch {
        window.location.href = `mailto:${email}`;
      }
    });
  }

  // Photo gallery lightbox
  const galleryItems = Array.from(document.querySelectorAll(".gallery-item"));
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxCaption = document.getElementById("lightboxCaption");
  const lightboxClose = document.getElementById("lightboxClose");
  const lightboxPrev = document.getElementById("lightboxPrev");
  const lightboxNext = document.getElementById("lightboxNext");

  if (galleryItems.length && lightbox && lightboxImg && lightboxCaption) {
    let currentIndex = 0;

    function showPhoto(index) {
      currentIndex = (index + galleryItems.length) % galleryItems.length;
      const item = galleryItems[currentIndex];
      const img = item.querySelector("img");
      const title = item.querySelector("figcaption strong")?.textContent || "";
      const sub = item.querySelector("figcaption span")?.textContent || "";
      lightboxImg.src = img.getAttribute("src");
      lightboxImg.alt = img.getAttribute("alt") || title;
      lightboxCaption.textContent = sub ? `${title} — ${sub}` : title;
    }

    function openLightbox(index) {
      showPhoto(index);
      lightbox.classList.add("open");
      lightbox.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
    }

    function closeLightbox() {
      lightbox.classList.remove("open");
      lightbox.setAttribute("aria-hidden", "true");
      document.body.style.overflow = "";
    }

    galleryItems.forEach((item, idx) => {
      item.addEventListener("click", () => openLightbox(idx));
      item.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openLightbox(idx);
        }
      });
    });

    lightboxClose?.addEventListener("click", closeLightbox);
    lightboxPrev?.addEventListener("click", () => showPhoto(currentIndex - 1));
    lightboxNext?.addEventListener("click", () => showPhoto(currentIndex + 1));
    lightbox.addEventListener("click", (e) => {
      if (e.target === lightbox) closeLightbox();
    });

    document.addEventListener("keydown", (e) => {
      if (!lightbox.classList.contains("open")) return;
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") showPhoto(currentIndex - 1);
      if (e.key === "ArrowRight") showPhoto(currentIndex + 1);
    });
  }

  // Flagship Project Details Modal
  const projectDetails = {
    aether: {
      icon: "icon-aether.png",
      badge: "Flagship • Windows & Android",
      title: "Aether Browser",
      version: "Windows v2.4.5 • Android v2.2.4",
      summary:
        "A fast, privacy-focused personal browser built for both Windows 11 and Android, designed around clean workflows, real-time cloud sync, and built-in AI assistance.",
      features: [
        "Integrated Ask Gemini AI sidebar for instant page summarization and Q&A without switching tabs.",
        "Customizable Speed Dial homepage with persistent open-tab previews across restarts.",
        "Real-time Firebase Cloud Sync across Windows & Android (bookmarks, history, speed dials, and muted sites).",
        "Persistent per-site audio mute (Mute Site) right from the tab menu plus a dedicated Muted Sites manager.",
        "4-provider authentication (Email, Google, Microsoft, Phone OTP) with 1-tap multi-account switching and Android Credential Manager passkey support.",
        "Private in-app streaming OTA updater with SHA-256 verification and global pinch-to-zoom."
      ],
      tags: ["C# / WPF", "WebView2", "Kotlin Android", "Firebase Cloud Sync", "Gemini AI", "Passkeys", "OTA Updater"]
    },
    utm: {
      icon: "icon-utm.png",
      badge: "Flagship • Windows 11 & Companion",
      title: "Ultra Task Manager",
      version: "Windows v2.4.6 • Phone Companion",
      appId: "ultrataskmanager-windows",
      platform: "Windows",
      summary:
        "A modern Windows 11 performance monitor and hardware telemetry dashboard offering deeper real-time visibility than the stock Task Manager, complete with floating smart widgets.",
      features: [
        "Live multi-core CPU GHz frequency graphs, GPU utilization, RAM/Swap breakdown, and dedicated Disk activity tab.",
        "Per-app live network monitor highlighting the Top 3 Wi-Fi bandwidth consumers in real time.",
        "Smart customizable floating metrics widget (CPU cores, GPU, RAM, Battery/Power) plus compact taskbar overlay.",
        "Phone Companion charging bubble displaying live Android battery percentage and power status right on Windows.",
        "Sortable process tables, smooth sparkline charts, pinch-to-zoom scaling, and silent in-app OTA updates."
      ],
      tags: ["C# / WPF", ".NET", "Windows 11", "CPU / GPU / Disk Telemetry", "Floating Widgets", "Phone Companion", "OTA Updater"]
    },
    glassview: {
      icon: "icon-glassview.png",
      badge: "Flagship • Windows 11 Photo Viewer",
      title: "GlassView",
      version: "Windows v1.0.11",
      appId: "glassview-windows",
      platform: "Windows",
      summary:
        "An ultra-fast, minimal Picasa-style transparent floating photo viewer for Windows 11 — designed to open images instantaneously over your desktop with silky-smooth GPU zoom, frosted-glass translucency, and zero visual clutter.",
      features: [
        "True transparent smoked-glass overlay directly over your desktop with live transparency control and smart auto-hiding floating dock.",
        "Frame-synchronized 60–144Hz GPU zoom (5%–1600%) with cursor-centered glide, free drag-to-pan at any zoom level, and interactive Navigator Minimap.",
        "Horizontal folder filmstrip with glowing hover-wave animation and two-finger precision touchpad / touchscreen swipe scrolling.",
        "Universal decoding across JPG, PNG, WebP, HEIC, HEIF, AVIF, Animated GIF, BMP, TIFF, ICO, SVG, PSD, JXL, and Camera RAW (CR2/CR3/NEF/ARW/DNG/ORF/RW2/RAF).",
        "Draggable floating EXIF & Photo Info HUD, 1-click Windows Default Photo Viewer setup, cloud-synced starred favorites, and automatic silent OTA updates."
      ],
      tags: ["C# / WPF", ".NET 10", "Windows 11", "Photo Viewer", "Camera RAW", "EXIF HUD", "OTA Updater"]
    }
  };

  projectDetails.aether.appId = "aetherbrowser-windows";
  projectDetails.aether.platform = "Windows";
  projectDetails.aether.variants = [
    { label: "Windows", appId: "aetherbrowser-windows" },
    { label: "Android", appId: "aetherbrowser-android" }
  ];

  const projectModal = document.getElementById("projectModal");
  const modalIcon = document.getElementById("projectModalIcon");
  const modalBadge = document.getElementById("projectModalBadge");
  const modalTitle = document.getElementById("projectModalTitle");
  const modalVersion = document.getElementById("projectModalVersion");
  const modalSummary = document.getElementById("projectModalSummary");
  const modalFeatures = document.getElementById("projectModalFeatures");
  const modalTags = document.getElementById("projectModalTags");
  const modalClose = document.getElementById("projectModalClose");
  const modalDone = document.getElementById("projectModalDone");
  const modalContact = document.getElementById("projectModalContact");
  const modalRequestBtn = document.getElementById("projectModalRequestBtn");
  let activeProjectKey = null;

  function openProjectModal(key) {
    const info = projectDetails[key];
    if (!info || !projectModal) return;
    activeProjectKey = key;
    modalIcon.src = info.icon;
    modalIcon.alt = `${info.title} icon`;
    modalBadge.textContent = info.badge;
    modalTitle.textContent = info.title;
    modalVersion.textContent = info.version;
    modalSummary.textContent = info.summary;
    modalFeatures.innerHTML = info.features.map((f) => `<li>${f}</li>`).join("");
    modalTags.innerHTML = info.tags.map((t) => `<span class="tag">${t}</span>`).join("");
    if (modalRequestBtn) {
      modalRequestBtn.hidden = !info.appId;
    }
    projectModal.classList.add("open");
    projectModal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeProjectModal() {
    if (!projectModal) return;
    projectModal.classList.remove("open");
    projectModal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  document.querySelectorAll("[data-project-modal]").forEach((btn) => {
    btn.addEventListener("click", () => openProjectModal(btn.getAttribute("data-project-modal")));
  });
  modalClose?.addEventListener("click", closeProjectModal);
  modalDone?.addEventListener("click", closeProjectModal);
  modalContact?.addEventListener("click", closeProjectModal);
  projectModal?.addEventListener("click", (e) => {
    if (e.target === projectModal) closeProjectModal();
  });
  document.addEventListener("keydown", (e) => {
    if (projectModal?.classList.contains("open") && e.key === "Escape") {
      closeProjectModal();
    }
  });

  // Subtle scroll-reveal for cards
  const revealEls = Array.from(document.querySelectorAll(".reveal"));
  if (revealEls.length && "IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    revealEls.forEach((el) => el.classList.add("is-hidden"));
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.remove("is-hidden");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealEls.forEach((el) => obs.observe(el));
  }

  // Active nav link highlight on scroll
  const sections = Array.from(document.querySelectorAll("section[id]"));
  const navAnchors = Array.from(document.querySelectorAll(".nav-links a[href^='#']"));
  if (sections.length && navAnchors.length && "IntersectionObserver" in window) {
    const navObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute("id");
            navAnchors.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === `#${id}`));
          }
        });
      },
      { rootMargin: "-35% 0px -55% 0px" }
    );
    sections.forEach((s) => navObs.observe(s));
  }

  // =========================================================================
  // App Download Request & Live Approval Status Modal
  // =========================================================================
  const REQUEST_API_BASE = "https://projects-antigravity-ota.projects-antigravity-ota.workers.dev";
  const SAVED_REQ_KEY = "rkp-last-download-request-v1";

  const requestModal = document.getElementById("requestModal");
  const requestModalClose = document.getElementById("requestModalClose");
  const tabRequestBtn = document.getElementById("tabRequestBtn");
  const tabStatusBtn = document.getElementById("tabStatusBtn");
  const requestFormPanel = document.getElementById("requestFormPanel");
  const requestStatusPanel = document.getElementById("requestStatusPanel");
  const modalAppBadge = document.getElementById("modalAppBadge");
  const downloadRequestForm = document.getElementById("downloadRequestForm");
  const reqAppId = document.getElementById("reqAppId");
  const reqAppName = document.getElementById("reqAppName");
  const reqAppPlatform = document.getElementById("reqAppPlatform");
  const reqVariantWrap = document.getElementById("reqVariantWrap");
  const reqVariantSelect = document.getElementById("reqVariantSelect");
  const reqFullName = document.getElementById("reqFullName");
  const reqEmail = document.getElementById("reqEmail");
  const reqPhone = document.getElementById("reqPhone");
  const reqNotes = document.getElementById("reqNotes");
  const reqWebsiteHp = document.getElementById("reqWebsiteHp");
  const reqFormError = document.getElementById("reqFormError");
  const reqSubmitBtn = document.getElementById("reqSubmitBtn");
  const reqCancelBtn = document.getElementById("reqCancelBtn");
  const reqSuccessView = document.getElementById("reqSuccessView");
  const reqSuccessId = document.getElementById("reqSuccessId");
  const reqSuccessMsg = document.getElementById("reqSuccessMsg");
  const copyReqIdBtn = document.getElementById("copyReqIdBtn");
  const goToStatusAfterSubmitBtn = document.getElementById("goToStatusAfterSubmitBtn");
  const closeAfterSubmitBtn = document.getElementById("closeAfterSubmitBtn");

  const openStatusLookupBtn = document.getElementById("openStatusLookupBtn");
  const statusCheckForm = document.getElementById("statusCheckForm");
  const statusReqId = document.getElementById("statusReqId");
  const statusEmail = document.getElementById("statusEmail");
  const statusFormError = document.getElementById("statusFormError");
  const statusCheckBtn = document.getElementById("statusCheckBtn");
  const statusResultCard = document.getElementById("statusResultCard");
  const savedRequestBanner = document.getElementById("savedRequestBanner");

  function loadSavedRequest() {
    try {
      const raw = localStorage.getItem(SAVED_REQ_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  }

  function saveLastRequest(obj) {
    try {
      localStorage.setItem(SAVED_REQ_KEY, JSON.stringify(obj));
    } catch {}
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function formatLocalTime(iso) {
    if (!iso) return "";
    const d = new Date(iso);
    if (Number.isNaN(d.getTime())) return iso;
    return d.toLocaleString(undefined, {
      dateStyle: "medium",
      timeStyle: "short",
    });
  }

  function switchModalTab(tab) {
    const isReq = tab === "request";
    tabRequestBtn?.classList.toggle("active", isReq);
    tabStatusBtn?.classList.toggle("active", !isReq);
    tabRequestBtn?.setAttribute("aria-selected", String(isReq));
    tabStatusBtn?.setAttribute("aria-selected", String(!isReq));
    if (requestFormPanel) requestFormPanel.hidden = !isReq;
    if (requestStatusPanel) requestStatusPanel.hidden = isReq;
  }

  function openRequestModal(mode, appData) {
    if (!requestModal) return;
    if (appData && reqAppId && reqAppName && reqAppPlatform && modalAppBadge) {
      const variants = Array.isArray(appData.variants) ? appData.variants : [];
      reqAppName.value = appData.appName || "GlassView";
      if (variants.length > 1 && reqVariantWrap && reqVariantSelect) {
        reqVariantSelect.innerHTML = variants
          .map((v) => `<option value="${escapeHtml(v.appId)}" data-platform="${escapeHtml(v.label)}">${escapeHtml(v.label)}</option>`)
          .join("");
        reqVariantWrap.hidden = false;
        reqAppId.value = variants[0].appId;
        reqAppPlatform.value = variants[0].label;
      } else {
        if (reqVariantWrap) reqVariantWrap.hidden = true;
        reqAppId.value = appData.appId || "glassview-windows";
        reqAppPlatform.value = appData.platform || "Windows";
      }
      modalAppBadge.textContent = `${reqAppName.value} • ${reqAppPlatform.value}`;
    }

    if (mode === "request") {
      if (downloadRequestForm) downloadRequestForm.hidden = false;
      if (reqSuccessView) reqSuccessView.hidden = true;
      if (reqFormError) reqFormError.hidden = true;
      switchModalTab("request");
      setTimeout(() => reqFullName?.focus(), 60);
    } else {
      const saved = loadSavedRequest();
      if (saved && statusReqId && statusEmail) {
        if (!statusReqId.value) statusReqId.value = saved.id || "";
        if (!statusEmail.value) statusEmail.value = saved.email || "";
      }
      if (statusFormError) statusFormError.hidden = true;
      switchModalTab("status");
    }
    requestModal.classList.add("open");
    requestModal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeRequestModal() {
    if (!requestModal) return;
    requestModal.classList.remove("open");
    requestModal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  reqVariantSelect?.addEventListener("change", () => {
    const opt = reqVariantSelect.options[reqVariantSelect.selectedIndex];
    if (!opt || !reqAppId || !reqAppPlatform || !modalAppBadge || !reqAppName) return;
    reqAppId.value = opt.value;
    reqAppPlatform.value = opt.getAttribute("data-platform") || "Windows";
    modalAppBadge.textContent = `${reqAppName.value} • ${reqAppPlatform.value}`;
  });

  document.querySelectorAll(".request-download-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const rawVariants = btn.getAttribute("data-app-variants") || "";
      const variants = rawVariants
        ? rawVariants.split("|").map((pair) => {
            const [label, appId] = pair.split(":");
            return { label, appId };
          })
        : [];
      openRequestModal("request", {
        appId: btn.getAttribute("data-app-id"),
        appName: btn.getAttribute("data-app-name"),
        platform: btn.getAttribute("data-app-platform"),
        variants,
      });
    });
  });

  modalRequestBtn?.addEventListener("click", () => {
    const info = activeProjectKey ? projectDetails[activeProjectKey] : null;
    closeProjectModal();
    if (info && info.appId) {
      openRequestModal("request", {
        appId: info.appId,
        appName: info.title,
        platform: info.platform || "Windows",
        variants: info.variants || [],
      });
    }
  });

  openStatusLookupBtn?.addEventListener("click", () => {
    openRequestModal("status");
    const saved = loadSavedRequest();
    if (saved?.id && saved?.email) {
      checkRequestStatus(saved.id, saved.email);
    }
  });

  tabRequestBtn?.addEventListener("click", () => switchModalTab("request"));
  tabStatusBtn?.addEventListener("click", () => switchModalTab("status"));
  requestModalClose?.addEventListener("click", closeRequestModal);
  reqCancelBtn?.addEventListener("click", closeRequestModal);
  closeAfterSubmitBtn?.addEventListener("click", closeRequestModal);
  requestModal?.addEventListener("click", (e) => {
    if (e.target === requestModal) closeRequestModal();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && requestModal?.classList.contains("open")) {
      closeRequestModal();
    }
  });

  copyReqIdBtn?.addEventListener("click", async () => {
    const idText = reqSuccessId?.textContent?.trim() || "";
    if (!idText) return;
    try {
      await navigator.clipboard.writeText(idText);
      copyReqIdBtn.textContent = "Copied!";
      setTimeout(() => (copyReqIdBtn.textContent = "Copy"), 1800);
    } catch {}
  });

  goToStatusAfterSubmitBtn?.addEventListener("click", () => {
    const saved = loadSavedRequest();
    if (saved && statusReqId && statusEmail) {
      statusReqId.value = saved.id || "";
      statusEmail.value = saved.email || "";
    }
    switchModalTab("status");
    if (saved?.id && saved?.email) {
      checkRequestStatus(saved.id, saved.email);
    }
  });

  downloadRequestForm?.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (!reqFormError || !reqSubmitBtn) return;
    reqFormError.hidden = true;

    const fullName = (reqFullName?.value || "").trim();
    const email = (reqEmail?.value || "").trim().toLowerCase();
    const phone = (reqPhone?.value || "").trim();
    const notes = (reqNotes?.value || "").trim();

    if (fullName.length < 2) {
      reqFormError.textContent = "Please enter your full name.";
      reqFormError.hidden = false;
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
      reqFormError.textContent = "Please enter a valid email address.";
      reqFormError.hidden = false;
      return;
    }
    if ((phone.match(/\d/g) || []).length < 7) {
      reqFormError.textContent = "Please enter a valid phone number.";
      reqFormError.hidden = false;
      return;
    }

    reqSubmitBtn.disabled = true;
    reqSubmitBtn.textContent = "Submitting…";

    try {
      const resp = await fetch(`${REQUEST_API_BASE}/requests/submit`, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          appId: reqAppId?.value || "glassview-windows",
          appName: reqAppName?.value || "GlassView",
          platform: reqAppPlatform?.value || "Windows",
          fullName,
          email,
          phone,
          notes,
          website_hp: reqWebsiteHp?.value || "",
        }),
      });
      const data = await resp.json();
      if (!resp.ok || !data.ok) {
        throw new Error(data.error || "Could not submit request. Please try again.");
      }

      const savedObj = {
        id: data.request.id,
        appId: data.request.appId,
        appName: data.request.appName,
        platform: data.request.platform,
        email,
        status: data.request.status,
      };
      saveLastRequest(savedObj);
      renderSavedBanner(savedObj);

      if (reqSuccessId) reqSuccessId.textContent = data.request.id;
      if (reqSuccessMsg) {
        reqSuccessMsg.textContent = `Your request for ${data.request.appName} (${data.request.platform}) has been sent to Rajesh for approval. Once approved, your download link will unlock right here (and via email).`;
      }
      downloadRequestForm.hidden = true;
      if (reqSuccessView) reqSuccessView.hidden = false;
      downloadRequestForm.reset();
    } catch (err) {
      reqFormError.textContent = err.message || "Network error while submitting request.";
      reqFormError.hidden = false;
    } finally {
      reqSubmitBtn.disabled = false;
      reqSubmitBtn.textContent = "Submit Request";
    }
  });

  async function checkRequestStatus(id, email) {
    if (!statusResultCard || !statusFormError || !statusCheckBtn) return;
    statusFormError.hidden = true;
    statusCheckBtn.disabled = true;
    statusCheckBtn.textContent = "Checking…";

    try {
      const url = `${REQUEST_API_BASE}/requests/status/${encodeURIComponent(id.trim())}?email=${encodeURIComponent(email.trim().toLowerCase())}`;
      const resp = await fetch(url);
      const data = await resp.json();
      if (!resp.ok || !data.ok) {
        throw new Error(data.error || "Request not found.");
      }
      const r = data.request;
      const saved = loadSavedRequest();
      if (saved && saved.id === r.id) {
        saveLastRequest({ ...saved, status: r.status, downloadUrl: r.downloadUrl, expiresAt: r.expiresAt, isExpired: r.isExpired });
        renderSavedBanner({ ...saved, status: r.status, downloadUrl: r.downloadUrl, expiresAt: r.expiresAt, isExpired: r.isExpired });
      }
      renderStatusResult(r);
    } catch (err) {
      statusResultCard.hidden = true;
      statusFormError.textContent = err.message || "Unable to fetch request status.";
      statusFormError.hidden = false;
    } finally {
      statusCheckBtn.disabled = false;
      statusCheckBtn.textContent = "Check Status";
    }
  }

  function renderStatusResult(r) {
    if (!statusResultCard) return;
    const statusLower = (r.status || "Pending").toLowerCase();
    const pillClass =
      statusLower === "approved"
        ? "status-pill-approved"
        : statusLower === "rejected"
        ? "status-pill-rejected"
        : "status-pill-pending";

    let bodyHtml = "";
    if (statusLower === "approved" && r.downloadUrl && !r.isExpired) {
      bodyHtml = `
        <p>Your request has been approved! Click below to download <strong>${escapeHtml(r.appName)}</strong>.<br>
        <small>Link expires: ${escapeHtml(formatLocalTime(r.expiresAt))}</small></p>
        <a href="${escapeHtml(r.downloadUrl)}" class="btn btn-primary btn-sm" rel="noopener">Download ${escapeHtml(r.appName)}</a>
      `;
    } else if (statusLower === "approved" && r.isExpired) {
      bodyHtml = `<p>This download link expired on ${escapeHtml(formatLocalTime(r.expiresAt))}. Please submit a new request for a fresh link.</p>`;
    } else if (statusLower === "rejected") {
      bodyHtml = `<p>This download request was not approved.${r.adminNote ? " Note: " + escapeHtml(r.adminNote) : ""}</p>`;
    } else {
      bodyHtml = `<p>Your request is currently awaiting approval from Rajesh. Check back shortly!</p>`;
    }

    statusResultCard.innerHTML = `
      <span class="status-pill-badge ${pillClass}">${escapeHtml(r.status)}</span>
      <h4>${escapeHtml(r.appName)} (${escapeHtml(r.platform)}) &mdash; ${escapeHtml(r.id)}</h4>
      ${bodyHtml}
    `;
    statusResultCard.hidden = false;
  }

  statusCheckForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    const id = (statusReqId?.value || "").trim();
    const email = (statusEmail?.value || "").trim();
    if (!id || !email) {
      if (statusFormError) {
        statusFormError.textContent = "Please enter both your Request ID and Email Address.";
        statusFormError.hidden = false;
      }
      return;
    }
    checkRequestStatus(id, email);
  });

  function renderSavedBanner(saved) {
    if (!savedRequestBanner || !saved || !saved.id) return;
    const statusLower = (saved.status || "Pending").toLowerCase();
    savedRequestBanner.className = "request-status-banner";
    if (statusLower === "approved" && saved.downloadUrl && !saved.isExpired) {
      savedRequestBanner.classList.add("status-approved");
      savedRequestBanner.innerHTML = `
        <div class="banner-meta">
          <strong>Download Ready: ${escapeHtml(saved.appName)}</strong>
          <span>Request ${escapeHtml(saved.id)} approved &bull; Link expires ${escapeHtml(formatLocalTime(saved.expiresAt))}</span>
        </div>
        <div class="banner-actions">
          <a href="${escapeHtml(saved.downloadUrl)}" class="btn btn-primary btn-sm" rel="noopener">Download Now</a>
          <button type="button" class="btn btn-secondary btn-sm" id="bannerRefreshBtn">Refresh</button>
        </div>
      `;
    } else if (statusLower === "rejected") {
      savedRequestBanner.classList.add("status-rejected");
      savedRequestBanner.innerHTML = `
        <div class="banner-meta">
          <strong>Request Not Approved: ${escapeHtml(saved.appName)}</strong>
          <span>Request ${escapeHtml(saved.id)}</span>
        </div>
        <div class="banner-actions">
          <button type="button" class="btn btn-secondary btn-sm" id="bannerDismissBtn">Dismiss</button>
        </div>
      `;
    } else {
      savedRequestBanner.innerHTML = `
        <div class="banner-meta">
          <strong>Pending Approval: ${escapeHtml(saved.appName)} (${escapeHtml(saved.platform)})</strong>
          <span>Request ID: ${escapeHtml(saved.id)} &bull; Waiting for Rajesh's approval</span>
        </div>
        <div class="banner-actions">
          <button type="button" class="btn btn-secondary btn-sm" id="bannerRefreshBtn">Refresh Status</button>
        </div>
      `;
    }
    savedRequestBanner.hidden = false;

    document.getElementById("bannerRefreshBtn")?.addEventListener("click", async () => {
      try {
        const url = `${REQUEST_API_BASE}/requests/status/${encodeURIComponent(saved.id)}?email=${encodeURIComponent(saved.email)}`;
        const resp = await fetch(url);
        const data = await resp.json();
        if (resp.ok && data.ok) {
          const updated = {
            ...saved,
            status: data.request.status,
            downloadUrl: data.request.downloadUrl,
            expiresAt: data.request.expiresAt,
            isExpired: data.request.isExpired,
          };
          saveLastRequest(updated);
          renderSavedBanner(updated);
        }
      } catch {}
    });

    document.getElementById("bannerDismissBtn")?.addEventListener("click", () => {
      localStorage.removeItem(SAVED_REQ_KEY);
      savedRequestBanner.hidden = true;
    });
  }

  // Silently auto-check a returning visitor's saved request status on load
  const initialSaved = loadSavedRequest();
  if (initialSaved?.id && initialSaved?.email) {
    renderSavedBanner(initialSaved);
    fetch(`${REQUEST_API_BASE}/requests/status/${encodeURIComponent(initialSaved.id)}?email=${encodeURIComponent(initialSaved.email)}`)
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (data?.ok && data.request) {
          const updated = {
            ...initialSaved,
            status: data.request.status,
            downloadUrl: data.request.downloadUrl,
            expiresAt: data.request.expiresAt,
            isExpired: data.request.isExpired,
          };
          saveLastRequest(updated);
          renderSavedBanner(updated);
        }
      })
      .catch(() => {});
  }

  // =========================================================================
  // Message Rajesh (Phone OTP Verified + Live Availability Gate)
  // =========================================================================
  const OTP_BRIDGE_URL = "https://countdown-868a9.web.app/message-otp.html";
  const OTP_BRIDGE_ORIGIN = "https://countdown-868a9.web.app";

  const openMessageModalBtn = document.getElementById("openMessageModalBtn");
  const messageModal = document.getElementById("messageModal");
  const messageModalClose = document.getElementById("messageModalClose");
  const msgLoadingState = document.getElementById("msgLoadingState");
  const msgClosedState = document.getElementById("msgClosedState");
  const msgClosedTitle = document.getElementById("msgClosedTitle");
  const msgClosedReason = document.getElementById("msgClosedReason");
  const msgClosedDoneBtn = document.getElementById("msgClosedDoneBtn");

  const directMessageForm = document.getElementById("directMessageForm");
  const msgFullName = document.getElementById("msgFullName");
  const msgWebsiteHp = document.getElementById("msgWebsiteHp");
  const msgPhonePrefill = document.getElementById("msgPhonePrefill");
  const msgPhoneInputRow = document.getElementById("msgPhoneInputRow");
  const startPhoneOtpBtn = document.getElementById("startPhoneOtpBtn");
  const msgVerifyStatusBadge = document.getElementById("msgVerifyStatusBadge");
  const msgVerifiedBanner = document.getElementById("msgVerifiedBanner");
  const msgVerifiedPhoneText = document.getElementById("msgVerifiedPhoneText");
  const changeVerifiedPhoneBtn = document.getElementById("changeVerifiedPhoneBtn");
  const msgBodyText = document.getElementById("msgBodyText");
  const msgCharHint = document.getElementById("msgCharHint");
  const msgFormError = document.getElementById("msgFormError");
  const msgCancelBtn = document.getElementById("msgCancelBtn");
  const msgSubmitBtn = document.getElementById("msgSubmitBtn");

  const msgSuccessView = document.getElementById("msgSuccessView");
  const msgSuccessId = document.getElementById("msgSuccessId");
  const msgSuccessText = document.getElementById("msgSuccessText");
  const msgSuccessDoneBtn = document.getElementById("msgSuccessDoneBtn");

  let verifiedOtpToken = "";
  let verifiedOtpPhone = "";
  let otpPopupRef = null;

  function setPhoneVerifiedState(idToken, phoneNumber) {
    verifiedOtpToken = idToken || "";
    verifiedOtpPhone = phoneNumber || "";
    const isVerified = Boolean(verifiedOtpToken && verifiedOtpPhone);

    if (msgPhoneInputRow) msgPhoneInputRow.hidden = isVerified;
    if (msgVerifiedBanner) msgVerifiedBanner.hidden = !isVerified;
    if (msgVerifiedPhoneText) msgVerifiedPhoneText.textContent = verifiedOtpPhone;
    if (msgVerifyStatusBadge) {
      msgVerifyStatusBadge.textContent = isVerified ? "Verified" : "Required";
      msgVerifyStatusBadge.classList.toggle("verified", isVerified);
    }
    if (msgBodyText) {
      msgBodyText.disabled = !isVerified;
      msgBodyText.placeholder = isVerified
        ? "Write your message for Rajesh..."
        : "Verify your phone number above first to unlock messaging...";
      if (isVerified) msgBodyText.focus();
    }
    if (msgCharHint) {
      msgCharHint.textContent = isVerified
        ? "Verified! Your phone number will be sent with your message so Rajesh can contact you back if needed."
        : "Complete Step 1 (SMS OTP verification) to enable sending.";
    }
    if (msgSubmitBtn) msgSubmitBtn.disabled = !isVerified;
  }

  async function openMessageModal() {
    if (!messageModal) return;
    if (msgFormError) msgFormError.hidden = true;
    if (msgSuccessView) msgSuccessView.hidden = true;
    if (msgClosedState) msgClosedState.hidden = true;
    if (directMessageForm) directMessageForm.hidden = true;
    if (msgLoadingState) msgLoadingState.hidden = false;

    messageModal.classList.add("open");
    messageModal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";

    try {
      const resp = await fetch(`${REQUEST_API_BASE}/messages/settings`, { cache: "no-store" });
      const data = await resp.json();
      if (msgLoadingState) msgLoadingState.hidden = true;
      if (resp.ok && data.ok && data.isOpen === false) {
        if (msgClosedTitle) {
          msgClosedTitle.textContent =
            data.mode === "closed_today"
              ? "Messaging Closed for Today"
              : data.mode === "closed_until"
              ? "Messaging Temporarily Closed"
              : "Messaging Currently Unavailable";
        }
        if (msgClosedReason) {
          msgClosedReason.textContent =
            data.reason || "Messaging is currently closed by Rajesh. Please check back later.";
        }
        if (msgClosedState) msgClosedState.hidden = false;
        return;
      }
      if (directMessageForm) directMessageForm.hidden = false;
      setPhoneVerifiedState(verifiedOtpToken, verifiedOtpPhone);
    } catch {
      if (msgLoadingState) msgLoadingState.hidden = true;
      if (directMessageForm) directMessageForm.hidden = false;
      setPhoneVerifiedState(verifiedOtpToken, verifiedOtpPhone);
    }
  }

  function closeMessageModal() {
    if (!messageModal) return;
    messageModal.classList.remove("open");
    messageModal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  openMessageModalBtn?.addEventListener("click", openMessageModal);
  messageModalClose?.addEventListener("click", closeMessageModal);
  msgCancelBtn?.addEventListener("click", closeMessageModal);
  msgClosedDoneBtn?.addEventListener("click", closeMessageModal);
  msgSuccessDoneBtn?.addEventListener("click", closeMessageModal);
  messageModal?.addEventListener("click", (e) => {
    if (e.target === messageModal) closeMessageModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && messageModal?.classList.contains("open")) {
      closeMessageModal();
    }
  });

  startPhoneOtpBtn?.addEventListener("click", () => {
    if (msgFormError) msgFormError.hidden = true;
    const theme = root.getAttribute("data-theme") === "light" ? "light" : "dark";
    const phone = encodeURIComponent((msgPhonePrefill?.value || "").trim());
    const origin = encodeURIComponent(window.location.origin);
    const popupUrl = `${OTP_BRIDGE_URL}?theme=${theme}&origin=${origin}&phone=${phone}`;
    const w = 450;
    const h = 610;
    const left = Math.max(0, Math.round((window.screen.width - w) / 2));
    const top = Math.max(0, Math.round((window.screen.height - h) / 2));
    otpPopupRef = window.open(
      popupUrl,
      "rkpPhoneOtpWindow",
      `width=${w},height=${h},left=${left},top=${top},resizable=yes,scrollbars=yes`
    );
    if (!otpPopupRef) {
      if (msgFormError) {
        msgFormError.textContent = "Popup was blocked by your browser. Please allow popups for this site and click Verify via SMS OTP again.";
        msgFormError.hidden = false;
      }
    }
  });

  changeVerifiedPhoneBtn?.addEventListener("click", () => {
    setPhoneVerifiedState("", "");
    msgPhonePrefill?.focus();
  });

  window.addEventListener("message", (event) => {
    if (event.origin !== OTP_BRIDGE_ORIGIN) return;
    const payload = event.data;
    if (!payload || payload.type !== "RKP_OTP_VERIFIED") return;
    if (payload.idToken && payload.phoneNumber) {
      if (msgFormError) msgFormError.hidden = true;
      setPhoneVerifiedState(String(payload.idToken), String(payload.phoneNumber));
    }
  });

  directMessageForm?.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (!msgFormError || !msgSubmitBtn) return;
    msgFormError.hidden = true;

    const fullName = (msgFullName?.value || "").trim();
    const message = (msgBodyText?.value || "").trim();

    if (fullName.length < 2) {
      msgFormError.textContent = "Please enter your full name.";
      msgFormError.hidden = false;
      return;
    }
    if (!verifiedOtpToken || !verifiedOtpPhone) {
      msgFormError.textContent = "Please verify your phone number via SMS OTP first.";
      msgFormError.hidden = false;
      return;
    }
    if (message.length < 3) {
      msgFormError.textContent = "Please write a message before sending.";
      msgFormError.hidden = false;
      return;
    }

    msgSubmitBtn.disabled = true;
    msgSubmitBtn.textContent = "Sending…";

    try {
      const resp = await fetch(`${REQUEST_API_BASE}/messages/submit`, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          fullName,
          message,
          idToken: verifiedOtpToken,
          website_hp: msgWebsiteHp?.value || "",
        }),
      });
      const data = await resp.json();
      if (!resp.ok || !data.ok) {
        if (data.closed) {
          directMessageForm.hidden = true;
          if (msgClosedTitle) msgClosedTitle.textContent = "Messaging Currently Closed";
          if (msgClosedReason) msgClosedReason.textContent = data.error || "Messaging is currently closed.";
          if (msgClosedState) msgClosedState.hidden = false;
          return;
        }
        throw new Error(data.error || "Could not send message. Please try again.");
      }

      if (msgSuccessId) msgSuccessId.textContent = data.message.id;
      if (msgSuccessText) {
        msgSuccessText.textContent = `Your message has been delivered directly to Rajesh! Your verified phone number (${data.message.phone}) was included so Rajesh can contact you back on this number if needed.`;
      }
      directMessageForm.hidden = true;
      if (msgSuccessView) msgSuccessView.hidden = false;
      directMessageForm.reset();
      setPhoneVerifiedState("", "");
    } catch (err) {
      msgFormError.textContent = err.message || "Network error while sending message.";
      msgFormError.hidden = false;
    } finally {
      msgSubmitBtn.disabled = !verifiedOtpToken;
      msgSubmitBtn.textContent = "Send Message";
    }
  });
})();
