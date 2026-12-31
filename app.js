(() => {
  const data = window.PORTFOLIO_DATA;
  if (!data) return;

  // Store icon helpers
  const iconForType = (type) => {
    if (type === "play") return "▶";
    if (type === "apple") return "";
    return "🌐";
  };

  // 1. Render Operational Principles
  const principlesList = document.getElementById("principles-list");
  if (principlesList) {
    principlesList.innerHTML = data.principles.map((p) => `<li>${p}</li>`).join("");
  }

  // 2. Render KPIs
  const kpiGrid = document.getElementById("kpi-grid");
  if (kpiGrid) {
    kpiGrid.innerHTML = data.kpis
      .map(
        (k, idx) => `
        <div class="spotlight-card kpi-card reveal" style="transition-delay: ${idx * 65}ms">
          <div class="kpi-value" data-target="${k.value}" data-prefix="${k.prefix || ""}" data-suffix="${k.suffix || ""}">
            ${k.prefix || ""}0${k.suffix || ""}
          </div>
          <div class="kpi-label">${k.label}</div>
          <div class="kpi-sub">${k.sub}</div>
        </div>`
      )
      .join("");
  }

  // 3. Render Methodology
  const methodGrid = document.getElementById("methodology-grid");
  if (methodGrid) {
    methodGrid.innerHTML = data.methodology
      .map(
        (m, idx) => `
        <article class="spotlight-card method-card reveal" style="transition-delay: ${idx * 70}ms">
          <div class="method-top">
            <span class="method-step">${m.step}</span>
            <span class="method-icon">${m.icon}</span>
          </div>
          <h3>${m.title}</h3>
          <p>${m.desc}</p>
        </article>`
      )
      .join("");
  }

  // 4. Render Career Timeline
  const timeline = document.getElementById("career-timeline");
  if (timeline) {
    timeline.innerHTML = data.careers
      .map(
        (c, idx) => `
        <article class="spotlight-card timeline-item reveal" style="transition-delay: ${idx * 80}ms">
          <span class="timeline-dot" aria-hidden="true"></span>
          <div class="career-top">
            <div>
              <h3 class="career-company">${c.company}</h3>
              <div class="career-meta">${c.location} &bull; ${c.period}</div>
            </div>
            <div class="career-links">
              <a class="mini-link" href="${c.site}" target="_blank" rel="noopener noreferrer">Website</a>
              <a class="mini-link" href="${c.linkedin}" target="_blank" rel="noopener noreferrer">LinkedIn</a>
              ${c.zaubacorp ? `<a class="mini-link" href="${c.zaubacorp}" target="_blank" rel="noopener noreferrer">ZaubaCorp</a>` : ""}
            </div>
          </div>
          <div class="career-role">${c.role}</div>
          <p class="career-summary">${c.summary}</p>
          <div class="career-highlights">
            ${c.highlights.map((h) => `<span class="highlight-chip">${h}</span>`).join("")}
          </div>
        </article>`
      )
      .join("");
  }

  // 5. Render Project Cards (Pharma & Startups)
  const renderProjectCards = (items, containerId) => {
    const el = document.getElementById(containerId);
    if (!el) return;
    el.innerHTML = items
      .map(
        (item, idx) => `
        <article class="spotlight-card project-card tilt-card reveal" style="transition-delay: ${(idx % 3) * 70}ms">
          <div>
            <div class="project-client">${item.client} &bull; ${item.subtitle}</div>
            <h4 class="project-title">${item.product || item.client}</h4>
            <div class="project-firm">Engineered at ${item.firm}</div>
          </div>
          <p class="project-desc">${item.desc}</p>
          <div>
            <div class="tag-row" style="margin-bottom: 0.9rem;">
              ${item.tags.map((t) => `<span class="tag">${t}</span>`).join("")}
            </div>
            <div class="store-links">
              ${item.links
                .map(
                  (l) => `
                <a class="store-btn" href="${l.url}" target="_blank" rel="noopener noreferrer">
                  <span>${iconForType(l.type)}</span>
                  <span>${l.label}</span>
                </a>`
                )
                .join("")}
            </div>
          </div>
        </article>`
      )
      .join("");
  };

  renderProjectCards(data.pharmaProjects, "pharma-grid");
  renderProjectCards(data.startupProjects, "startups-grid");

  // 6. Render Flagship Restaurants
  const flagshipGrid = document.getElementById("flagship-grid");
  if (flagshipGrid) {
    flagshipGrid.innerHTML = data.flagshipRestaurants
      .map(
        (r, idx) => `
        <article class="spotlight-card flagship-card reveal" style="transition-delay: ${(idx % 4) * 60}ms">
          <div>
            <h5>${r.name}</h5>
            <span>${r.cuisine}</span>
          </div>
          <div class="store-links">
            <a class="store-btn" href="${r.android}" target="_blank" rel="noopener noreferrer">▶ Android</a>
            <a class="store-btn" href="${r.ios}" target="_blank" rel="noopener noreferrer"> iOS</a>
          </div>
        </article>`
      )
      .join("");
  }

  // 7. Render Restaurant Directory with Search
  const directoryGrid = document.getElementById("directory-grid");
  const renderDirectory = (query = "") => {
    if (!directoryGrid) return;
    const q = query.trim().toLowerCase();
    const filtered = data.directoryRestaurants.filter(
      (r) => r.name.toLowerCase().includes(q) || r.store.toLowerCase().includes(q)
    );
    directoryGrid.innerHTML = filtered.length
      ? filtered
          .map(
            (r) => `
          <a class="spotlight-card dir-item" href="${r.url}" target="_blank" rel="noopener noreferrer">
            <span class="dir-name">${r.name}</span>
            <span class="dir-store">${iconForType(r.type)} ${r.type === "play" ? "Play" : "App Store"}</span>
          </a>`
          )
          .join("")
      : `<p style="color: var(--text-muted); grid-column: 1 / -1;">No matching restaurant apps found.</p>`;
  };
  renderDirectory();

  const searchInput = document.getElementById("restaurant-search");
  if (searchInput) {
    searchInput.addEventListener("input", (e) => renderDirectory(e.target.value));
  }

  // 8. Render Tech Stack Columns
  const stackColumns = document.getElementById("stack-columns");
  if (stackColumns) {
    const renderCol = (title, groups) => `
      <div class="spotlight-card stack-box reveal">
        <h3>${title}</h3>
        ${groups
          .map(
            (g) => `
          <div class="stack-group">
            <h4>${g.title}</h4>
            <div class="tag-row">
              ${g.items.map((i) => `<span class="tag">${i}</span>`).join("")}
            </div>
          </div>`
          )
          .join("")}
      </div>`;

    stackColumns.innerHTML =
      renderCol("Core Engineering (Daily Stack)", data.techStack.core) +
      renderCol("Pragmatic AI & Hardware Integration", data.techStack.aiAndHardware);
  }

  // 9. Project Category Tabs
  const tabBtns = document.querySelectorAll(".tab-btn");
  const projectGroups = document.querySelectorAll(".project-group");
  tabBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      tabBtns.forEach((b) => {
        b.classList.remove("active");
        b.setAttribute("aria-selected", "false");
      });
      btn.classList.add("active");
      btn.setAttribute("aria-selected", "true");

      const target = btn.dataset.tab;
      projectGroups.forEach((grp) => {
        grp.classList.remove("tab-animate");
        if (target === "all" || grp.dataset.group === target) {
          grp.classList.remove("hidden");
          void grp.offsetWidth;
          grp.classList.add("tab-animate");
        } else {
          grp.classList.add("hidden");
        }
      });
    });
  });

  // 10. Typing Telemetry Effect
  const typingEl = document.getElementById("typing-text");
  if (typingEl && data.typingLines.length) {
    let lineIdx = 0;
    let charIdx = 0;
    let deleting = false;

    const tick = () => {
      const current = data.typingLines[lineIdx];
      if (!deleting) {
        charIdx++;
        typingEl.textContent = current.slice(0, charIdx);
        if (charIdx === current.length) {
          deleting = true;
          setTimeout(tick, 1800);
          return;
        }
        setTimeout(tick, 32);
      } else {
        charIdx--;
        typingEl.textContent = current.slice(0, charIdx);
        if (charIdx === 0) {
          deleting = false;
          lineIdx = (lineIdx + 1) % data.typingLines.length;
          setTimeout(tick, 320);
          return;
        }
        setTimeout(tick, 16);
      }
    };
    tick();
  }

  // 11. Scroll Reveal + KPI Counter Animation
  const animateCounter = (el) => {
    const target = Number(el.dataset.target || 0);
    const prefix = el.dataset.prefix || "";
    const suffix = el.dataset.suffix || "";
    const duration = 1200;
    const start = performance.now();

    const frame = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const val = Math.round(eased * target);
      el.textContent = `${prefix}${val}${suffix}`;
      if (progress < 1) requestAnimationFrame(frame);
    };
    requestAnimationFrame(frame);
  };

  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("visible");
        const kpiVal = entry.target.querySelector(".kpi-value");
        if (kpiVal && !kpiVal.dataset.counted) {
          kpiVal.dataset.counted = "1";
          animateCounter(kpiVal);
        }
        revealObserver.unobserve(entry.target);
      });
    },
    { threshold: 0.12 }
  );

  document.querySelectorAll(".reveal").forEach((el) => revealObserver.observe(el));

  // 12. Spotlight Mouse Glow & Subtle 3D Tilt
  document.addEventListener("mousemove", (e) => {
    const card = e.target.closest(".spotlight-card");
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    card.style.setProperty("--mx", `${x}px`);
    card.style.setProperty("--my", `${y}px`);

    if (card.classList.contains("tilt-card")) {
      const rx = ((y / rect.height) - 0.5) * -6;
      const ry = ((x / rect.width) - 0.5) * 6;
      card.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-3px)`;
    }
  });

  document.addEventListener(
    "mouseleave",
    (e) => {
      if (e.target.classList && e.target.classList.contains("tilt-card")) {
        e.target.style.transform = "";
      }
    },
    true
  );

  document.querySelectorAll(".tilt-card").forEach((card) => {
    card.addEventListener("mouseleave", () => {
      card.style.transform = "";
    });
  });

  // 13. Scroll Progress & Navbar Active Link
  const progressBar = document.getElementById("scroll-progress");
  const navbar = document.getElementById("navbar");
  const navLinks = document.querySelectorAll(".nav-link");
  const sections = document.querySelectorAll("main section[id]");

  window.addEventListener(
    "scroll",
    () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (progressBar && docHeight > 0) {
        progressBar.style.width = `${(scrollTop / docHeight) * 100}%`;
      }
      if (navbar) {
        navbar.classList.toggle("scrolled", scrollTop > 30);
      }

      let currentId = "";
      sections.forEach((sec) => {
        if (scrollTop >= sec.offsetTop - 160) {
          currentId = sec.getAttribute("id");
        }
      });
      navLinks.forEach((link) => {
        link.classList.toggle("active", link.getAttribute("href") === `#${currentId}`);
      });
    },
    { passive: true }
  );

  // Mobile Menu Toggle
  const navToggle = document.getElementById("nav-toggle");
  const navMenu = document.getElementById("nav-links");
  if (navToggle && navMenu) {
    navToggle.addEventListener("click", () => {
      const open = navMenu.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", String(open));
    });
    navMenu.querySelectorAll("a").forEach((a) => {
      a.addEventListener("click", () => {
        navMenu.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // 14. Background Particle Constellation Canvas
  const canvas = document.getElementById("bg-canvas");
  if (canvas) {
    const ctx = canvas.getContext("2d");
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);
    const mouse = { x: width / 2, y: height / 2 };

    const count = Math.min(60, Math.floor((width * height) / 24000));
    const nodes = Array.from({ length: count }, (_, idx) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.55,
      vy: (Math.random() - 0.5) * 0.55,
      r: Math.random() * 1.8 + 1.1,
      phase: Math.random() * Math.PI * 2,
      accent: idx % 5 === 0
    }));

    window.addEventListener("resize", () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    });

    window.addEventListener(
      "mousemove",
      (e) => {
        mouse.x = e.clientX;
        mouse.y = e.clientY;
      },
      { passive: true }
    );

    let tick = 0;
    const draw = () => {
      tick += 0.025;
      ctx.clearRect(0, 0, width, height);
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        a.x += a.vx;
        a.y += a.vy;
        if (a.x < 0 || a.x > width) a.vx *= -1;
        if (a.y < 0 || a.y > height) a.vy *= -1;

        const pulseR = a.r + Math.sin(tick + a.phase) * 0.45;
        ctx.beginPath();
        ctx.arc(a.x, a.y, Math.max(0.6, pulseR), 0, Math.PI * 2);
        ctx.fillStyle = a.accent ? "rgba(200, 75, 49, 0.42)" : "rgba(32, 32, 32, 0.2)";
        ctx.fill();

        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 145) {
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.strokeStyle = `rgba(32, 32, 32, ${(1 - dist / 145) * 0.09})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }

        const mdx = a.x - mouse.x;
        const mdy = a.y - mouse.y;
        const mdist = Math.hypot(mdx, mdy);
        if (mdist < 180) {
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.strokeStyle = `rgba(200, 75, 49, ${(1 - mdist / 180) * 0.26})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }
      requestAnimationFrame(draw);
    };
    draw();
  }
})();

