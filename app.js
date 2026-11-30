/**
 * The Wrong-Address Dabba — Core Application Logic
 * - Central VALID_ROUTES registry
 * - Safe URL decoding & Levenshtein smart suggestion engine
 * - Sequential 3-tier tiffin unpacking (bottom to top)
 * - Multilingual switcher (EN / HI / KN) with safe session persistence
 * - Hidden mouse Easter egg & Konami keyboard sequence
 * - Defensive Service Worker registration & offline state indicator
 */

(function (global) {
  "use strict";

  const VALID_ROUTES = [
    "/",
    "/about",
    "/projects",
    "/contact"
  ];

  const KEYWORD_HINTS = {
    home: "/",
    index: "/",
    main: "/",
    start: "/",
    landing: "/",
    about: "/about",
    story: "/about",
    team: "/about",
    info: "/about",
    bio: "/about",
    dabba: "/about",
    project: "/projects",
    projects: "/projects",
    work: "/projects",
    portfolio: "/projects",
    build: "/projects",
    apps: "/projects",
    menu: "/projects",
    contact: "/contact",
    email: "/contact",
    message: "/contact",
    reach: "/contact",
    support: "/contact",
    help: "/contact",
    call: "/contact",
    ping: "/contact"
  };

  const STORAGE_KEY_LANG = "dabba_lang";
  const MAX_VISUAL_PATH_LEN = 48;
  const KONAMI_SEQUENCE = [
    "ArrowUp",
    "ArrowUp",
    "ArrowDown",
    "ArrowDown",
    "ArrowLeft",
    "ArrowRight",
    "ArrowLeft",
    "ArrowRight",
    "b",
    "a"
  ];

  /* ------------------------------------------------------------------------
     URL Safety, Normalization, and Levenshtein Matching
     ------------------------------------------------------------------------ */

  function safeDecodePath(rawPath) {
    if (typeof rawPath !== "string" || !rawPath) return "/";
    try {
      return decodeURIComponent(rawPath);
    } catch (_err) {
      return rawPath;
    }
  }

  function normalizePath(rawInput) {
    let clean = safeDecodePath(String(rawInput || "/"));
    clean = clean.split("?")[0].split("#")[0];
    clean = clean.trim().toLowerCase();
    clean = clean.replace(/\/+/g, "/");
    clean = clean.replace(/\.(html?|php|aspx?|jsp)$/i, "");
    clean = clean.replace(/\/index$/i, "");
    if (clean.length > 1) {
      clean = clean.replace(/\/+$/, "");
    }
    if (!clean.startsWith("/")) {
      clean = "/" + clean;
    }
    return clean || "/";
  }

  function levenshtein(a, b) {
    const m = a.length;
    const n = b.length;
    if (m === 0) return n;
    if (n === 0) return m;

    const prev = new Array(n + 1);
    const curr = new Array(n + 1);
    for (let j = 0; j <= n; j += 1) {
      prev[j] = j;
    }

    for (let i = 1; i <= m; i += 1) {
      curr[0] = i;
      const ca = a.charCodeAt(i - 1);
      for (let j = 1; j <= n; j += 1) {
        const cost = ca === b.charCodeAt(j - 1) ? 0 : 1;
        const del = prev[j] + 1;
        const ins = curr[j - 1] + 1;
        const sub = prev[j - 1] + cost;
        curr[j] = Math.min(del, ins, sub);
      }
      for (let j = 0; j <= n; j += 1) {
        prev[j] = curr[j];
      }
    }
    return prev[n];
  }

  function qualifiesThreshold(distance, strA, strB) {
    const maxLen = Math.max(strA.length, strB.length);
    if (maxLen === 0) return false;
    const threshold = Math.min(3, maxLen * 0.4);
    return distance <= threshold;
  }

  function findBestRouteSuggestion(rawPath) {
    const normalized = normalizePath(rawPath);
    if (VALID_ROUTES.indexOf(normalized) !== -1) {
      return { route: normalized, distance: 0, reason: "exact" };
    }

    const strippedFull = normalized.replace(/^\//, "");
    const segments = strippedFull.split("/").filter(Boolean);
    const lastSegment = segments.length ? segments[segments.length - 1] : "";

    let best = null;

    function consider(route, distance, priorityIndex, reason) {
      if (
        !best ||
        distance < best.distance ||
        (distance === best.distance && priorityIndex < best.priorityIndex)
      ) {
        best = {
          route: route,
          distance: distance,
          priorityIndex: priorityIndex,
          reason: reason
        };
      }
    }

    // 1. Levenshtein against full normalized path & last segment independently
    VALID_ROUTES.forEach(function (route, idx) {
      const targetSlug = route === "/" ? "home" : route.slice(1);
      const candidates = [strippedFull];
      if (lastSegment && lastSegment !== strippedFull) {
        candidates.push(lastSegment);
      }

      candidates.forEach(function (cand) {
        if (!cand) return;
        const dist = levenshtein(cand, targetSlug);
        if (qualifiesThreshold(dist, cand, targetSlug)) {
          consider(route, dist, idx, "edit");
        }
      });
    });

    // 2. Keyword-based hints across tokens or descriptive slugs
    const tokens = strippedFull.split(/[\s/_-]+/).filter(Boolean);
    tokens.forEach(function (tok) {
      if (Object.prototype.hasOwnProperty.call(KEYWORD_HINTS, tok)) {
        const route = KEYWORD_HINTS[tok];
        const idx = VALID_ROUTES.indexOf(route);
        consider(route, 0.5, idx, "keyword");
        return;
      }
      // Substring check only for meaningful keywords (>= 4 chars)
      Object.keys(KEYWORD_HINTS).forEach(function (kw) {
        if (kw.length >= 4 && tok.indexOf(kw) !== -1) {
          const route = KEYWORD_HINTS[kw];
          const idx = VALID_ROUTES.indexOf(route);
          consider(route, 0.8, idx, "keyword");
        }
      });
    });

    return best ? { route: best.route, distance: best.distance, reason: best.reason } : null;
  }

  /* ------------------------------------------------------------------------
     Helpers: Storage, Reduced Motion, Announcements
     ------------------------------------------------------------------------ */

  function readStoredLang() {
    try {
      const val = global.sessionStorage.getItem(STORAGE_KEY_LANG);
      if (val && global.DABBA_TRANSLATIONS && global.DABBA_TRANSLATIONS[val]) {
        return val;
      }
    } catch (_err) {
      // Blocked storage must never break the experience
    }
    return "en";
  }

  function saveStoredLang(lang) {
    try {
      global.sessionStorage.setItem(STORAGE_KEY_LANG, lang);
    } catch (_err) {
      // Ignore blocked storage
    }
  }

  function prefersReducedMotion() {
    try {
      return Boolean(
        global.matchMedia && global.matchMedia("(prefers-reduced-motion: reduce)").matches
      );
    } catch (_err) {
      return false;
    }
  }

  function registerServiceWorker() {
    if (!("serviceWorker" in navigator)) return;
    global.addEventListener("load", function () {
      try {
        navigator.serviceWorker.register("/sw.js").catch(function () {
          // Keep service worker registration defensive
        });
      } catch (_err) {
        // Ignore
      }
    });
  }

  function setupSmartBackButton(backBtn) {
    if (!backBtn) return;
    backBtn.addEventListener("click", function (event) {
      try {
        const ref = document.referrer;
        if (global.history.length > 1 && ref) {
          const refUrl = new URL(ref, global.location.origin);
          const currentNorm = normalizePath(global.location.pathname);
          const refNorm = normalizePath(refUrl.pathname);
          if (refUrl.href !== global.location.href && refNorm !== currentNorm) {
            event.preventDefault();
            global.history.back();
            return;
          }
        }
      } catch (_err) {
        // Fall through to native href="/"
      }
      // If history is unavailable/unusable (fresh tab or same missing path),
      // native anchor href="/" sends the visitor safely home.
    });
  }

  function setupContactForm() {
    const form = document.getElementById("contact-dispatch-form");
    const statusBox = document.getElementById("contact-form-status");
    if (!form || !statusBox) return;

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      const nameInput = form.querySelector("#sender-name");
      const nameVal = nameInput && nameInput.value.trim() ? nameInput.value.trim() : "Friend";
      statusBox.textContent =
        "Dispatch note stamped locally for " +
        nameVal +
        "! (Static demo mode — no data leaves your browser.)";
      statusBox.hidden = false;
      form.reset();
    });
  }

  /* ------------------------------------------------------------------------
     404 Interactive Experience Controller
     ------------------------------------------------------------------------ */

  function initDabbaExperience() {
    const stage = document.getElementById("dabba-experience");
    if (!stage) return;

    const dictAll = global.DABBA_TRANSLATIONS || {};
    const audio = global.DABBA_AUDIO || null;

    let currentLang = readStoredLang();
    let nextExpectedTier = 1;
    let mouseFound = false;
    let konamiFound = false;
    let konamiIndex = 0;

    // Elements
    const liveRegion = document.getElementById("dabba-live-region");
    const tagVisualEl = document.getElementById("tag-path-visual");
    const tagFullEl = document.getElementById("tag-path-full");
    const tagBoxEl = document.getElementById("delivery-tag-box");
    const homeBtn = document.getElementById("home-btn");
    const backBtn = document.getElementById("back-btn");
    const resetBtn = document.getElementById("reset-btn");
    const soundBtn = document.getElementById("sound-toggle-btn");
    const soundLabelEl = document.getElementById("sound-toggle-label");
    const easySoundBtn = document.getElementById("easy-sound-btn");
    const easySoundText = document.getElementById("easy-sound-text");
    const easySoundBar = document.getElementById("easy-sound-bar");
    const carrierEl = document.getElementById("dabba-carrier");
    const bhaiyaImg = document.getElementById("bhaiya-img");
    const progressCountEl = document.getElementById("progress-count");
    const celebrationLayer = document.getElementById("celebration-layer");
    const mouseBtn = document.getElementById("mouse-egg-btn");
    const mouseToast = document.getElementById("mouse-secret-toast");
    const konamiToast = document.getElementById("konami-secret-toast");
    const offlineBanner = document.getElementById("offline-banner");
    const statusPill = document.getElementById("delivery-status-pill");
    const statusText = document.getElementById("delivery-status-text");
    const suggestionContainer = document.getElementById("tier2-suggestion-area");

    const tierButtons = [1, 2, 3].map(function (n) {
      return document.getElementById("tier-btn-" + n);
    });
    const tierCards = [1, 2, 3].map(function (n) {
      return document.getElementById("tier-card-" + n);
    });
    const pips = [1, 2, 3].map(function (n) {
      return document.getElementById("progress-pip-" + n);
    });
    const langButtons = Array.prototype.slice.call(
      document.querySelectorAll("[data-lang-choice]")
    );

    // Populate Delivery Tag safely (never innerHTML!)
    const decodedPath = safeDecodePath(global.location.pathname || "/");
    const truncatedPath =
      decodedPath.length > MAX_VISUAL_PATH_LEN
        ? decodedPath.slice(0, MAX_VISUAL_PATH_LEN - 1) + "…"
        : decodedPath;

    if (tagVisualEl) {
      tagVisualEl.textContent = truncatedPath;
    }
    if (tagFullEl) {
      tagFullEl.textContent = decodedPath;
    }
    if (tagBoxEl) {
      tagBoxEl.setAttribute("title", decodedPath);
    }

    const suggestionResult = findBestRouteSuggestion(global.location.pathname || "/");

    function t() {
      return dictAll[currentLang] || dictAll.en;
    }

    function announce(message) {
      if (!liveRegion || !message) return;
      liveRegion.textContent = "";
      global.requestAnimationFrame(function () {
        liveRegion.textContent = message;
      });
    }

    function renderSuggestionArea() {
      if (!suggestionContainer) return;
      const tr = t();
      // Clear safely without innerHTML
      while (suggestionContainer.firstChild) {
        suggestionContainer.removeChild(suggestionContainer.firstChild);
      }

      const lead = document.createElement("p");
      lead.className = "tier-card-lead";

      const linksWrap = document.createElement("div");
      linksWrap.className = "suggestion-links";

      if (suggestionResult) {
        lead.textContent = tr.matchFound + " " + tr.matchConfidence;
        const route = suggestionResult.route;
        const anchor = document.createElement("a");
        anchor.href = route;
        anchor.className = "suggestion-link";
        anchor.textContent = (tr.routeLabels && tr.routeLabels[route]) || route;
        linksWrap.appendChild(anchor);
      } else {
        lead.textContent = tr.noMatch;
        VALID_ROUTES.forEach(function (route) {
          const anchor = document.createElement("a");
          anchor.href = route;
          anchor.className = "suggestion-link";
          anchor.textContent = (tr.routeLabels && tr.routeLabels[route]) || route;
          linksWrap.appendChild(anchor);
        });
      }

      suggestionContainer.appendChild(lead);
      suggestionContainer.appendChild(linksWrap);
    }

    function updateTierControlsUI() {
      const tr = t();
      tierButtons.forEach(function (btn, idx) {
        if (!btn) return;
        const tierNum = idx + 1;
        const isOpen = tierNum < nextExpectedTier;
        const isReady = tierNum === nextExpectedTier;
        const stateEl = btn.querySelector(".tier-state");

        btn.setAttribute("aria-expanded", isOpen ? "true" : "false");
        btn.setAttribute("aria-disabled", !isOpen && !isReady ? "true" : "false");

        if (stateEl) {
          stateEl.textContent = isOpen
            ? tr.stateOpened
            : isReady
            ? tr.stateReady
            : tr.stateLocked;
        }
      });

      tierCards.forEach(function (card, idx) {
        if (!card) return;
        const tierNum = idx + 1;
        const isOpen = tierNum < nextExpectedTier;
        const placeholder = card.querySelector(".tier-card-placeholder");
        const body = card.querySelector(".tier-card-body");

        if (isOpen) {
          card.classList.add("is-revealed");
          if (placeholder) placeholder.hidden = true;
          if (body) body.hidden = false;
        } else {
          card.classList.remove("is-revealed");
          if (placeholder) placeholder.hidden = false;
          if (body) body.hidden = true;
        }
      });

      pips.forEach(function (pip, idx) {
        if (!pip) return;
        pip.classList.toggle("is-done", idx + 1 < nextExpectedTier);
      });

      if (progressCountEl) {
        progressCountEl.textContent = Math.min(3, nextExpectedTier - 1) + "/3";
      }
      if (carrierEl) {
        carrierEl.classList.toggle("has-open-tier", nextExpectedTier > 1);
      }
    }

    function updateSoundButtonUI() {
      const tr = t();
      const on = audio ? audio.isEnabled() : false;
      if (soundBtn && soundLabelEl) {
        soundBtn.setAttribute("aria-pressed", on ? "true" : "false");
        soundBtn.setAttribute("aria-label", on ? tr.soundAriaOn : tr.soundAriaOff);
        soundLabelEl.textContent = on ? tr.soundOn : tr.soundOff;
      }
      if (easySoundBtn && easySoundText) {
        easySoundBtn.setAttribute("aria-pressed", on ? "true" : "false");
        easySoundBtn.setAttribute("aria-label", on ? tr.soundAriaOn : tr.soundAriaOff);
        easySoundBtn.textContent = on ? tr.soundPromptBtnOn : tr.soundPromptBtnOff;
        easySoundText.textContent = on ? tr.soundPromptOn : tr.soundPromptOff;
      }
      if (easySoundBar) {
        easySoundBar.classList.toggle("is-sound-on", on);
      }
    }

    function updateOfflineUI() {
      const tr = t();
      const isOffline = navigator.onLine === false;
      if (offlineBanner) {
        offlineBanner.hidden = !isOffline;
      }
      if (statusPill && statusText) {
        statusPill.classList.toggle("status-pill--offline", isOffline);
        statusText.textContent = isOffline ? tr.statusOffline : tr.statusLost;
      }
    }

    function applyTranslations(lang) {
      if (!dictAll[lang]) return;
      currentLang = lang;
      saveStoredLang(lang);

      const tr = t();
      document.documentElement.lang = lang;
      document.title = tr.docTitle;

      const nodes = document.querySelectorAll("[data-i18n]");
      nodes.forEach(function (el) {
        const key = el.getAttribute("data-i18n");
        if (key && typeof tr[key] === "string") {
          el.textContent = tr[key];
        }
      });

      if (bhaiyaImg) {
        bhaiyaImg.setAttribute("alt", tr.bhaiyaAlt);
      }
      if (mouseBtn) {
        mouseBtn.setAttribute("aria-label", tr.mouseAriaLabel);
      }

      langButtons.forEach(function (btn) {
        const choice = btn.getAttribute("data-lang-choice");
        btn.setAttribute("aria-pressed", choice === lang ? "true" : "false");
      });

      renderSuggestionArea();
      updateTierControlsUI();
      updateSoundButtonUI();
      updateOfflineUI();
    }

    function triggerCelebrationPetals() {
      if (!celebrationLayer || prefersReducedMotion()) return;
      const colors = ["#F2A900", "#E06D1B", "#E88D96", "#F7C744"];
      const count = 18;
      for (let i = 0; i < count; i += 1) {
        const petal = document.createElement("span");
        petal.className = "confetti-petal";
        petal.style.left = Math.round((i / count) * 94 + 3) + "%";
        petal.style.backgroundColor = colors[i % colors.length];
        petal.style.animationDelay = ((i % 6) * 0.08).toFixed(2) + "s";
        celebrationLayer.appendChild(petal);
        global.setTimeout(function () {
          if (petal.parentNode) {
            petal.parentNode.removeChild(petal);
          }
        }, 2800);
      }
    }

    function clearCelebrationPetals() {
      if (!celebrationLayer) return;
      while (celebrationLayer.firstChild) {
        celebrationLayer.removeChild(celebrationLayer.firstChild);
      }
    }

    function rattleButton(btn) {
      if (!btn || prefersReducedMotion()) return;
      btn.classList.remove("is-rattling");
      void btn.offsetWidth;
      btn.classList.add("is-rattling");
    }

    function handleTierActivate(tierNum) {
      const tr = t();
      const btn = tierButtons[tierNum - 1];

      // Already opened in current sequence
      if (tierNum < nextExpectedTier) {
        if (audio) audio.playSteelClink();
        announce(tr.announceAlreadyOpen);
        return;
      }

      // Out-of-order locked tier
      if (tierNum > nextExpectedTier) {
        rattleButton(btn);
        if (audio) audio.playLockedTap();
        announce(tierNum === 2 ? tr.announceLocked2 : tr.announceLocked3);
        return;
      }

      // Open current expected tier
      nextExpectedTier = tierNum + 1;
      updateTierControlsUI();

      if (tierNum === 1) {
        if (audio) audio.playLidOpen();
        announce(tr.announceTier1);
      } else if (tierNum === 2) {
        if (audio) audio.playBicycleBell();
        announce(suggestionResult ? tr.announceTier2Match : tr.announceTier2NoMatch);
      } else if (tierNum === 3) {
        if (audio) audio.playDeliveryComplete();
        triggerCelebrationPetals();
        announce(tr.announceTier3);
        if (homeBtn) {
          homeBtn.focus();
        }
      }
    }

    function resetTiers() {
      const tr = t();
      nextExpectedTier = 1;
      clearCelebrationPetals();
      updateTierControlsUI();
      if (audio) audio.playSteelClink();
      announce(tr.announceReset);
      if (tierButtons[0]) {
        tierButtons[0].focus();
      }
    }

    // Bind tier buttons
    tierButtons.forEach(function (btn, idx) {
      if (!btn) return;
      btn.addEventListener("click", function () {
        handleTierActivate(idx + 1);
      });
    });

    // Bind reset button
    if (resetBtn) {
      resetBtn.addEventListener("click", resetTiers);
    }

    // Bind language switcher
    langButtons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        const chosen = btn.getAttribute("data-lang-choice");
        if (chosen && chosen !== currentLang) {
          applyTranslations(chosen);
          announce(t().announceLang);
        }
      });
    });

    // Bind sound toggles (header + easy sound activation bar)
    function handleToggleSound() {
      if (!audio) return;
      const next = !audio.isEnabled();
      audio.setEnabled(next);
      if (next) {
        audio.playBicycleBell();
      }
      updateSoundButtonUI();
      announce(next ? t().announceSoundOn : t().announceSoundOff);
    }

    if (soundBtn) {
      soundBtn.addEventListener("click", handleToggleSound);
    }
    if (easySoundBtn) {
      easySoundBtn.addEventListener("click", handleToggleSound);
    }

    // Bind hidden mouse Easter egg
    if (mouseBtn && mouseToast) {
      mouseBtn.addEventListener("click", function () {
        mouseFound = !mouseFound;
        mouseBtn.setAttribute("aria-expanded", mouseFound ? "true" : "false");
        mouseBtn.classList.toggle("is-discovered", mouseFound);
        mouseToast.hidden = !mouseFound;
        if (mouseFound) {
          if (audio) audio.playMouseSqueak();
          announce(t().announceMouse);
        }
      });
    }

    // Bind Konami secret keyboard sequence
    document.addEventListener("keydown", function (event) {
      const target = event.target;
      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.isContentEditable)
      ) {
        return;
      }

      const key = event.key.length === 1 ? event.key.toLowerCase() : event.key;
      const expected = KONAMI_SEQUENCE[konamiIndex];
      if (key === expected) {
        konamiIndex += 1;
        if (konamiIndex === KONAMI_SEQUENCE.length) {
          konamiIndex = 0;
          konamiFound = true;
          if (konamiToast) konamiToast.hidden = false;
          triggerCelebrationPetals();
          if (audio) audio.playDeliveryComplete();
          announce(t().announceKonami);
        }
      } else {
        konamiIndex = key === KONAMI_SEQUENCE[0] ? 1 : 0;
      }
    });

    // Bind online/offline status listeners
    global.addEventListener("online", updateOfflineUI);
    global.addEventListener("offline", updateOfflineUI);

    // Bind smart back button
    setupSmartBackButton(backBtn);

    // Initial render
    applyTranslations(currentLang);
    if (konamiToast && !konamiFound) konamiToast.hidden = true;
  }

  /* ------------------------------------------------------------------------
     Bootstrap on DOMContentLoaded
     ------------------------------------------------------------------------ */

  registerServiceWorker();

  document.addEventListener("DOMContentLoaded", function () {
    setupContactForm();
    initDabbaExperience();
  });

  // Expose pure helpers for deterministic automated testing
  global.DABBA_ENGINE = {
    VALID_ROUTES: VALID_ROUTES,
    safeDecodePath: safeDecodePath,
    normalizePath: normalizePath,
    levenshtein: levenshtein,
    findBestRouteSuggestion: findBestRouteSuggestion
  };
})(window);
