(() => {
  // 0. 1.2s AI Boot Sequence (Once per Visit)
  const bootCurtain = document.getElementById("boot-curtain");
  const bootBar = document.getElementById("boot-bar-fill");
  const bootPct = document.getElementById("boot-pct");
  const bootSkip = document.getElementById("boot-skip-btn");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (bootCurtain && !sessionStorage.getItem("dg_booted")) {
    if (reducedMotion) {
      sessionStorage.setItem("dg_booted", "1");
      bootCurtain.classList.add("done");
    } else {
      let finished = false;
      const finishBoot = () => {
        if (finished) return;
        finished = true;
        sessionStorage.setItem("dg_booted", "1");
        if (bootBar) bootBar.style.width = "100%";
        if (bootPct) bootPct.textContent = "100%";
        bootCurtain.classList.add("splitting");
        setTimeout(() => bootCurtain.classList.add("done"), 640);
      };

      const start = performance.now();
      const duration = 900;
      const step = (now) => {
        if (finished) return;
        const p = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - p, 2);
        const pct = Math.round(eased * 100);
        if (bootBar) bootBar.style.width = `${pct}%`;
        if (bootPct) bootPct.textContent = `${pct}%`;
        if (p < 1) {
          requestAnimationFrame(step);
        } else {
          setTimeout(finishBoot, 140);
        }
      };
      requestAnimationFrame(step);

      if (bootSkip) bootSkip.addEventListener("click", finishBoot);
      window.addEventListener(
        "keydown",
        (e) => {
          if (e.key === "Escape") finishBoot();
        },
        { once: true }
      );
    }
  }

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
      .map((item, idx) => {
        const isFeatured = idx === 0;
        return `
        <article class="spotlight-card project-card tilt-card reveal ${isFeatured ? "featured" : ""}" style="transition-delay: ${(idx % 3) * 70}ms">
          <div>
            <div class="project-top-row">
              <div class="project-client">${item.client} &bull; ${item.subtitle}</div>
              ${item.impact ? `<span class="impact-pill">${isFeatured ? "★ " : ""}${item.impact}</span>` : ""}
            </div>
            <h4 class="project-title">${item.product || item.client}</h4>
            <div class="project-firm">Engineered at ${item.firm}</div>
          </div>
          <div class="project-story">
            <p class="project-desc">${item.desc}</p>
            ${
              isFeatured && item.bottleneck
                ? `<div class="project-outcome"><strong>SOLVED:</strong> ${item.bottleneck}</div>`
                : ""
            }
          </div>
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
              <button type="button" class="inspect-btn" data-group="${containerId}" data-idx="${idx}">
                Inspect Blueprint &rarr;
              </button>
            </div>
          </div>
        </article>`;
      })
      .join("");
  };

  renderProjectCards(data.pharmaProjects, "pharma-grid");
  renderProjectCards(data.startupProjects, "startups-grid");

  // Blueprint Modal Logic
  const caseBackdrop = document.getElementById("case-backdrop");
  const caseClose = document.getElementById("case-close");
  const openBlueprint = (item) => {
    if (!caseBackdrop || !item) return;
    document.getElementById("case-eyebrow").textContent = `${item.client} // ${item.impact || "SYSTEM BLUEPRINT"}`;
    document.getElementById("case-title").textContent = item.product || item.client;
    document.getElementById("case-meta").innerHTML = `<span>Engineered at <strong>${item.firm}</strong></span><span>${item.subtitle}</span>`;
    document.getElementById("case-bottleneck").textContent = item.bottleneck || item.desc;
    document.getElementById("case-architecture").textContent = item.architecture || item.desc;
    document.getElementById("case-tags").innerHTML = item.tags.map((t) => `<span class="tag">${t}</span>`).join("");
    document.getElementById("case-links").innerHTML = item.links
      .map(
        (l) =>
          `<a class="store-btn" href="${l.url}" target="_blank" rel="noopener noreferrer"><span>${iconForType(l.type)}</span><span>${l.label}</span></a>`
      )
      .join("");
    caseBackdrop.classList.add("open");
    caseBackdrop.setAttribute("aria-hidden", "false");
  };

  const closeBlueprint = () => {
    if (!caseBackdrop) return;
    caseBackdrop.classList.remove("open");
    caseBackdrop.setAttribute("aria-hidden", "true");
  };

  document.addEventListener("click", (e) => {
    const btn = e.target.closest(".inspect-btn");
    if (!btn) return;
    const list = btn.dataset.group === "pharma-grid" ? data.pharmaProjects : data.startupProjects;
    openBlueprint(list[Number(btn.dataset.idx)]);
  });

  if (caseClose) caseClose.addEventListener("click", closeBlueprint);
  if (caseBackdrop) {
    caseBackdrop.addEventListener("click", (e) => {
      if (e.target === caseBackdrop) closeBlueprint();
    });
  }
  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && caseBackdrop && caseBackdrop.classList.contains("open")) {
      closeBlueprint();
    }
  });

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
  const directoryCount = document.getElementById("directory-count");
  const renderDirectory = (query = "") => {
    if (!directoryGrid) return;
    const q = query.trim().toLowerCase();
    const filtered = data.directoryRestaurants.filter(
      (r) => r.name.toLowerCase().includes(q) || r.store.toLowerCase().includes(q)
    );
    if (directoryCount) {
      directoryCount.textContent = `(${filtered.length}/${data.directoryRestaurants.length} Live)`;
    }
    directoryGrid.innerHTML = filtered.length
      ? filtered
          .map(
            (r, idx) => `
          <a class="spotlight-card dir-item reveal visible" style="animation-delay: ${(idx % 8) * 35}ms" href="${r.url}" target="_blank" rel="noopener noreferrer">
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
      if (progress < 1) {
        requestAnimationFrame(frame);
      } else {
        el.classList.add("kpi-pop");
      }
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
        const eyebrow = entry.target.querySelector(".section-eyebrow");
        if (eyebrow && !eyebrow.dataset.scrambled) {
          eyebrow.dataset.scrambled = "1";
          const finalTxt = eyebrow.textContent;
          const glyphs = "01ABCDEF#/$_";
          let frame = 0;
          const iv = setInterval(() => {
            frame++;
            eyebrow.textContent = finalTxt
              .split("")
              .map((ch, idx) => {
                if (ch === " " || idx < frame * 2) return ch;
                return glyphs[Math.floor(Math.random() * glyphs.length)];
              })
              .join("");
            if (frame * 2 >= finalTxt.length) {
              eyebrow.textContent = finalTxt;
              clearInterval(iv);
            }
          }, 22);
        }
        revealObserver.unobserve(entry.target);
      });
    },
    { threshold: 0.12 }
  );

  document.querySelectorAll(".reveal").forEach((el) => revealObserver.observe(el));

  // 12. Spotlight Mouse Glow, 3D Tilt, Magnetic Buttons & Cursor Aura
  const isFinePointer = window.matchMedia("(pointer: fine)").matches;
  let cursorAura = null;
  if (isFinePointer) {
    cursorAura = document.createElement("div");
    cursorAura.className = "cursor-aura";
    document.body.appendChild(cursorAura);

    let ax = window.innerWidth / 2;
    let ay = window.innerHeight / 2;
    let tx = ax;
    let ty = ay;

    const hudCoords = document.getElementById("hud-coords");
    window.addEventListener(
      "mousemove",
      (e) => {
        tx = e.clientX;
        ty = e.clientY;
        const interactive = e.target.closest("a, button, .spotlight-card, input");
        cursorAura.classList.toggle("active", Boolean(interactive));
        if (hudCoords) {
          const px = String(Math.round(e.clientX)).padStart(3, "0");
          const py = String(Math.round(e.clientY)).padStart(3, "0");
          hudCoords.textContent = `X:${px} Y:${py}`;
        }
      },
      { passive: true }
    );

    const loopAura = () => {
      ax += (tx - ax) * 0.16;
      ay += (ty - ay) * 0.16;
      cursorAura.style.transform = `translate3d(${ax}px, ${ay}px, 0)`;
      requestAnimationFrame(loopAura);
    };
    loopAura();

    document.querySelectorAll(".btn, .nav-cta, .tab-btn").forEach((btn) => {
      btn.addEventListener("mousemove", (e) => {
        const rect = btn.getBoundingClientRect();
        const dx = e.clientX - (rect.left + rect.width / 2);
        const dy = e.clientY - (rect.top + rect.height / 2);
        btn.style.transform = `translate(${dx * 0.18}px, ${dy * 0.18}px)`;
      });
      btn.addEventListener("mouseleave", () => {
        btn.style.transform = "";
      });
    });
  }

  document.addEventListener("mousemove", (e) => {
    const card = e.target.closest(".spotlight-card");
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    card.style.setProperty("--mx", `${x}px`);
    card.style.setProperty("--my", `${y}px`);

    if (card.classList.contains("tilt-card") || card.classList.contains("hud-card")) {
      const strength = card.classList.contains("hud-card") ? 5 : 9;
      const rx = ((y / rect.height) - 0.5) * -strength;
      const ry = ((x / rect.width) - 0.5) * strength;
      card.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-4px)`;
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

  const orbs = document.querySelectorAll(".ambient-orb");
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
      if (orbs.length) {
        orbs[0].style.transform = `translate3d(0, ${scrollTop * 0.06}px, 0)`;
        if (orbs[1]) orbs[1].style.transform = `translate3d(0, ${-scrollTop * 0.05}px, 0)`;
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

    const count = Math.min(76, Math.floor((width * height) / 19000));
    const nodes = Array.from({ length: count }, (_, idx) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.72,
      vy: (Math.random() - 0.5) * 0.72,
      r: Math.random() * 2 + 1.1,
      phase: Math.random() * Math.PI * 2,
      accent: idx % 4 === 0
    }));
    const ripples = [];
    const signals = [];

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

    window.addEventListener(
      "click",
      (e) => {
        ripples.push({ x: e.clientX, y: e.clientY, r: 4, alpha: 0.48 });
      },
      { passive: true }
    );

    let tick = 0;
    const draw = () => {
      tick += 0.035;
      ctx.clearRect(0, 0, width, height);

      // Click shockwave ripples
      for (let k = ripples.length - 1; k >= 0; k--) {
        const rp = ripples[k];
        rp.r += 4.5;
        rp.alpha *= 0.94;
        ctx.beginPath();
        ctx.arc(rp.x, rp.y, rp.r, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(200, 75, 49, ${rp.alpha})`;
        ctx.lineWidth = 1.6;
        ctx.stroke();
        if (rp.alpha < 0.02) ripples.splice(k, 1);
      }

      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        // Subtle mouse swirl/repulsion
        const mdx = a.x - mouse.x;
        const mdy = a.y - mouse.y;
        const mdist = Math.hypot(mdx, mdy);
        if (mdist < 140 && mdist > 1) {
          a.x += (mdx / mdist) * 0.45;
          a.y += (mdy / mdist) * 0.45;
        }

        a.x += a.vx;
        a.y += a.vy;
        if (a.x < 0 || a.x > width) a.vx *= -1;
        if (a.y < 0 || a.y > height) a.vy *= -1;

        const pulseR = a.r + Math.sin(tick + a.phase) * 0.65;
        ctx.beginPath();
        ctx.arc(a.x, a.y, Math.max(0.6, pulseR), 0, Math.PI * 2);
        ctx.fillStyle = a.accent ? "rgba(200, 75, 49, 0.55)" : "rgba(32, 32, 32, 0.24)";
        ctx.fill();

        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 155) {
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.strokeStyle =
              a.accent || b.accent
                ? `rgba(200, 75, 49, ${(1 - dist / 155) * 0.14})`
                : `rgba(32, 32, 32, ${(1 - dist / 155) * 0.11})`;
            ctx.lineWidth = 1;
            ctx.stroke();

            if (signals.length < 18 && Math.random() < 0.0025) {
              signals.push({ a, b, t: 0, speed: 0.025 + Math.random() * 0.03 });
            }
          }
        }

        if (mdist < 195) {
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.strokeStyle = `rgba(200, 75, 49, ${(1 - mdist / 195) * 0.34})`;
          ctx.lineWidth = 1.1;
          ctx.stroke();
        }
      }

      // Firing neural synapse packets
      for (let s = signals.length - 1; s >= 0; s--) {
        const sig = signals[s];
        sig.t += sig.speed;
        const sx = sig.a.x + (sig.b.x - sig.a.x) * sig.t;
        const sy = sig.a.y + (sig.b.y - sig.a.y) * sig.t;
        ctx.beginPath();
        ctx.arc(sx, sy, 2.3, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(200, 75, 49, 0.85)";
        ctx.fill();
        if (sig.t >= 1) signals.splice(s, 1);
      }

      requestAnimationFrame(draw);
    };
    draw();
  }

  // 15. Interactive DEBADRITA_AI Neural Concierge
  const aiFab = document.getElementById("ai-fab");
  const aiDrawer = document.getElementById("ai-drawer");
  const aiClose = document.getElementById("ai-close");
  const aiForm = document.getElementById("ai-form");
  const aiInput = document.getElementById("ai-input");
  const aiMessages = document.getElementById("ai-messages");
  const aiChips = document.getElementById("ai-chips");

  if (aiFab && aiDrawer && aiMessages) {
    const toggleDrawer = (open) => {
      const next = typeof open === "boolean" ? open : !aiDrawer.classList.contains("open");
      aiDrawer.classList.toggle("open", next);
      aiDrawer.setAttribute("aria-hidden", String(!next));
      aiFab.setAttribute("aria-expanded", String(next));
      if (next && aiInput) setTimeout(() => aiInput.focus(), 160);
    };

    aiFab.addEventListener("click", () => toggleDrawer());
    if (aiClose) aiClose.addEventListener("click", () => toggleDrawer(false));

    const buildReply = (query) => {
      const q = query.toLowerCase();
      if (q.includes("pharma") || q.includes("ai") || q.includes("cipla") || q.includes("lupin") || q.includes("uprana")) {
        return `At Indus Net Technologies (Forward Deployed Track), Debadrita shipped enterprise apps for Cipla (MiCipla), Lupin Diagnostics (LupiGo, LupiHC), Neuland Labs, Unipath Labs, and the Uprana.org on-site AI platform.`;
      }
      if (q.includes("stack") || q.includes("tech") || q.includes("react") || q.includes("node") || q.includes("mongo")) {
        return `Core stack: React, React Native, TypeScript/JavaScript, Redux, Node.js, Express, MongoDB, PostgreSQL, MySQL, Firebase, and AWS—plus NFC hardware, OCR, Zoom SDK, and context-aware AI grounding.`;
      }
      if (q.includes("contact") || q.includes("hire") || q.includes("email") || q.includes("linkedin")) {
        return `Reach Debadrita directly at debadrita.ghosh2010@gmail.com or connect on LinkedIn (linkedin.com/in/developedbydeb). He is a Full-Stack FDE focused on eliminating operational bottlenecks.`;
      }
      if (q.includes("restaurant") || q.includes("hospitality") || q.includes("store")) {
        return `Debadrita shipped 15+ restaurant brand ecosystems (30+ Google Play & Apple App Store deployments) during his time at SentientGeeks, plus TapApp with 10,000+ Play Store installs.`;
      }
      return `Debadrita Ghosh is a Full-Stack FDE with 5+ years of full-time consultancy experience (INT, SentientGeeks, BrewApps, BFC Tech), 40+ production apps shipped, and #15/90 rank in the INT company-wide hackathon.`;
    };

    const appendQuery = (text) => {
      const clean = text.trim();
      if (!clean) return;

      const userEl = document.createElement("div");
      userEl.className = "ai-msg user";
      userEl.textContent = clean;
      aiMessages.appendChild(userEl);

      const botEl = document.createElement("div");
      botEl.className = "ai-msg bot";
      botEl.innerHTML = `<span class="ai-msg-tag">DEBADRITA_AI // RESPONSE</span><p></p>`;
      const pEl = botEl.querySelector("p");
      aiMessages.appendChild(botEl);
      aiMessages.scrollTop = aiMessages.scrollHeight;

      const reply = buildReply(clean);
      let idx = 0;
      const stream = setInterval(() => {
        idx += 2;
        pEl.textContent = reply.slice(0, idx);
        aiMessages.scrollTop = aiMessages.scrollHeight;
        if (idx >= reply.length) clearInterval(stream);
      }, 14);
    };

    if (aiForm && aiInput) {
      aiForm.addEventListener("submit", (e) => {
        e.preventDefault();
        appendQuery(aiInput.value);
        aiInput.value = "";
      });
    }

    if (aiChips) {
      aiChips.querySelectorAll(".ai-chip").forEach((chip) => {
        chip.addEventListener("click", () => {
          appendQuery(chip.dataset.query || chip.textContent);
        });
      });
    }
  }

  // 16. Engineering Command Palette (Cmd+K / Ctrl+K)
  const cmdTrigger = document.getElementById("cmd-trigger");
  const cmdBackdrop = document.getElementById("cmd-backdrop");
  const cmdInput = document.getElementById("cmd-input");
  const cmdResults = document.getElementById("cmd-results");

  if (cmdBackdrop && cmdInput && cmdResults) {
    const jumpTo = (hash, tab) => {
      if (tab) {
        const targetTab = document.querySelector(`.tab-btn[data-tab="${tab}"]`);
        if (targetTab) targetTab.click();
      }
      const el = document.querySelector(hash);
      if (el) el.scrollIntoView({ behavior: "smooth" });
    };

    const commands = [
      {
        badge: "AI",
        title: "Ask DEBADRITA_AI Concierge",
        sub: "Neural Assistant",
        keywords: "ai chat assistant neural ask",
        run: () => {
          if (aiFab) aiFab.click();
        }
      },
      {
        badge: "COPY",
        title: "Copy Email (debadrita.ghosh2010@gmail.com)",
        sub: "Clipboard",
        keywords: "email copy contact mail hire",
        run: () => {
          if (navigator.clipboard) {
            navigator.clipboard.writeText("debadrita.ghosh2010@gmail.com").catch(() => {});
          }
          if (cmdTrigger) {
            const orig = cmdTrigger.innerHTML;
            cmdTrigger.innerHTML = `<span style="color: var(--burnt-red)">EMAIL COPIED &#10003;</span>`;
            setTimeout(() => (cmdTrigger.innerHTML = orig), 1800);
          }
        }
      },
      {
        badge: "NAV",
        title: "00 // Hero & Overview",
        sub: "#hero",
        keywords: "hero top overview home",
        run: () => jumpTo("#hero")
      },
      {
        badge: "NAV",
        title: "01 // Full-Stack FDE Methodology",
        sub: "#methodology",
        keywords: "methodology roi audit workflow",
        run: () => jumpTo("#methodology")
      },
      {
        badge: "NAV",
        title: "02 // Career & Consultancies (INT, SentientGeeks, BrewApps, BFC)",
        sub: "#career",
        keywords: "career consultancies int sentientgeeks brewapps bfc",
        run: () => jumpTo("#career")
      },
      {
        badge: "NAV",
        title: "03 // Shipped Ecosystems (40+ Apps)",
        sub: "#projects",
        keywords: "projects shipped apps portfolio",
        run: () => jumpTo("#projects", "all")
      },
      {
        badge: "TAB",
        title: "Filter: Pharma & Healthcare (6)",
        sub: "Group 01",
        keywords: "pharma healthcare cipla lupin neuland unipath",
        run: () => jumpTo("#projects", "pharma")
      },
      {
        badge: "TAB",
        title: "Filter: Startups & AI (6)",
        sub: "Group 02",
        keywords: "startups ai uprana tapapp gobyhomes letsconnect go2work",
        run: () => jumpTo("#projects", "startups")
      },
      {
        badge: "TAB",
        title: "Filter: Hospitality Ecosystem (32)",
        sub: "Group 03",
        keywords: "hospitality restaurant food",
        run: () => jumpTo("#projects", "hospitality")
      },
      {
        badge: "NAV",
        title: "04 // Core Tech Stack & Tools",
        sub: "#stack",
        keywords: "tech stack react native node express mongodb",
        run: () => jumpTo("#stack")
      },
      {
        badge: "NAV",
        title: "05 // Let's Talk / Contact",
        sub: "#contact",
        keywords: "contact hire talk",
        run: () => jumpTo("#contact")
      },
      {
        badge: "EXT",
        title: "Open LinkedIn Profile",
        sub: "External",
        keywords: "linkedin profile",
        run: () => window.open("https://www.linkedin.com/in/developedbydeb/", "_blank", "noopener,noreferrer")
      },
      {
        badge: "EXT",
        title: "Open GitHub Repositories",
        sub: "External",
        keywords: "github repos code",
        run: () => window.open("https://github.com/DebadritaGhosh?tab=repositories", "_blank", "noopener,noreferrer")
      }
    ];

    // Index all 40+ apps from PORTFOLIO_DATA
    [...data.pharmaProjects, ...data.startupProjects].forEach((p) => {
      const primaryLink = p.links && p.links[0] ? p.links[0].url : "#projects";
      commands.push({
        badge: "APP",
        title: `${p.product || p.client} — ${p.subtitle}`,
        sub: p.firm,
        keywords: `${p.client} ${p.product || ""} ${p.subtitle} ${p.tags.join(" ")}`,
        run: () => window.open(primaryLink, "_blank", "noopener,noreferrer")
      });
    });

    data.flagshipRestaurants.forEach((r) => {
      commands.push({
        badge: "APP",
        title: `${r.name} (${r.cuisine})`,
        sub: "Flagship iOS & Android",
        keywords: `${r.name} ${r.cuisine} restaurant`,
        run: () => window.open(r.android, "_blank", "noopener,noreferrer")
      });
    });

    data.directoryRestaurants.forEach((r) => {
      commands.push({
        badge: r.type === "play" ? "PLAY" : "iOS",
        title: r.name,
        sub: r.store,
        keywords: `${r.name} ${r.store} restaurant`,
        run: () => window.open(r.url, "_blank", "noopener,noreferrer")
      });
    });

    let activeIdx = 0;
    let filteredCmds = commands;

    const renderCmds = (q = "") => {
      const query = q.trim().toLowerCase();
      filteredCmds = query
        ? commands.filter(
            (c) =>
              c.title.toLowerCase().includes(query) ||
              c.sub.toLowerCase().includes(query) ||
              c.keywords.toLowerCase().includes(query)
          )
        : commands.slice(0, 12);

      activeIdx = 0;
      cmdResults.innerHTML = filteredCmds.length
        ? filteredCmds
            .slice(0, 18)
            .map(
              (c, i) => `
              <button type="button" class="cmd-item ${i === 0 ? "selected" : ""}" data-idx="${i}" role="option">
                <span class="cmd-item-left">
                  <span class="cmd-badge">${c.badge}</span>
                  <span class="cmd-title">${c.title}</span>
                </span>
                <span class="cmd-sub">${c.sub}</span>
              </button>`
            )
            .join("")
        : `<div class="cmd-empty">No matching commands or apps for "${q}"</div>`;

      cmdResults.querySelectorAll(".cmd-item").forEach((el) => {
        el.addEventListener("click", () => {
          const item = filteredCmds[Number(el.dataset.idx)];
          closeCmd();
          if (item) item.run();
        });
      });
    };

    const openCmd = () => {
      cmdBackdrop.classList.add("open");
      cmdBackdrop.setAttribute("aria-hidden", "false");
      cmdInput.value = "";
      renderCmds("");
      setTimeout(() => cmdInput.focus(), 40);
    };

    const closeCmd = () => {
      cmdBackdrop.classList.remove("open");
      cmdBackdrop.setAttribute("aria-hidden", "true");
    };

    if (cmdTrigger) cmdTrigger.addEventListener("click", openCmd);
    cmdBackdrop.addEventListener("click", (e) => {
      if (e.target === cmdBackdrop) closeCmd();
    });
    cmdInput.addEventListener("input", (e) => renderCmds(e.target.value));

    window.addEventListener("keydown", (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (cmdBackdrop.classList.contains("open")) closeCmd();
        else openCmd();
        return;
      }

      if (!cmdBackdrop.classList.contains("open")) return;

      const items = cmdResults.querySelectorAll(".cmd-item");
      if (e.key === "Escape") {
        e.preventDefault();
        closeCmd();
      } else if (e.key === "ArrowDown" && items.length) {
        e.preventDefault();
        items[activeIdx]?.classList.remove("selected");
        activeIdx = (activeIdx + 1) % items.length;
        items[activeIdx].classList.add("selected");
        items[activeIdx].scrollIntoView({ block: "nearest" });
      } else if (e.key === "ArrowUp" && items.length) {
        e.preventDefault();
        items[activeIdx]?.classList.remove("selected");
        activeIdx = (activeIdx - 1 + items.length) % items.length;
        items[activeIdx].classList.add("selected");
        items[activeIdx].scrollIntoView({ block: "nearest" });
      } else if (e.key === "Enter" && items.length) {
        e.preventDefault();
        const item = filteredCmds[activeIdx];
        closeCmd();
        if (item) item.run();
      }
    });
  }
})();

