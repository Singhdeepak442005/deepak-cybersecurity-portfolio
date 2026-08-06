/**
 * Interactive Terminal Portfolio Script
 * All dynamic content is driven by PORTFOLIO_DATA from data.js.
 */

(function () {
  "use strict";

  const D = PORTFOLIO_DATA;
  const hostname = D.personal.hostname;

  /* ================================================================
   *  TERMINAL STATE
   * ================================================================ */
  const TerminalState = {
    history: [],
    historyIndex: -1,
    currentInput: "",
    commands: [],
    isOpen: false,
    isAnimating: false,
    currentPath: "~", // Track current virtual directory
  };

  /* ================================================================
   *  1. META TAGS & LINKS
   * ================================================================ */
  function applyMeta() {
    const m = D.meta;
    document.title = m.title;
    setMeta("description", m.description);
    setMeta("keywords", m.keywords);
    setMeta("author", m.author);
    setMeta("twitter:title", m.title);
    setMeta("twitter:description", m.ogDescription);
    setMeta("og:title", m.ogTitle);
    setMeta("og:description", m.ogDescription);
    setMeta("og:url", m.ogUrl);
    const canonical = document.querySelector('link[rel="canonical"]');
    if (canonical) canonical.setAttribute("href", m.canonical);
  }

  function setMeta(name, content) {
    let el =
      document.querySelector(`meta[name="${name}"]`) ||
      document.querySelector(`meta[property="${name}"]`);
    if (el) el.setAttribute("content", content);
  }

  function applyPrompts() {
    const promptHtml = `┌──(${hostname}㉿portfolio)-[${TerminalState.currentPath}]<br>└─$`;
    const termPrompt = document.getElementById("terminal-prompt-text");
    if (termPrompt) termPrompt.innerHTML = promptHtml;
  }

  function updateTerminalPrompt() {
    // Update the header prompt
    const headerPromptHtml = `┌──(${hostname}㉿portfolio)-[${TerminalState.currentPath}]<br>└─$`;
    const termPrompt = document.getElementById("terminal-prompt-text");
    if (termPrompt) termPrompt.innerHTML = headerPromptHtml;
  }

  /* ================================================================
   *  2. DYNAMIC CONTENT RENDERING
   * ================================================================ */
  function renderProjects() {
    const container = document.getElementById("projects-content");
    if (!container) return;
    ensureWindowStructure(container);
    container.innerHTML = D.projects
      .map((p, index) => {
        const hasUrl = p.url && String(p.url).trim().length > 0;
        const safeUrl = hasUrl ? p.url : "#";
        const disabledClass = hasUrl ? "" : " proj-card-no-url";
        return `
      <a href="${safeUrl}" class="proj-card${disabledClass}" data-project-index="${index}" ${hasUrl ? 'target="_blank" rel="noopener noreferrer"' : ""}>
        <div class="proj-card-icon" style="background:${p.iconBg}">${p.icon}</div>
        <div class="proj-card-info">
          <h4>${p.title}</h4>
          <p>${p.description}</p>
          <span class="proj-lang">
            <span class="lang-dot" style="background-color:${p.langColor}"></span>${p.language}
          </span>
        </div>
        <div class="proj-card-arrow">&rarr;</div>
      </a>`;
      })
      .join("");

    container.querySelectorAll('.proj-card').forEach((card) => {
      card.addEventListener('click', (event) => {
        event.preventDefault();
      });
    });
  }

  function renderExperience() {
    const container = document.getElementById("experience-content");
    if (!container) return;
    ensureWindowStructure(container);
    if (!Array.isArray(D.experience) || D.experience.length === 0) {
      container.innerHTML = "<div class='exp-item'><div class='exp-body'>No experience records available.</div></div>";
      return;
    }
    container.innerHTML = D.experience
      .map(
        (e) => `
      <div class="exp-item">
        <div class="exp-header">
          <div class="exp-company-logo" style="background:${e.logoBg}">${e.initials}</div>
          <div class="exp-body">
            <h3>${e.company} <span class="emp-type">&middot; ${e.type}</span></h3>
            ${e.roles
              .map(
                (r) => `
              <div class="role-block">
                <span class="role-title">${r.title}</span>
                <span class="dates">${r.dates}</span>
              </div>`
              )
              .join("")}
            ${e.skills ? `<div class="exp-skills">${e.skills}</div>` : ""}
          </div>
        </div>
      </div>`
      )
      .join("");
  }

  function ensureWindowStructure(container) {
    if (!container || !container.parentElement) return;
    const parent = container.parentElement;
    const windowRoot = container.closest('.projects-window, .experience-window, .education-window, .certifications-window, .terminal, .dynamic-window, .browser-window') || parent;
    if (!windowRoot) return;
    if (!windowRoot.classList.contains('window')) {
      windowRoot.classList.add('window');
    }
    if (parent.classList.contains('window-content')) return;

    const wrapper = document.createElement('div');
    wrapper.className = 'window-content';
    windowRoot.insertBefore(wrapper, container);
    wrapper.appendChild(container);
  }

  function renderEducation() {
    const container = document.getElementById("education-content");
    if (!container) return;
    ensureWindowStructure(container);
    if (!Array.isArray(D.education) || D.education.length === 0) {
      container.innerHTML = "<div class='exp-item'><div class='exp-body'>No education records available.</div></div>";
      return;
    }
    container.innerHTML = D.education
      .map(
        (e) => `
      <div class="exp-item">
        <div class="exp-header">
          <div class="exp-company-logo" style="background:${e.logoBg}">${e.initials}</div>
          <div class="exp-body">
            <h3>${e.institution}</h3>
            <div class="role-block">
              <span class="role-title">${e.degree}</span>
              <span class="dates">${e.dates}</span>
            </div>
            ${e.skills ? `<div class="exp-skills">${e.skills}</div>` : ""}
          </div>
        </div>
      </div>`
      )
      .join("");
  }

  function normalizeAssetPath(path) {
    if (!path) return "";
    try {
      return encodeURI(decodeURI(path));
    } catch (e) {
      return encodeURI(path);
    }
  }

  async function verifyAssetPathExists(path) {
    if (!path) return false;
    try {
      const response = await fetch(path, { method: "HEAD", cache: "no-store" });
      return response.ok;
    } catch (error) {
      return false;
    }
  }

  function getCertificateFallbacks() {
    const fallbackPaths = [
      "assets/certificates/Cybersecurity Career Starter Certification (CCSC).pdf",
      "assets/certificates/Endpoint_Security.pdf",
      "assets/certificates/Ethical_Hacker.pdf",
      "assets/certificates/Ethical_Hacking.pdf",
      "assets/certificates/THM.pdf",
      "assets/certificates/NMAP Mastery.pdf",
      "assets/certificates/WebHack_for_Ethical_Hacking.pdf",
      "assets/certificates/Web_Hacking_for_Beginners.pdf",
      "assets/certificates/WORKSHOP on CSF.pdf",
      "assets/certificates/Java Training (IIT Bombay).pdf",
      // "assets/certificates/LaTex_Traning(IIT Bombay).jpeg",
      "assets/certificates/Hackathon.pdf",
      "assets/certificates/Tata_Cruible_Prelims_Level1.pdf",
      "assets/certificates/VAC Python Certificate.pdf",
      // "assets/certificates/AI Cybersecurity Beginners - Certificate.pdf",
    ];
    return fallbackPaths.map((path) => {
      const filename = path.split('/').pop() || path;
      return {
        image: path,
        caption: filename.replace(/\.pdf$/i, "").replace(/_/g, " "),
        description: "",
        path: normalizeAssetPath(path),
        type: "pdf",
      };
    });
  }

  async function loadCertificatesManifest() {
    try {
      const res = await fetch("assets/certificates/certificates.json", { cache: "no-store" });
      if (!res.ok) throw new Error("no manifest");
      const manifest = await res.json();
      if (Array.isArray(manifest) && manifest.length > 0) {
        const loaded = await Promise.all(
          manifest.map(async (c) => {
            const pdfPath = c.path || c.image || "";
            const normalizedPath = normalizeAssetPath(pdfPath);
            const pathExists = await verifyAssetPathExists(normalizedPath);
            if (!pathExists) {
              console.warn("Certificate path verification failed:", normalizedPath, c.caption || c.title);
            }
            const isDefaultThumb = c.thumb === "assets/template/certifications.svg";
            return {
              image: c.type === "pdf"
                ? (isDefaultThumb ? normalizedPath : c.thumb || normalizedPath)
                : c.thumb || c.image || normalizedPath || "assets/template/certifications.svg",
              caption: c.caption || c.title || "Certificate",
              description: c.description || "",
              path: normalizedPath,
              type: c.type || (normalizedPath.toLowerCase().endsWith(".pdf") ? "pdf" : "image"),
            };
          })
        );
        D.certifications = loaded;
        console.log("Certificates loaded:", D.certifications.length);
        return;
      }
    } catch (e) {
      // Fetch failed, use fallback list instead of leaving old embedded list
    }
    D.certifications = getCertificateFallbacks();
    console.log("Certificates loaded:", D.certifications.length);
  }

  function renderCertifications() {
    const grid = document.getElementById("cert-grid");
    if (!grid) return;
    const items = Array.isArray(D.certifications) ? D.certifications : [];
    console.log("Certificates loaded:", items.length);
    grid.innerHTML = items
      .map((c, i) => {
        console.log("Rendering:", c.caption);
        const isPdf = (c.type === "pdf" || (c.path && c.path.toLowerCase().endsWith('.pdf')));
        const thumbSource = c.path ? normalizeAssetPath(c.path) : normalizeAssetPath(c.image || "");
        const previewHtml = isPdf
          ? `<object class="cert-preview" data="${thumbSource}" type="application/pdf">
               <img src="assets/template/certifications.svg" alt="${c.caption || "Certificate"}" />
             </object>`
          : `<img src="${c.image || "assets/template/certifications.svg"}" alt="${c.caption || ""}">`;
        return `
      <div class="cert-file" data-index="${i}" data-type="${c.type || "image"}" data-path="${thumbSource}" data-desc="${(c.description || "").replace(/\"/g, '&quot;')}">
        <div class="cert-file-thumb">
          ${previewHtml}
        </div>
        <span class="cert-file-name">${c.caption || ""}</span>
      </div>`;
      })
      .join("");

    grid.querySelectorAll(".cert-file").forEach((el) => {
      el.addEventListener("click", () => openLightbox(parseInt(el.dataset.index, 10)));
    });
  }

  /* ================================================================
   *  3. BOOT ANIMATION
   * ================================================================ */
  window.addEventListener("load", function () {
    const overlay = document.getElementById("booting-overlay");

    const bootLines = [
      "[    0.000000] Linux version 6.6.8-arch1-1 (linux@archlinux) (gcc (GCC) 13.2.1)",
      "[    0.000000] Command line: BOOT_IMAGE=/vmlinuz-linux root=UUID=xxxx rw quiet",
      "[    0.012847] BIOS-provided physical RAM map:",
      "[    0.012849] BIOS-e820: [mem 0x00000000-0x0009fbff] usable",
      "[    0.012853] BIOS-e820: [mem 0x00100000-0xdffeffff] usable",
      "[    0.092341] NX (Execute Disable) protection: active",
      "[    0.115678] SMBIOS 3.4.0 present.",
      "[    0.238412] ACPI: Core revision 20230628",
      "[    0.241234] ACPI: AML tables loaded",
      "[    0.412934] Kernel command line processed",
      "[    0.558901] Memory: 16GB available",
      "[    0.771234] PCI: Using configuration type 1",
      "[    0.889123] HugeTLB: registered 2.00 MiB page size",
      "[    1.012345] ACPI: Interpreter enabled",
      "[    1.067890] ACPI: PM: (supports S0 S3 S4 S5)",
      "[    1.234567] PCI: Probing PCI hardware",
      "[    1.443214] EXT4-fs (sda1): mounted filesystem",
      "[    1.556789] VFS: Mounted root filesystem",
      "[    1.667234] random: crng init done",
      "[    1.778123] Freeing unused kernel memory",
      "",
      "systemd[1]: systemd 255 running in system mode",
      "systemd[1]: Detected virtualization kvm.",
      "systemd[1]: Detected architecture x86-64.",
      `systemd[1]: Hostname set to <${hostname}>.`,
      "[  OK  ] Mounted /boot.",
      "[  OK  ] Reached target Local File Systems.",
      "[  OK  ] Started Rule-based Manager for Device Events.",
      "[  OK  ] Found device /dev/ttyS0.",
      "[  OK  ] Started D-Bus System Message Bus.",
      "[  OK  ] Started Network Manager.",
      "[  OK  ] Started Getty on tty1.",
      "[  OK  ] Reached target Login Prompts.",
      "[  OK  ] Started OpenSSH Daemon.",
      "[  OK  ] Reached target Multi-User System.",
      "[  OK  ] Reached target Graphical Interface.",
      "",
      `${hostname} login:`,
    ];

    let lineIndex = 0;

    function displayNextLine() {
      if (lineIndex < bootLines.length) {
        const line = document.createElement("div");
        line.textContent = bootLines[lineIndex];
        overlay.appendChild(line);
        overlay.scrollTop = overlay.scrollHeight;
        lineIndex++;
        setTimeout(displayNextLine, Math.floor(Math.random() * 200));
      } else {
        setTimeout(() => {
          overlay.style.display = "none";
          document.querySelector(".desktop").classList.add("visible");
          // Do not auto-open terminal after boot; user opens it manually
        }, 800);
      }
    }

    displayNextLine();
  });

  /* ================================================================
   *  4. WINDOW MANAGEMENT
   * ================================================================ */
  const WindowManager = {
    windows: new Map(),
    zIndexCounter: 100,
    activeWindow: null,

    register(windowId, config) {
      this.windows.set(windowId, {
        id: windowId,
        element: document.getElementById(windowId),
        ...config,
        isOpen: false,
        isMinimized: false,
        isMaximized: false,
        position: null,
      });
    },

    open(windowId) {
      const win = this.windows.get(windowId);
      if (!win) return;
      
      const el = win.element;
      if (!el) return;

      if (windowId === "experience-window") {
        renderExperience();
      }
      if (windowId === "education-window") {
        renderEducation();
      }

      // Unminimize if minimized
      if (win.isMinimized) {
        el.classList.remove("minimized");
        win.isMinimized = false;
      }

      // Show window.
      el.classList.remove("closing");
      el.style.removeProperty("display");
      el.style.display = "block";
      el.classList.remove("maximized");
      setTimeout(() => el.classList.add("open"), 10);
      
      win.isOpen = true;
      this.focus(windowId);
    },

    close(windowId) {
      const win = this.windows.get(windowId);
      if (!win) return;

      const el = win.element;
      if (!el) return;

      // Restore original window style if it was maximized before closing.
      if (win.isMaximized && win.savedStyle !== undefined) {
        el.style.cssText = win.savedStyle;
        win.savedStyle = undefined;
      }

      // Fade out window without shrinking to a small centered icon.
      el.classList.add("closing");
      el.classList.remove("open", "maximized");
      setTimeout(() => {
        el.style.setProperty("display", "none", "important");
        el.classList.remove("closing");
        win.isOpen = false;
        win.isMaximized = false;
      }, 400);
    },

    minimize(windowId) {
      const win = this.windows.get(windowId);
      if (!win) return;

      const el = win.element;
      if (!el) return;

      el.classList.remove("open");
      el.classList.add("minimized");
      win.isMinimized = true;
    },

    maximize(windowId) {
      const win = this.windows.get(windowId);
      if (!win) return;

      const el = win.element;
      if (!el) return;

      if (win.isMaximized) {
        if (win.savedStyle !== undefined) {
          el.style.cssText = win.savedStyle;
        }
        el.classList.remove("maximized");
        win.isMaximized = false;
      } else {
        win.savedStyle = el.style.cssText || "";
        el.classList.add("maximized");
        el.style.position = "fixed";
        if (win.fixedSize) {
          el.style.top = "50%";
          el.style.left = "50%";
          el.style.transform = "translate(-50%, -50%)";
          el.style.width = "820px";
          el.style.height = "520px";
          el.style.maxWidth = "820px";
          el.style.maxHeight = "520px";
          el.style.minWidth = "820px";
          el.style.minHeight = "520px";
        } else {
          el.style.top = "0";
          el.style.left = "0";
          el.style.width = "100vw";
          el.style.height = "100vh";
          el.style.transform = "none";
          el.style.maxWidth = "none";
          el.style.maxHeight = "none";
        }
        win.isMaximized = true;
      }
    },

    focus(windowId) {
      const win = this.windows.get(windowId);
      if (!win) return;

      // Remove active from all windows
      this.windows.forEach((w) => {
        if (w.element) w.element.classList.remove("active");
      });

      // Add active to this window
      if (win.element) {
        win.element.classList.add("active");
        win.element.style.zIndex = ++this.zIndexCounter;
      }

      this.activeWindow = windowId;
    },

    isOpen(windowId) {
      const win = this.windows.get(windowId);
      return win ? win.isOpen : false;
    },

    createDynamic(id, title, url, options = {}) {
      const container = document.getElementById("dynamic-windows");
      if (!container) return;

      // Check if window already exists - if so, just focus it
      const existing = this.windows.get(id);
      if (existing && existing.element) {
        this.open(id);
        return existing.element;
      }

      // Create new window with smaller size
      const win = document.createElement("div");
      win.id = id;
      win.className = "dynamic-window draggable-window";
      win.style.cssText = `
        left: ${options.left || 150}px;
        top: ${options.top || 100}px;
        width: ${options.width || 600}px;
        height: ${options.height || 380}px;
      `;

      win.innerHTML = `
        <div class="window-header drag-handle">
          <div class="button red close-btn" title="Close"></div>
          <span class="window-title">${title}</span>
          <div class="window-controls">
            <div class="button yellow minimize-btn" title="Minimize"></div>
            <div class="button green maximize-btn" title="Maximize"></div>
          </div>
        </div>
        <div class="window-content">
          <iframe src="${url}" sandbox="allow-same-origin allow-scripts allow-forms allow-popups"></iframe>
        </div>
      `;

      container.appendChild(win);

      // Register window
      this.windows.set(id, {
        id,
        element: win,
        isOpen: true,
        isMinimized: false,
        isMaximized: false,
        isDynamic: true,
      });

      // Make draggable
      makeDraggable(win);

      // Bind controls
      const closeBtn = win.querySelector(".close-btn");
      const minimizeBtn = win.querySelector(".minimize-btn");
      const maximizeBtn = win.querySelector(".maximize-btn");

      closeBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        this.closeDynamic(id);
      });

      minimizeBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        this.minimize(id);
      });

      maximizeBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        this.maximize(id);
      });

      // Focus on click
      win.addEventListener("mousedown", () => this.focus(id));

      this.focus(id);
      return win;
    },

    // Create or focus a browser-style window with navigation controls
    createBrowserWindow(id, title, url, options = {}) {
      const container = document.getElementById("dynamic-windows");
      if (!container) return;

      // Reuse if exists
      const existing = this.windows.get(id);
      const normalizedUrl = (() => {
        const raw = (url || '').trim();
        if (!raw) return '';
        if (/^https?:\/\//i.test(raw) || raw.startsWith('about:') || raw.startsWith('/') || raw.startsWith('./') || raw.startsWith('../')) {
          return raw;
        }
        return `https://${raw}`;
      })();

      if (existing && existing.element) {
        const iframe = existing.element.querySelector('iframe');
        if (normalizedUrl && iframe) {
          const currentUrl = iframe.src || '';
          if (currentUrl !== normalizedUrl) {
            existing.history = existing.history || [];
            existing.history.push(normalizedUrl);
            existing.historyIndex = existing.history.length - 1;
            iframe.src = normalizedUrl;
          }
        }
        this.open(id);
        return existing.element;
      }

      const win = document.createElement("div");
      win.id = id;
      win.className = "dynamic-window browser-window draggable-window";
      win.style.cssText = `
        left: ${options.left || 80}px;
        top: ${options.top || 60}px;
        width: ${options.width || Math.floor(window.innerWidth * 0.9)}px;
        height: ${options.height || Math.floor(window.innerHeight * 0.85)}px;
      `;

      win.innerHTML = `
        <div class="window-header drag-handle">
          <div class="button red close-btn" title="Close"></div>
          <span class="window-title">${title}</span>
          <div class="window-controls">
            <div class="button yellow minimize-btn" title="Minimize"></div>
            <div class="button green maximize-btn" title="Maximize"></div>
          </div>
        </div>
        <div class="browser-toolbar">
          <div class="nav-left">
            <button class="nav-btn back-btn" title="Back">&#8592;</button>
            <button class="nav-btn forward-btn" title="Forward">&#8594;</button>
            <button class="nav-btn reload-btn" title="Refresh">&#8635;</button>
          </div>
          <div class="address-bar">
            <input class="address-input" type="text" value="${normalizedUrl}" placeholder="Enter URL or search...">
            <div class="loading-indicator" aria-hidden="true"></div>
          </div>
        </div>
        <div class="window-content browser-content">
          <iframe src="${normalizedUrl || 'about:blank'}" sandbox="allow-same-origin allow-scripts allow-forms allow-popups" frameborder="0"></iframe>
        </div>
      `;

      container.appendChild(win);

      // Register window and history
      this.windows.set(id, {
        id,
        element: win,
        isOpen: true,
        isMinimized: false,
        isMaximized: false,
        isDynamic: true,
        history: normalizedUrl ? [normalizedUrl] : [],
        historyIndex: normalizedUrl ? 0 : -1,
      });

      makeDraggable(win);

      // Bind controls
      const closeBtn = win.querySelector('.close-btn');
      const minimizeBtn = win.querySelector('.minimize-btn');
      const maximizeBtn = win.querySelector('.maximize-btn');
      const backBtn = win.querySelector('.back-btn');
      const forwardBtn = win.querySelector('.forward-btn');
      const reloadBtn = win.querySelector('.reload-btn');
      const addressInput = win.querySelector('.address-input');
      const iframe = win.querySelector('iframe');
      const loader = win.querySelector('.loading-indicator');

      const winRecord = this.windows.get(id);

      closeBtn.addEventListener('click', (e) => { e.stopPropagation(); this.closeDynamic(id); });
      minimizeBtn.addEventListener('click', (e) => { e.stopPropagation(); this.minimize(id); });
      maximizeBtn.addEventListener('click', (e) => { e.stopPropagation(); this.maximize(id); });

      backBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        if (!winRecord) return;
        if ((winRecord.historyIndex || 0) > 0) {
          winRecord.historyIndex -= 1;
          iframe.src = winRecord.history[winRecord.historyIndex];
          addressInput.value = iframe.src;
        }
      });

      forwardBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        if (!winRecord) return;
        if (winRecord.historyIndex < winRecord.history.length - 1) {
          winRecord.historyIndex += 1;
          iframe.src = winRecord.history[winRecord.historyIndex];
          addressInput.value = iframe.src;
        }
      });

      // Address bar navigation
      const loadUrl = (href) => {
        if (!href) return;
        href = href.trim();
        if (!/^https?:\/\//i.test(href) && !href.startsWith('about:') && !href.startsWith('/') && !href.startsWith('./') && !href.startsWith('../')) {
          href = 'https://' + href;
        }
        winRecord.history = winRecord.history || [];
        winRecord.history.push(href);
        winRecord.historyIndex = winRecord.history.length - 1;
        addressInput.value = href;
      };

      addressInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          loadUrl(addressInput.value.trim());
        }
      });

      // Show/hide loader on iframe load
      iframe.addEventListener('load', () => {
        loader.classList.remove('loading');
        try {
          const href = iframe.contentWindow.location.href;
          addressInput.value = href;
        } catch (err) {
          // Cross-origin navigation; keep current address bar value
        }
      });

      // Set loader when using reload button
      reloadBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        loader.classList.add('loading');
        iframe.src = iframe.src;
      });

      // Focus window on click
      win.addEventListener('mousedown', () => this.focus(id));

      this.focus(id);
      return win;
    },

    // Create or focus a PDF viewer window for resume files
    createPdfWindow(id, title, pdfPath, options = {}) {
      const container = document.getElementById("dynamic-windows");
      if (!container) return;

      const existing = this.windows.get(id);
      if (existing && existing.element) {
        this.open(id);
        return existing.element;
      }

      const win = document.createElement("div");
      win.id = id;
      win.className = "dynamic-window draggable-window";
      win.style.cssText = `
        left: ${options.left || 80}px;
        top: ${options.top || 60}px;
        width: ${options.width || Math.floor(window.innerWidth * 0.9)}px;
        height: ${options.height || Math.floor(window.innerHeight * 0.85)}px;
      `;

      const normalizedPath = pdfPath || '';
      win.innerHTML = `
        <div class="window-header drag-handle">
          <div class="button red close-btn" title="Close"></div>
          <span class="window-title">${title}</span>
          <div class="window-controls">
            <div class="button yellow minimize-btn" title="Minimize"></div>
            <div class="button green maximize-btn" title="Maximize"></div>
          </div>
        </div>
        <div class="window-content pdf-content">
          <iframe class="pdf-viewer" src="${normalizedPath}" frameborder="0"></iframe>
        </div>
      `;

      container.appendChild(win);
      this.windows.set(id, {
        id,
        element: win,
        isOpen: true,
        isMinimized: false,
        isMaximized: false,
        isDynamic: true,
      });

      makeDraggable(win);

      const closeBtn = win.querySelector('.close-btn');
      const minimizeBtn = win.querySelector('.minimize-btn');
      const maximizeBtn = win.querySelector('.maximize-btn');

      closeBtn.addEventListener('click', (e) => { e.stopPropagation(); this.closeDynamic(id); });
      minimizeBtn.addEventListener('click', (e) => { e.stopPropagation(); this.minimize(id); });
      maximizeBtn.addEventListener('click', (e) => { e.stopPropagation(); this.maximize(id); });

      win.addEventListener('mousedown', () => this.focus(id));

      this.focus(id);
      return win;
    },

    closeDynamic(id) {
      const win = this.windows.get(id);
      if (!win) return;

      if (win.element) {
        win.element.remove();
      }
      this.windows.delete(id);
      if (this.activeWindow === id) {
        this.activeWindow = null;
      }
    },
  };

  /* ================================================================
   *  5. DRAGGABLE FUNCTIONALITY
   * ================================================================ */
  function makeDraggable(element) {
    const handle = element.querySelector(".drag-handle");
    if (!handle) return;

    let isDragging = false;
    let startX = 0;
    let startY = 0;
    let initialX = 0;
    let initialY = 0;

    const onMouseMove = (e) => {
      if (!isDragging) return;
      const dx = e.clientX - startX;
      const dy = e.clientY - startY;

      const newX = Math.max(0, Math.min(window.innerWidth - element.offsetWidth, initialX + dx));
      const newY = Math.max(0, Math.min(window.innerHeight - element.offsetHeight, initialY + dy));

      element.style.left = `${newX}px`;
      element.style.top = `${newY}px`;
      element.style.transform = "none";
    };

    const onMouseUp = () => {
      if (!isDragging) return;
      isDragging = false;
      element.classList.remove("dragging");
      document.removeEventListener("mousemove", onMouseMove);
      document.removeEventListener("mouseup", onMouseUp);
    };

    handle.addEventListener("mousedown", (e) => {
      if (e.target.classList.contains("button")) return;
      if (element.classList.contains("maximized")) return;

      isDragging = true;
      element.classList.add("dragging");

      const rect = element.getBoundingClientRect();
      startX = e.clientX;
      startY = e.clientY;
      initialX = rect.left;
      initialY = rect.top;

      document.addEventListener("mousemove", onMouseMove);
      document.addEventListener("mouseup", onMouseUp);
      e.preventDefault();
    });
  }

  /* ================================================================
   *  6. INTERACTIVE TERMINAL
   * ================================================================ */
  function initInteractiveTerminal() {
    const terminal = document.getElementById("terminal");
    const terminalBody = document.getElementById("terminal-body");

    if (!terminal || !terminalBody) return;

    // Clear any existing content and create initial prompt
    terminalBody.innerHTML = '';
    createNewPrompt();

    // Focus management - always focus the current input
    const focusCurrentInput = () => {
      const currentInput = getCurrentInput();
      if (currentInput) {
        currentInput.focus();
      }
    };

    // Focus input when terminal is clicked
    terminal.addEventListener("click", (e) => {
      if (!e.target.classList.contains("button") && 
          !e.target.classList.contains("drag-handle")) {
        focusCurrentInput();
      }
    });

    // Keep focus when clicking anywhere in terminal body
    terminalBody.addEventListener("click", (e) => {
      if (!e.target.classList.contains("button")) {
        focusCurrentInput();
      }
    });

    // Global click handler to maintain focus
    document.addEventListener("click", (e) => {
      if (TerminalState.isOpen && terminal.classList.contains("open")) {
        if (terminal.contains(e.target)) {
          if (!e.target.classList.contains("button") && 
              !e.target.classList.contains("drag-handle")) {
            setTimeout(focusCurrentInput, 0);
          }
        }
      }
    });
  }

  function getCurrentInput() {
    const inputs = document.querySelectorAll('.terminal-prompt-line input');
    return inputs.length > 0 ? inputs[inputs.length - 1] : null;
  }

  function createNewPrompt() {
    const terminalBody = document.getElementById("terminal-body");
    if (!terminalBody) return;

    const promptLine = document.createElement('div');
    promptLine.className = 'terminal-prompt-line';
    
    const path = TerminalState.currentPath || '~';
    
    promptLine.innerHTML = `
      <div class="kali-prompt">
        <div class="prompt-line">┌──(${hostname}㉿portfolio)-[${path}]</div>
        <div class="prompt-input-row">
          <span class="prompt-dollar">└─$</span>
          <input type="text" class="terminal-input-field" autocomplete="off" autocapitalize="off" spellcheck="false">
        </div>
      </div>
    `;

    terminalBody.appendChild(promptLine);

    const input = promptLine.querySelector('input');
    
    // Set up input event handlers
    input.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        executeCommand(input.value);
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        navigateHistory(-1, input);
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        navigateHistory(1, input);
      } else if (e.key === "Tab") {
        e.preventDefault();
        tabComplete(input);
      }
    });
    
    // Use native caret; ensure focus behavior remains
    
    // Auto-focus the new input
    setTimeout(() => {
      input.focus();
      terminalBody.scrollTop = terminalBody.scrollHeight;
    }, 10);
    
    return input;
  }

  function disableInput(input) {
    if (input) {
      input.disabled = true;
      input.style.opacity = "0.5";
    }
  }

  function navigateHistory(direction, input) {
    if (TerminalState.history.length === 0) return;

    if (direction === -1) {
      // Up
      if (TerminalState.historyIndex === -1) {
        TerminalState.currentInput = input.value;
      }
      if (TerminalState.historyIndex < TerminalState.history.length - 1) {
        TerminalState.historyIndex++;
        input.value = TerminalState.history[TerminalState.history.length - 1 - TerminalState.historyIndex];
      }
    } else {
      // Down
      if (TerminalState.historyIndex > 0) {
        TerminalState.historyIndex--;
        input.value = TerminalState.history[TerminalState.history.length - 1 - TerminalState.historyIndex];
      } else if (TerminalState.historyIndex === 0) {
        TerminalState.historyIndex = -1;
        input.value = TerminalState.currentInput;
      }
    }
  }

  function tabComplete(input) {
    const value = input.value;
    const matches = TerminalState.commands.filter((cmd) => cmd.startsWith(value));
    
    if (matches.length === 1) {
      input.value = matches[0];
    } else if (matches.length > 1) {
      appendOutput(matches.join("  "));
    }
  }

  function openExternalLink(url) {
    if (!url) return false;
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.target = "_blank";
    anchor.rel = "noopener noreferrer";
    anchor.style.display = "none";
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);
    return true;
  }

  function executeCommand(command) {
    const input = getCurrentInput();
    if (!input) return;

    // Disable the current input (it's now part of the history)
    disableInput(input);

    // Add to history
    if (command.trim()) {
      TerminalState.history.push(command);
      TerminalState.historyIndex = -1;
      TerminalState.currentInput = "";
    }

    // Parse command
    const parts = command.trim().split(/\s+/);
    const cmd = parts[0]?.toLowerCase();
    const args = parts.slice(1);

    if (cmd === "portfolio") {
      appendOutput("Command not found.", "terminal-error");
      createNewPrompt();
      return;
    }

    if (cmd === "achievements") {
      appendOutput("No achievements available yet.");
      createNewPrompt();
      return;
    }

    // Execute command and get output
    let output = "";
    switch (cmd) {
      case "help":
        output = cmdHelp();
        break;
      case "whoami":
        output = cmdWhoami();
        break;
      case "about":
        output = cmdAbout();
        break;
      case "skills":
        output = cmdSkills();
        break;
      case "education":
        WindowManager.open("education-window");
        output = "Opening Education window...";
        break;
      case "projects":
        WindowManager.open("projects-window");
        output = "Opening Projects window...";
        break;
      case "experience":
        WindowManager.open("experience-window");
        output = "Opening Experience window...";
        break;
      case "certifications":
        WindowManager.open("certifications-window");
        output = "Opening Certifications window...";
        break;
      case "tryhackme":
      case "thm":
        if (D.links.tryhackme) {
          if (openExternalLink(D.links.tryhackme)) {
            output = "Opening TryHackMe profile...";
          } else {
            output = "TryHackMe link not available.";
          }
        } else {
          output = "TryHackMe link not available.";
        }
        break;
      case "github":
        if (D.links.github) {
          if (openExternalLink(D.links.github)) {
            output = "Opening GitHub profile...";
          } else {
            output = "GitHub link not available.";
          }
        } else {
          output = "GitHub link not available.";
        }
        break;
      case "linkedin":
        if (D.links.linkedin) {
          if (openExternalLink(D.links.linkedin)) {
            output = "Opening LinkedIn profile...";
          } else {
            output = "LinkedIn link not available.";
          }
        } else {
          output = "LinkedIn link not available.";
        }
        break;
      case "resume":
        WindowManager.createPdfWindow(
          "resume-window",
          "Resume",
          D.personal.resumePDF,
          { left: 80, top: 60, width: Math.floor(window.innerWidth * 0.9), height: Math.floor(window.innerHeight * 0.85) }
        );
        output = "Opening Resume PDF...";
        break;
      case "contact":
        openContact();
        output = "Opening Contact window...";
        break;
      case "social":
        output = cmdSocial();
        break;
      case "banner":
        output = cmdBanner();
        break;
      case "neofetch":
        output = cmdNeofetch();
        break;
      case "ls":
        output = cmdLs();
        break;
      case "pwd":
        output = "/home/" + hostname;
        break;
      case "date":
        output = new Date().toString();
        break;
      case "clear":
        const terminalBody = document.getElementById("terminal-body");
        if (terminalBody) {
          terminalBody.innerHTML = '';
          TerminalState.currentPath = "~";
          createNewPrompt();
        }
        return; // Don't create another prompt
      case "":
        // Empty command, just create new prompt
        break;
      default:
        output = `bash: ${cmd}: command not found`;
        appendOutput(output, "terminal-error");
        createNewPrompt();
        return;
    }

    // Append command output if there is any
    if (output) {
      appendOutput(output, "");
    }

    // Create new prompt for next command
    createNewPrompt();
  }

  function appendOutput(text, className = "") {
    const terminalBody = document.getElementById("terminal-body");
    if (!terminalBody) return;

    const outputLine = document.createElement("div");
    outputLine.className = `terminal-output-line ${className}`;
    outputLine.style.whiteSpace = "pre-wrap";
    outputLine.textContent = text;
    
    // Simply append to the end of terminal body
    // The current prompt (with disabled command) is already there,
    // so output naturally goes after it
    terminalBody.appendChild(outputLine);
    
    // Auto-scroll
    terminalBody.scrollTop = terminalBody.scrollHeight;
  }

  /* ================================================================
   *  7. TERMINAL COMMANDS
   * ================================================================ */
  function showIntroMessage() {
    const terminalBody = document.getElementById("terminal-body");
    if (!terminalBody) return;

    const intro = `Welcome to ${hostname}'s Portfolio Terminal
Type 'help' for available commands`;
    appendOutput(intro, "terminal-info");
  }

  function cmdHelp() {
    const helpText = `Available Commands:
  help          - Show this help message
  whoami        - Display user information
  about         - About me
  skills        - List technical skills
  education     - Show education history
  projects      - Open Projects window
  experience    - Open Experience window
  certifications- Open Certifications window
  tryhackme     - Open TryHackMe profile
  github        - Open GitHub profile
  linkedin      - Open LinkedIn profile
  resume        - Open Resume PDF
  contact       - Open Contact window
  social        - Show social links
  banner        - Show portfolio banner
  neofetch      - System information
  ls            - List home directory
  pwd           - Print working directory
  date          - Show current date/time
  clear         - Clear terminal

Navigation:
  ↑/↓           - Command history
  Tab           - Auto-complete commands`;
    appendOutput(helpText);
  }

  function cmdWhoami() {
    appendOutput(D.personal.fullName);
  }

  function cmdAbout() {
    const about = `${D.personal.fullName}

Cybersecurity Researcher
Ethical Hacker
Bug Hunter

${D.about.summary}`;
    appendOutput(about);
  }

  function cmdSkills() {
    const skillList = Array.isArray(D.skills) && D.skills.length > 0
      ? D.skills
      : [
          "Web Application Security",
          "Penetration Testing",
          "Vulnerability Assessment",
          "Bug Hunting",
          "Digital Forensics",
        ];

    let skills = `Technical Skills:\n\n`;
    skillList.forEach((skill) => {
      skills += `  • ${skill}\n`;
    });
    appendOutput(skills.trim());
  }

  function cmdEducation() {
    if (!Array.isArray(D.education) || D.education.length === 0) {
      appendOutput("No education records available.");
      return;
    }

    let edu = "Education:\n\n";
    D.education.forEach((e) => {
      edu += `${e.degree}\n`;
      edu += `${e.institution}\n`;
      edu += `${e.dates}\n\n`;
    });
    appendOutput(edu.trim());
  }

  function cmdSocial() {
    const social = `Social Links:
  GitHub     : ${D.links.github}
  LinkedIn   : ${D.links.linkedin}
  TryHackMe  : ${D.links.tryhackme}
  Email      : ${D.contact.email}`;
    appendOutput(social);
  }

  function cmdBanner() {
    const banner = `   ____            _                  ____            __ _
  / ___|_ __ ___  | | ___  _   _ _ __|  _ \\ _   _  / _| |_
 | |   | '__/ _ \\ | |/ _ \\| | | | '__| |_) | | | || |_| __|
 | |___| | | (_) || | (_) | |_| | |  |  __/| |_| ||  _| |_
  \\____|_|  \\___/_||_|\\___/ \\__,_|_|  |_|    \\__, ||_|  \\__|
                                              |___/

  ${D.personal.fullName} - Cybersecurity Portfolio
  
  Type 'help' for available commands`;
    appendOutput(banner, "terminal-success");
  }

  function cmdNeofetch() {
    const info = `       _,met\$\$\$\$\$gg.          ${hostname}@portfolio
    ,g\$\$\$\$\$\$\$\$\$\$\$\$\$\$p.       -------------------
  ,g\$\$P"     """Y\$\$.".      OS: Kali Linux 6.6.8
 ,\$\$P'  \`\$\$\$\$\$\$\$.  '\$\$\$.    Host: ${D.personal.fullName}'s Desktop
,\$\$P'    \`Y\$\$\$\$\$'   \`\$\$\$   Kernel: 6.6.8-arch1-1
\$\$'       \`\$\$\$\$\$    '\$\$\$'  Uptime: since you opened this page
\$\$\$        Y\$\$\$\$\$   \$\$\$P   Packages: ${D.projects.length} (projects)
\`\$\$        \$\$\$\$\$\$\$\$\$\$P'    Shell: portfolio-shell 1.0
 \`\$\$       \$\$\$\$\$\$\$\$\$P'     Resolution: ${window.innerWidth}x${window.innerHeight}
  \`\$\$      \$\$\$\$\$\$\$\$P'      Terminal: portfolio-term
   \`\$\$     \$\$\$\$\$\$\$\$P'        CPU: Cybersecurity Enthusiast
    \`Y,   ,\$\$\$\$\$\$\$\$P'         Memory: Infinite curiosity
     \`Y\$\$\$\$\$\$\$\$\$P'
      \`Y\$\$\$\$\$P'
       \`""\``;
    appendOutput(info, "terminal-info");
  }

  function cmdLs() {
    const files = `about.txt    skills.md    education.txt
projects/    experience/  certifications/
${D.personal.resumePDF}   contact.sh   .portfolio`;
    appendOutput(files);
  }

  /* ================================================================
   *  8. TERMINAL WINDOW CONTROLS
   * ================================================================ */
  function openTerminal() {
    const terminal = document.getElementById("terminal");
    if (!terminal) return;

    terminal.style.display = "block";
    terminal.classList.remove("fullscreen", "minimized");
    setTimeout(() => terminal.classList.add("open"), 10);
    
    TerminalState.isOpen = true;
    WindowManager.focus("terminal");

    // Update prompt and focus input
    updateTerminalPrompt();
    const input = getCurrentInput();
    if (input) setTimeout(() => input.focus(), 100);
  }

  function closeTerminal() {
    WindowManager.close("terminal");
    TerminalState.isOpen = false;
  }

  function minimizeTerminal() {
    WindowManager.minimize("terminal");
  }

  function maximizeTerminal() {
    WindowManager.maximize("terminal");
  }

  /* ================================================================
   *  9. CONTACT WINDOW
   * ================================================================ */
  function openContact() {
    const wasAlreadyOpen = WindowManager.isOpen("contact-window");
    WindowManager.open("contact-window");
    
    // Only run typing animation if window was not already open
    if (!wasAlreadyOpen) {
      const output = document.getElementById("contact-output");
      if (!output) return;
      output.textContent = "";
      simulateContactTyping();
    }
  }

  function simulateContactTyping() {
    const output = document.getElementById("contact-output");
    if (!output) return;

    const c = D.contact;
    const text =
      `$ ./contact.sh\n\n` +
      `[INFO] Loading contact details...\n\n` +
      `  👤 Name     : ${D.personal.fullName}\n` +
      `  📧 Email    : ${c.email}\n` +
      `  💼 LinkedIn : ${c.linkedin}\n` +
      `  🐙 GitHub   : ${c.github}\n` +
      `  🎯 TryHackMe: ${c.tryhackme}\n` +
      `  📍 Location : ${c.location}\n\n` +
      `[OK] Availability: ${c.status}\n\n` +
      `  Professional Summary: ${D.about.summary}\n`;

    let i = 0;
    const interval = setInterval(() => {
      if (i < text.length) {
        output.textContent += text.charAt(i);
        i++;
      } else {
        clearInterval(interval);
      }
    }, 18);
  }

  /* ================================================================
   *  10. CERTIFICATE LIGHTBOX
   * ================================================================ */
  let lbIndex = 0;
  const gallery = () => D.certifications;

  function openLightbox(index) {
    lbIndex = index;
    const lb = document.getElementById("cert-lightbox");
    if (!lb) return;
    renderLightboxImage();
    buildLightboxDots();
    lb.classList.add("active");
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", lbKeyHandler);
  }

  function closeLightbox() {
    const lb = document.getElementById("cert-lightbox");
    if (lb) lb.classList.remove("active");
    document.body.style.overflow = "";
    const img = document.getElementById("lightbox-img");
    // remove any iframe used for PDFs
    const pdfFrame = document.getElementById("lightbox-pdf");
    if (pdfFrame) pdfFrame.remove();
    if (img) { img.src = ""; img.style.display = "block"; }
    document.removeEventListener("keydown", lbKeyHandler);
  }

  function lbNavigate(dir) {
    const img = document.getElementById("lightbox-img");
    if (!img) return;
    img.classList.add("lb-switching");
    setTimeout(() => {
      const galleryItems = gallery();
      if (!Array.isArray(galleryItems) || galleryItems.length === 0) return;
      lbIndex = (lbIndex + dir + galleryItems.length) % galleryItems.length;
      renderLightboxImage();
      requestAnimationFrame(() => img.classList.remove("lb-switching"));
    }, 180);
  }

  function renderLightboxImage() {
    const galleryItems = gallery();
    if (!Array.isArray(galleryItems) || galleryItems.length === 0) return;
    const item = galleryItems[lbIndex] || galleryItems[0];
    const img = document.getElementById("lightbox-img");
    if (!img) return;
    const itemPath = normalizeAssetPath(item.path || item.image || "");
    // If the item is a PDF, embed via object; otherwise show image
    if (item.type === "pdf" || itemPath.toLowerCase().endsWith('.pdf')) {
      img.style.display = "none";
      let pdfFrame = document.getElementById("lightbox-pdf");
      if (!pdfFrame) {
        pdfFrame = document.createElement("object");
        pdfFrame.id = "lightbox-pdf";
        pdfFrame.type = "application/pdf";
        pdfFrame.width = "100%";
        pdfFrame.height = "100%";
        pdfFrame.style.border = "0";
        pdfFrame.style.display = "block";
        pdfFrame.innerHTML = `<div style="color:#ddd; padding:20px; text-align:center;">
            <p>PDF preview is not supported in this browser.</p>
            <a href="${itemPath}" target="_blank" rel="noopener noreferrer" style="color:#4ea1ff; text-decoration:underline;">Open certificate in new tab</a>
          </div>`;
        const stage = document.getElementById("lb-stage");
        stage.appendChild(pdfFrame);
      }
      pdfFrame.data = itemPath;
      pdfFrame.onerror = () => { window.open(itemPath, "_blank"); };
    } else {
      const pdfFrame = document.getElementById("lightbox-pdf");
      if (pdfFrame) pdfFrame.remove();
      img.style.display = "block";
      img.src = item.image || "";
      img.alt = item.caption || "";
    }
    const caption = document.getElementById("lightbox-caption");
    if (caption) caption.textContent = item.caption || "";
    const filename = (itemPath || item.image || "").split("/").pop().replace(/\.\w+$/, "");
    const counter = document.getElementById("lb-counter");
    if (counter) counter.textContent = `${filename}   (${lbIndex + 1} of ${galleryItems.length})`;
    document.querySelectorAll(".lb-dot").forEach((d, i) =>
      d.classList.toggle("active", i === lbIndex)
    );
    const multi = galleryItems.length > 1;
    const prev = document.getElementById("lb-prev");
    const next = document.getElementById("lb-next");
    if (prev) prev.style.display = multi ? "flex" : "none";
    if (next) next.style.display = multi ? "flex" : "none";
  }

  function buildLightboxDots() {
    const container = document.getElementById("lb-dots");
    container.innerHTML = "";
    gallery().forEach((_, i) => {
      const dot = document.createElement("div");
      dot.className = "lb-dot" + (i === lbIndex ? " active" : "");
      dot.onclick = () => {
        const img = document.getElementById("lightbox-img");
        img.classList.add("lb-switching");
        setTimeout(() => {
          lbIndex = i;
          renderLightboxImage();
        }, 180);
      };
      container.appendChild(dot);
    });
  }

  function lbKeyHandler(e) {
    if (e.key === "ArrowRight") lbNavigate(1);
    else if (e.key === "ArrowLeft") lbNavigate(-1);
    else if (e.key === "Escape") closeLightbox();
  }

  /* ================================================================
   *  11. DATE / TIME
   * ================================================================ */
  function updateDateTime() {
    const el = document.getElementById("date-time");
    if (!el) return;
    const now = new Date();
    const date = now.toLocaleDateString(undefined, {
      weekday: "short", year: "numeric", month: "short", day: "numeric",
    });
    const time = now.toLocaleTimeString([], {
      hour: "2-digit", minute: "2-digit", second: "2-digit",
    });
    el.textContent = `${date} | ${time}`;
  }

  /* ================================================================
   *  12. DOCK & SIDEBAR MAGNIFICATION
   * ================================================================ */
  function initDockMagnification() {
    const dock = document.querySelector(".dock");
    if (!dock) return;
    const containers = Array.from(dock.querySelectorAll(".icon"));
    const icons = containers.map((c) => c.querySelector("img"));
    const labels = containers.map((c) => c.querySelector("span"));
    const BASE = 55, MAX = 2.0, RANGE = 120, LERP = 0.25, LIFT = 18;
    let targets = new Array(icons.length).fill(BASE);
    let current = new Array(icons.length).fill(BASE);
    let raf = null;

    icons.forEach((ic) => { ic.style.width = BASE + "px"; ic.style.height = BASE + "px"; });

    function scale(mx, i) {
      const rect = containers[i].getBoundingClientRect();
      const dRect = dock.getBoundingClientRect();
      const center = rect.left - dRect.left + rect.width / 2;
      const dist = Math.abs(mx - center);
      const inf = Math.max(0, 1 - Math.pow(dist / RANGE, 2));
      return 1 + (MAX - 1) * Math.pow(inf, 0.8);
    }

    function onMove(e) {
      const rect = dock.getBoundingClientRect();
      const x = (e.clientX || e.touches?.[0]?.clientX) - rect.left;
      icons.forEach((_, i) => {
        const s = scale(x, i);
        targets[i] = BASE * s;
        if (labels[i]) labels[i].style.opacity = s > 1.5 ? "1" : "0";
      });
      if (!raf) raf = requestAnimationFrame(animate);
    }

    function onLeave() {
      targets.fill(BASE);
      labels.forEach((l) => { if (l) l.style.opacity = "0"; });
      if (!raf) raf = requestAnimationFrame(animate);
    }

    function animate() {
      let active = false;
      icons.forEach((ic, i) => {
        const diff = targets[i] - current[i];
        current[i] += diff * LERP;
        const s = current[i] / BASE;
        const lift = -(s - 1) * LIFT * Math.pow(s - 1, 0.6);
        ic.style.width = current[i] + "px";
        ic.style.height = current[i] + "px";
        ic.style.transform = `translateY(${lift}px)`;
        if (Math.abs(diff) > 0.1) active = true;
      });
      if (active) raf = requestAnimationFrame(animate);
      else { cancelAnimationFrame(raf); raf = null; }
    }

    dock.addEventListener("mousemove", onMove);
    dock.addEventListener("mouseleave", onLeave);
  }

  function initSidebarMagnification() {
    const bar = document.querySelector(".icons");
    if (!bar) return;
    const containers = Array.from(bar.querySelectorAll(".icon"));
    const icons = containers.map((c) => c.querySelector("img"));
    const labels = containers.map((c) => c.querySelector("span"));
    const BASE = 55, MAX = 1.6, RANGE = 120, LERP = 0.25, LIFT = 14;
    let targets = new Array(icons.length).fill(BASE);
    let current = new Array(icons.length).fill(BASE);
    let raf = null;

    icons.forEach((ic) => { ic.style.width = BASE + "px"; ic.style.height = BASE + "px"; });

    function scale(my, i) {
      const rect = containers[i].getBoundingClientRect();
      const bRect = bar.getBoundingClientRect();
      const center = rect.top - bRect.top + rect.height / 2;
      const dist = Math.abs(my - center);
      const inf = Math.max(0, 1 - Math.pow(dist / RANGE, 2));
      return 1 + (MAX - 1) * Math.pow(inf, 0.8);
    }

    function onMove(e) {
      const rect = bar.getBoundingClientRect();
      const y = e.clientY - rect.top;
      icons.forEach((_, i) => {
        const s = scale(y, i);
        targets[i] = BASE * s;
        if (labels[i]) labels[i].style.opacity = s > 1.5 ? "1" : "0";
      });
      if (!raf) raf = requestAnimationFrame(animate);
    }

    function onLeave() {
      targets.fill(BASE);
      labels.forEach((l) => l && (l.style.opacity = "0"));
      if (!raf) raf = requestAnimationFrame(animate);
    }

    function animate() {
      let active = false;
      icons.forEach((ic, i) => {
        const diff = targets[i] - current[i];
        current[i] += diff * LERP;
        const s = current[i] / BASE;
        const lift = (s - 1) * LIFT;
        ic.style.width = current[i] + "px";
        ic.style.height = current[i] + "px";
        ic.style.transform = `translateX(${lift}px)`;
        if (labels[i]) {
          const ls = Math.min(1.1, 1 + (s - 1) * 0.05);
          labels[i].style.transform = `translate(-50%, 8px) translateX(${lift}px) scale(${ls})`;
        }
        if (Math.abs(diff) > 0.1) active = true;
      });
      if (active) raf = requestAnimationFrame(animate);
      else { cancelAnimationFrame(raf); raf = null; }
    }

    bar.addEventListener("mousemove", onMove);
    bar.addEventListener("mouseleave", onLeave);
  }

  /* ================================================================
   *  13. INITIALIZATION
   * ================================================================ */
  async function init() {
    // Apply data
    applyMeta();
    applyPrompts();
    renderProjects();
    renderExperience();
    renderEducation();
    // Try to load dynamic certificates manifest before rendering
    await loadCertificatesManifest();
    renderCertifications();

    // Register windows
    WindowManager.register("terminal", { type: "terminal", fixedSize: true });
    WindowManager.register("projects-window", { type: "projects", fixedSize: true });
    WindowManager.register("experience-window", { type: "experience", fixedSize: true });
    WindowManager.register("education-window", { type: "education", fixedSize: true });
    WindowManager.register("certifications-window", { type: "certifications", fixedSize: true });
    WindowManager.register("contact-window", { type: "contact", fixedSize: true });

    // Make existing windows draggable
    document.querySelectorAll(".draggable-window").forEach(makeDraggable);

    // Bind terminal controls
    document.getElementById("terminal-icon")?.addEventListener("click", openTerminal);
    document.getElementById("close-terminal")?.addEventListener("click", closeTerminal);
    document.getElementById("minimize-terminal")?.addEventListener("click", minimizeTerminal);
    document.getElementById("fullscreen-terminal")?.addEventListener("click", maximizeTerminal);

    // Bind contact window controls
    document.getElementById("close-contact")?.addEventListener("click", () => {
      WindowManager.close("contact-window");
    });
    document.getElementById("minimize-contact")?.addEventListener("click", () => {
      WindowManager.minimize("contact-window");
    });
    document.getElementById("fullscreen-contact")?.addEventListener("click", () => {
      WindowManager.maximize("contact-window");
    });

    // Bind sidebar icons
    document.getElementById("resume-icon")?.addEventListener("click", () => {
      WindowManager.createPdfWindow(
        "resume-window",
        "Resume",
        D.personal.resumePDF,
        { left: 80, top: 60, width: Math.floor(window.innerWidth * 0.9), height: Math.floor(window.innerHeight * 0.85) }
      );
    });

    document.getElementById("github-icon")?.addEventListener("click", () => {
      if (D.links.github) {
        openExternalLink(D.links.github);
      }
    });

    document.getElementById("linkedin-icon")?.addEventListener("click", () => {
      if (D.links.linkedin) {
        openExternalLink(D.links.linkedin);
      }
    });

    document.getElementById("thm-icon")?.addEventListener("click", () => {
      if (D.links.tryhackme) {
        openExternalLink(D.links.tryhackme);
      }
    });

    // Bind dock icons
    document.getElementById("folder-icon")?.addEventListener("click", () => WindowManager.open("certifications-window"));
    document.getElementById("projects-icon")?.addEventListener("click", () => WindowManager.open("projects-window"));
    document.getElementById("experience-icon")?.addEventListener("click", () => WindowManager.open("experience-window"));
    document.getElementById("education-icon")?.addEventListener("click", () => WindowManager.open("education-window"));
    document.getElementById("contact-icon")?.addEventListener("click", openContact);

    // Bind window close buttons
    document.querySelectorAll(".window-header .close-btn").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        const win = btn.closest(".draggable-window");
        if (win) {
          const windowId = win.id;
          const windowData = WindowManager.windows.get(windowId);
          // For dynamic windows, use closeDynamic; for static windows, use close
          if (windowData && windowData.isDynamic) {
            WindowManager.closeDynamic(windowId);
          } else {
            WindowManager.close(windowId);
          }
        }
      });
    });

    // Bind window minimize/maximize buttons
    document.querySelectorAll(".window-header .minimize-btn").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        const win = btn.closest(".draggable-window");
        if (win) WindowManager.minimize(win.id);
      });
    });

    document.querySelectorAll(".window-header .maximize-btn").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        const win = btn.closest(".draggable-window");
        if (win) WindowManager.maximize(win.id);
      });
    });

    // Lightbox controls
    document.querySelectorAll(".lb-close, #lb-btn-close").forEach((btn) =>
      btn.addEventListener("click", closeLightbox)
    );
    document.getElementById("lb-prev")?.addEventListener("click", () => lbNavigate(-1));
    document.getElementById("lb-next")?.addEventListener("click", () => lbNavigate(1));
    document.getElementById("lb-btn-prev")?.addEventListener("click", () => lbNavigate(-1));
    document.getElementById("lb-btn-next")?.addEventListener("click", () => lbNavigate(1));
    document.getElementById("cert-lightbox")?.addEventListener("click", (e) => {
      if (e.target.id === "cert-lightbox" || e.target.id === "lb-stage") closeLightbox();
    });

    // Keyboard shortcuts
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        // Close active window
        if (WindowManager.activeWindow) {
          const activeId = WindowManager.activeWindow;
          const activeWin = WindowManager.windows.get(activeId);
          if (activeWin?.isDynamic) {
            WindowManager.closeDynamic(activeId);
          } else {
            WindowManager.close(activeId);
          }
        }
      }
    });

    // Dock icon keyboard support
    document.querySelectorAll(".dock .icon").forEach((el) => {
      el.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          el.click();
        }
      });
    });

    // Sidebar icon keyboard support
    document.querySelectorAll(".icons .icon").forEach((el) => {
      el.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          el.click();
        }
      });
    });

    // Date/time
    setInterval(updateDateTime, 1000);
    updateDateTime();

    // Initialize terminal
    initInteractiveTerminal();

    // Set available commands for tab completion
    TerminalState.commands = [
      "help", "whoami", "about", "skills", "education", "projects",
      "experience", "certifications", "tryhackme", "thm",
      "github", "linkedin", "resume", "contact", "social", "banner",
      "neofetch", "ls", "pwd", "date", "clear"
    ];

    // Magnification effects
    initDockMagnification();
    initSidebarMagnification();
  }

  // Run on DOM ready
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
