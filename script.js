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
    }
  };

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

  function openProjectModal(key) {
    const info = projectDetails[key];
    if (!info || !projectModal) return;
    modalIcon.src = info.icon;
    modalIcon.alt = `${info.title} icon`;
    modalBadge.textContent = info.badge;
    modalTitle.textContent = info.title;
    modalVersion.textContent = info.version;
    modalSummary.textContent = info.summary;
    modalFeatures.innerHTML = info.features.map((f) => `<li>${f}</li>`).join("");
    modalTags.innerHTML = info.tags.map((t) => `<span class="tag">${t}</span>`).join("");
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
})();
