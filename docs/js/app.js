/* app.js — SPA shell: hash routing, per-language accent, theme, smart sidebar,
   card enrichment (copy/star/anchor), filter chips, multi-token search,
   cross-tab empty state, command palette, reading progress, hljs caching.
   Loaded with defer — DOM is fully parsed when this runs. */

(function () {
  'use strict';

  /* ── SVG Icons ── */
  var ICONS = {
    java: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M17 8h1a4 4 0 1 1 0 8h-1"/><path d="M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4Z"/><line x1="6" y1="2" x2="6" y2="4"/><line x1="10" y1="2" x2="10" y2="4"/><line x1="14" y1="2" x2="14" y2="4"/></svg>',
    golang: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 8h6"/><path d="M2 12h8"/><path d="M4 16h5"/><path d="m13 6 6 6-6 6"/></svg>',
    cpp: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2 20.5 7v10L12 22l-8.5-5V7L12 2z"/><path d="M9 12h6"/><path d="M12 9v6"/></svg>',
    python3: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3H9a3 3 0 0 0-3 3v3h6a3 3 0 0 0 3-3V6a3 3 0 0 0-3-3z"/><path d="M12 21h3a3 3 0 0 0 3-3v-3h-6a3 3 0 0 0-3 3v0a3 3 0 0 0 3 3z"/><path d="M6 9H5a3 3 0 0 0-3 3v1a3 3 0 0 0 3 3h1"/><path d="M18 15h1a3 3 0 0 0 3-3v-1a3 3 0 0 0-3-3h-1"/></svg>',
    sun: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>',
    moon: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>',
    monitor: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>',
    copy: '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>',
    check: '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>',
    star: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>',
    starFilled: '<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>',
    link: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>',
    search: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>'
  };

  /* ── Tab Metadata ── */
  var TABS = {
    java: {
      label: 'Java',
      short: 'Java',
      file: 'content/java.html',
      footer: 'AlgoCode — Java',
      search: 'Search collections, methods, data structures...',
      lang: 'java',
      desc: 'Collections framework, complexity tables, primitive utilities, and interview-ready algorithm templates.',
      icon: ICONS.java
    },
    golang: {
      label: 'Golang',
      short: 'Go',
      file: 'content/golang.html',
      footer: 'AlgoCode — Golang',
      search: 'Search Go slices, maps, algorithms...',
      lang: 'go',
      desc: 'Slices, maps, container/heap, concurrency primitives, and idiomatic Go algorithm patterns.',
      icon: ICONS.golang
    },
    cpp: {
      label: 'C++',
      short: 'C++',
      file: 'content/cpp.html',
      footer: 'AlgoCode — C++',
      search: 'Search STL, vectors, pointers, algorithms...',
      lang: 'cpp',
      desc: 'Modern C++ STL containers, iterators, pointers & smart pointers, custom comparators, and algorithm templates.',
      icon: ICONS.cpp
    },
    python3: {
      label: 'Python3',
      short: 'Py3',
      file: 'content/python3.html',
      footer: 'AlgoCode — Python3',
      search: 'Search lists, dicts, OOP, decorators, algorithms...',
      lang: 'python',
      desc: 'Built-in collections, heapq, itertools, OOP, decorators, generators, typing, async, and Pythonic algorithm templates.',
      icon: ICONS.python3
    }
  };

  var TAB_ORDER = ['java', 'golang', 'cpp', 'python3'];
  var DEFAULT_TAB = 'java';

  var HLJS_DARK = 'https://cdnjs.cloudflare.com/ajax/libs/highlight.js/11.9.0/styles/github-dark.min.css';
  var HLJS_LIGHT = 'https://cdnjs.cloudflare.com/ajax/libs/highlight.js/11.9.0/styles/github.min.css';

  /* ── Sidebar Category Groups ── */
  var SIDEBAR_GROUPS = [
    {
      label: 'Core & Primitives',
      ids: ['sec-math', 'sec-conversions', 'sec-char', 'sec-bits']
    },
    {
      label: 'Collections & Structures',
      ids: [
        'sec-arrays', 'sec-slices', 'sec-vectors', 'sec-list', 'sec-string', 'sec-collections',
        'sec-hierarchy', 'sec-comparator', 'sec-set', 'sec-queue', 'sec-why-object',
        'sec-map', 'sec-enum', 'sec-concurrent', 'sec-heap', 'sec-stack', 'sec-grid', 'sec-ds'
      ]
    },
    {
      label: 'Algorithms & Patterns',
      ids: ['sec-sort', 'sec-searching', 'sec-patterns', 'sec-advanced', 'sec-mental', 'sec-utilities', 'sec-itertools']
    },
    {
      label: 'Pointers & Memory',
      ids: [
        'sec-arithmetic', 'sec-ptr-arrays', 'sec-const', 'sec-doubleptr', 'sec-void',
        'sec-funcptr', 'sec-ptrfunc', 'sec-memory', 'sec-smart', 'sec-casting',
        'sec-this', 'sec-members', 'sec-pitfalls', 'sec-practices'
      ]
    },
    {
      label: 'Language & Idioms',
      ids: ['sec-unpacking', 'sec-lambda', 'sec-closures', 'sec-decorators', 'sec-itergen', 'sec-context', 'sec-modern', 'sec-regex']
    },
    {
      label: 'OOP & Classes',
      ids: ['sec-classes', 'sec-inherit', 'sec-magic', 'sec-propdata', 'sec-abc']
    },
    {
      label: 'Language & Systems',
      ids: ['sec-types', 'sec-exceptions', 'sec-async', 'sec-concurrency', 'sec-errors', 'sec-io', 'sec-testing', 'sec-networking', 'sec-json-time']
    }
  ];

  var SECTION_TO_GROUP = {};
  SIDEBAR_GROUPS.forEach(function (g) {
    g.ids.forEach(function (id) { SECTION_TO_GROUP[id] = g.label; });
  });

  /* ── DOM References ── */
  var contentEl = document.getElementById('content');
  var footerEl = document.getElementById('footer');
  var navLinksEl = document.getElementById('navLinks');
  var searchInput = document.getElementById('searchInput');
  var searchCountEl = document.getElementById('searchCount');
  var searchClearBtn = document.getElementById('searchClear');
  var cmdTriggerBtn = document.getElementById('cmdTrigger');
  var themeSwitcherEl = document.getElementById('themeSwitcher');
  var themeToggleBtn = document.getElementById('themeToggle');
  var themeMenuEl = document.getElementById('themeMenu');
  var hljsLink = document.getElementById('hljs-theme');
  var readingProgressBar = document.getElementById('readingProgressBar');
  var scrollTopBtn = document.getElementById('scrollTop');
  var sidebarEl = document.getElementById('sidebar');
  var overlayEl = document.getElementById('sidebarOverlay');
  var hamburgerBtn = document.getElementById('hamburger');
  var sidebarCloseBtn = document.getElementById('sidebarClose');
  var logoLink = document.getElementById('logoLink');
  var cmdOverlay = document.getElementById('cmdOverlay');
  var cmdInput = document.getElementById('cmdInput');
  var cmdCloseBtn = document.getElementById('cmdClose');
  var cmdResultsEl = document.getElementById('cmdResults');
  var toastEl = document.getElementById('toast');

  /* ── Application State ── */
  /* pageCache[tab] = { raw, highlighted } */
  var pageCache = {};
  /* cmdIndex[tab] = [{ type, tab, id, title, sectionTitle, search }] */
  var cmdIndex = {};
  var inflightFetches = {};
  var currentTab = null;
  var loadSeq = 0;
  var pendingSection = null;
  var pendingQuery = null;
  var activeFilter = 'all';
  var lastActiveNavId = null;
  var cachedSections = null;
  var cachedNavLinks = null;
  var sidebarPointerInside = false;
  var searchTimer = 0;
  var toastTimer = 0;
  var cmdOpen = false;
  var cmdSelectedIdx = 0;
  var cmdCurrentItems = [];

  /* ── Storage Helpers ── */
  function safeGetStorage(key) {
    try { return localStorage.getItem(key); } catch (e) { return null; }
  }
  function safeSetStorage(key, val) {
    try { localStorage.setItem(key, val); } catch (e) { /* ignore */ }
  }
  function safeRemoveStorage(key) {
    try { localStorage.removeItem(key); } catch (e) { /* ignore */ }
  }

  /* ── Star / Bookmark Persistence ── */
  var STARS_KEY = 'algocode:stars';
  var starredSet = loadStarredSet();

  function loadStarredSet() {
    var set = {};
    var raw = safeGetStorage(STARS_KEY);
    if (!raw) return set;
    try {
      var arr = JSON.parse(raw);
      if (Array.isArray(arr)) {
        for (var i = 0; i < arr.length; i++) {
          if (typeof arr[i] === 'string' && arr[i]) set[arr[i]] = true;
        }
      }
    } catch (e) { /* ignore corrupt data */ }
    return set;
  }

  function saveStarredSet() {
    safeSetStorage(STARS_KEY, JSON.stringify(Object.keys(starredSet)));
  }

  function isStarred(id) {
    return !!starredSet[id];
  }

  function toggleStar(id) {
    if (starredSet[id]) {
      delete starredSet[id];
      saveStarredSet();
      return false;
    }
    starredSet[id] = true;
    saveStarredSet();
    return true;
  }

  /* ── Utilities ── */
  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function slugify(text) {
    return String(text || '')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '')
      .slice(0, 48) || 'card';
  }

  function computeCardId(tab, secId, titleText, seenIds) {
    var base = 'card-' + tab + '-' + (secId || 'sec') + '-' + slugify(titleText);
    if (!seenIds[base]) {
      seenIds[base] = 1;
      return base;
    }
    seenIds[base] += 1;
    return base + '-' + seenIds[base];
  }

  function getCleanSectionTitle(secEl) {
    var clone = secEl.cloneNode(true);
    var remove = clone.querySelectorAll('.icon, .section-anchor, .severity');
    for (var i = 0; i < remove.length; i++) {
      if (remove[i].parentNode) remove[i].parentNode.removeChild(remove[i]);
    }
    return clone.textContent.replace(/\s+/g, ' ').trim();
  }

  function copyText(text) {
    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      return navigator.clipboard.writeText(text).catch(function () {
        return fallbackCopy(text);
      });
    }
    return fallbackCopy(text);
  }

  function fallbackCopy(text) {
    return new Promise(function (resolve, reject) {
      try {
        var ta = document.createElement('textarea');
        ta.value = text;
        ta.setAttribute('readonly', '');
        ta.style.position = 'fixed';
        ta.style.top = '-9999px';
        ta.style.left = '-9999px';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
        resolve();
      } catch (e) {
        reject(e);
      }
    });
  }

  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add('visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toastEl.classList.remove('visible');
    }, 2000);
  }

  function buildFullHashUrl(tab, targetId) {
    var base = location.href.split('#')[0];
    return base + '#' + tab + (targetId ? '/' + targetId : '');
  }

  /* ── Platform Shortcut Hint (Mac vs non-Mac) ── */
  var isMac = /Mac|iPhone|iPad|iPod/i.test(navigator.platform || navigator.userAgent || '');
  if (cmdTriggerBtn) {
    var kbdText = isMac ? '⌘K' : 'Ctrl K';
    cmdTriggerBtn.innerHTML = '<kbd>' + kbdText + '</kbd>';
    cmdTriggerBtn.title = 'Command Palette (' + kbdText + ')';
  }

  /* ── Appearance / Theme Manager (Device, Light, Dark + live OS sync) ── */
  var themeMenuOpen = false;

  function getSystemTheme() {
    return (window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches) ? 'light' : 'dark';
  }

  function getThemePreference() {
    var saved = safeGetStorage('theme');
    return (saved === 'light' || saved === 'dark') ? saved : 'system';
  }

  function formatThemeLabel(pref, sys) {
    if (pref === 'light') return 'Light';
    if (pref === 'dark') return 'Dark';
    return 'Device (' + (sys === 'light' ? 'Light' : 'Dark') + ')';
  }

  function applyThemePreference(pref, persist) {
    var normalized = (pref === 'light' || pref === 'dark') ? pref : 'system';
    var sys = getSystemTheme();
    var resolved = normalized === 'system' ? sys : normalized;

    document.documentElement.setAttribute('data-theme-pref', normalized);
    if (resolved === 'light') {
      document.documentElement.setAttribute('data-theme', 'light');
    } else {
      document.documentElement.removeAttribute('data-theme');
    }

    if (hljsLink) {
      hljsLink.href = resolved === 'light' ? HLJS_LIGHT : HLJS_DARK;
    }

    if (themeToggleBtn) {
      themeToggleBtn.innerHTML = normalized === 'light'
        ? ICONS.sun
        : (normalized === 'dark' ? ICONS.moon : ICONS.monitor);
      var label = 'Appearance: ' + formatThemeLabel(normalized, sys);
      themeToggleBtn.title = label;
      themeToggleBtn.setAttribute('aria-label', label);
    }

    if (themeMenuEl) {
      var hint = themeMenuEl.querySelector('[data-system-hint]');
      if (hint) hint.textContent = '(' + (sys === 'light' ? 'Light' : 'Dark') + ')';
      themeMenuEl.querySelectorAll('.theme-option[data-theme-value]').forEach(function (opt) {
        var active = opt.getAttribute('data-theme-value') === normalized;
        opt.classList.toggle('active', active);
        opt.setAttribute('aria-checked', active ? 'true' : 'false');
      });
    }

    if (persist) {
      if (normalized === 'system') safeRemoveStorage('theme');
      else safeSetStorage('theme', normalized);
    }
  }

  function openThemeMenu() {
    if (!themeMenuEl || !themeToggleBtn) return;
    themeMenuOpen = true;
    themeMenuEl.classList.add('open');
    themeToggleBtn.setAttribute('aria-expanded', 'true');
  }

  function closeThemeMenu(restoreFocus) {
    if (!themeMenuEl || !themeToggleBtn) return;
    themeMenuOpen = false;
    themeMenuEl.classList.remove('open');
    themeToggleBtn.setAttribute('aria-expanded', 'false');
    if (restoreFocus) themeToggleBtn.focus();
  }

  applyThemePreference(getThemePreference(), false);

  if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', function (e) {
      e.stopPropagation();
      if (themeMenuEl) {
        if (themeMenuOpen) closeThemeMenu(false);
        else openThemeMenu();
      } else {
        var cur = getThemePreference();
        var order = ['system', 'light', 'dark'];
        var next = order[(order.indexOf(cur) + 1) % order.length];
        applyThemePreference(next, true);
        showToast('Appearance: ' + formatThemeLabel(next, getSystemTheme()));
      }
    });
  }

  if (themeMenuEl) {
    themeMenuEl.addEventListener('click', function (e) {
      var opt = e.target.closest('.theme-option[data-theme-value]');
      if (!opt) return;
      var val = opt.getAttribute('data-theme-value');
      applyThemePreference(val, true);
      closeThemeMenu(true);
      showToast('Appearance: ' + formatThemeLabel(val, getSystemTheme()));
    });

    themeMenuEl.addEventListener('keydown', function (e) {
      var opts = Array.prototype.slice.call(themeMenuEl.querySelectorAll('.theme-option'));
      if (!opts.length) return;
      var idx = opts.indexOf(document.activeElement);
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        opts[(idx + 1 + opts.length) % opts.length].focus();
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        opts[(idx - 1 + opts.length) % opts.length].focus();
      } else if (e.key === 'Escape') {
        e.preventDefault();
        closeThemeMenu(true);
      }
    });
  }

  document.addEventListener('click', function (e) {
    if (themeMenuOpen && themeSwitcherEl && !themeSwitcherEl.contains(e.target)) {
      closeThemeMenu(false);
    }
  });

  if (window.matchMedia) {
    var colorSchemeMq = window.matchMedia('(prefers-color-scheme: light)');
    var onSystemThemeChange = function () {
      applyThemePreference(getThemePreference(), false);
    };
    if (colorSchemeMq.addEventListener) {
      colorSchemeMq.addEventListener('change', onSystemThemeChange);
    } else if (colorSchemeMq.addListener) {
      colorSchemeMq.addListener(onSystemThemeChange);
    }
  }

  window.addEventListener('storage', function (e) {
    if (e.key === 'theme' || e.key === null) {
      applyThemePreference(getThemePreference(), false);
    }
  });

  /* ── Sidebar Toggle (Mobile) ── */
  function openSidebar() {
    if (sidebarEl) sidebarEl.classList.add('open');
    if (overlayEl) overlayEl.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeSidebar() {
    if (sidebarEl) sidebarEl.classList.remove('open');
    if (overlayEl) overlayEl.classList.remove('active');
    document.body.style.overflow = '';
  }

  if (hamburgerBtn) hamburgerBtn.addEventListener('click', openSidebar);
  if (sidebarCloseBtn) sidebarCloseBtn.addEventListener('click', closeSidebar);
  if (overlayEl) overlayEl.addEventListener('click', closeSidebar);
  if (sidebarEl) {
    sidebarEl.addEventListener('mouseenter', function () { sidebarPointerInside = true; });
    sidebarEl.addEventListener('mouseleave', function () { sidebarPointerInside = false; });
  }

  /* ── Shimmer Loading Skeleton ── */
  function renderSkeleton() {
    var cards = '';
    for (var i = 0; i < 4; i++) {
      cards +=
        '<div class="skeleton-card" aria-hidden="true">' +
          '<div class="skeleton-line w-40"></div>' +
          '<div class="skeleton-line w-80"></div>' +
          '<div class="skeleton-line h-block w-100"></div>' +
          '<div class="skeleton-line w-60"></div>' +
        '</div>';
    }
    contentEl.innerHTML =
      '<div class="main">' +
        '<div class="skeleton-grid" aria-label="Loading content">' + cards + '</div>' +
      '</div>';
  }

  /* ── Card & Section Enrichment (Idempotent) ── */
  function enrichContent(root, tab) {
    var seenIds = {};
    var curSecId = 'sec';
    var grid = root.querySelector('.cards-grid') || root;

    Array.prototype.slice.call(grid.children).forEach(function (child) {
      if (child.classList.contains('section-title')) {
        if (child.id) curSecId = child.id;
        if (child.id && !child.querySelector('.section-anchor')) {
          var cleanTitle = getCleanSectionTitle(child);
          var secBtn = document.createElement('button');
          secBtn.type = 'button';
          secBtn.className = 'section-anchor';
          secBtn.setAttribute('data-anchor-id', child.id);
          secBtn.title = 'Copy link to ' + cleanTitle;
          secBtn.setAttribute('aria-label', 'Copy link to ' + cleanTitle);
          secBtn.textContent = '#';
          child.appendChild(secBtn);
        }
        return;
      }

      if (!child.classList.contains('card')) return;
      var card = child;
      var titleEl = card.querySelector('.card-title');
      var titleText = titleEl ? titleEl.textContent.replace(/\s+/g, ' ').trim() : 'Card';

      if (!card.id) {
        card.id = computeCardId(tab, curSecId, titleText, seenIds);
      } else {
        seenIds[card.id] = 1;
      }

      var hasPre = !!card.querySelector('pre');
      var hasTable = !!card.querySelector('.ctable');
      var hasNote = !!card.querySelector('.note, .warn-note');
      var hasWarnTag = !!card.querySelector('.tag.warn, .tag.danger');
      var isKeyPointsTitle = titleText.toLowerCase() === 'key points';
      var isKeyPointsCard = isKeyPointsTitle || (hasNote && !hasPre && !hasTable);

      var kind = isKeyPointsCard ? 'keypoints' : (hasTable ? 'table' : 'code');
      card.setAttribute('data-kind', kind);
      card.dataset.hasCode = hasPre ? '1' : '';
      card.dataset.hasTable = hasTable ? '1' : '';
      card.dataset.hasKeypoints = (isKeyPointsTitle || hasNote || hasWarnTag) ? '1' : '';

      if (isKeyPointsCard) card.classList.add('card--keypoints');
      if (hasTable) card.classList.add('card--table');

      /* Wrap every <pre> inside .code-wrap with a Copy button */
      Array.prototype.slice.call(card.querySelectorAll('pre')).forEach(function (pre) {
        if (pre.parentElement && pre.parentElement.classList.contains('code-wrap')) return;
        var wrap = document.createElement('div');
        wrap.className = 'code-wrap';
        var copyBtn = document.createElement('button');
        copyBtn.type = 'button';
        copyBtn.className = 'copy-btn';
        copyBtn.setAttribute('aria-label', 'Copy code');
        copyBtn.innerHTML = ICONS.copy + '<span>Copy</span>';
        pre.parentNode.insertBefore(wrap, pre);
        wrap.appendChild(copyBtn);
        wrap.appendChild(pre);
      });

      /* Wrap every .ctable inside .table-scroll */
      Array.prototype.slice.call(card.querySelectorAll('.ctable')).forEach(function (tbl) {
        if (tbl.parentElement && tbl.parentElement.classList.contains('table-scroll')) return;
        var scroller = document.createElement('div');
        scroller.className = 'table-scroll';
        tbl.parentNode.insertBefore(scroller, tbl);
        scroller.appendChild(tbl);
      });

      /* Inject .card-actions into .card-header */
      var header = card.querySelector('.card-header');
      if (header && !header.querySelector('.card-actions')) {
        var actions = document.createElement('div');
        actions.className = 'card-actions';

        var starBtn = document.createElement('button');
        starBtn.type = 'button';
        starBtn.className = 'card-action-btn star-btn';
        starBtn.setAttribute('data-card-id', card.id);
        starBtn.title = 'Star card';
        starBtn.setAttribute('aria-label', 'Star ' + titleText);
        starBtn.setAttribute('aria-pressed', 'false');
        starBtn.innerHTML = ICONS.star;

        var anchorBtn = document.createElement('button');
        anchorBtn.type = 'button';
        anchorBtn.className = 'card-action-btn anchor-btn';
        anchorBtn.setAttribute('data-card-id', card.id);
        anchorBtn.title = 'Copy link to card';
        anchorBtn.setAttribute('aria-label', 'Copy link to ' + titleText);
        anchorBtn.innerHTML = ICONS.link;

        actions.appendChild(starBtn);
        actions.appendChild(anchorBtn);
        header.appendChild(actions);
      }
    });
  }

  function buildSearchIndex(root) {
    root.querySelectorAll('.card').forEach(function (card) {
      if (card.dataset.search) return;
      var title = card.querySelector('.card-title');
      var tags = card.querySelector('.card-tags');
      var body = card.querySelector('.card-notes, .card-desc, .card-body');
      var parts = [
        title ? title.textContent : '',
        tags ? tags.textContent : '',
        body ? body.textContent : card.textContent
      ];
      card.dataset.search = parts.join(' ').toLowerCase().replace(/\s+/g, ' ').trim();
    });
  }

  /* ── Sync Star States in DOM + Hero Chip Count ── */
  function syncStarsInDom() {
    var starCount = 0;
    contentEl.querySelectorAll('.card[id]').forEach(function (card) {
      var starred = isStarred(card.id);
      if (starred) starCount++;
      card.classList.toggle('card--starred', starred);
      var btn = card.querySelector('.star-btn');
      if (btn) {
        btn.classList.toggle('is-starred', starred);
        btn.setAttribute('aria-pressed', starred ? 'true' : 'false');
        btn.title = starred ? 'Remove star' : 'Star card';
        btn.innerHTML = starred ? ICONS.starFilled : ICONS.star;
      }
    });
    var chipCount = contentEl.querySelector('[data-star-count]');
    if (chipCount) chipCount.textContent = String(starCount);
  }

  /* ── Tab Hero + Filter Chips ── */
  function buildTabHero(main, tab) {
    var existing = main.querySelector('.tab-hero');
    if (existing) existing.parentNode.removeChild(existing);

    var info = TABS[tab];
    var cards = main.querySelectorAll('.card');
    var sections = main.querySelectorAll('.section-title[id]');
    var total = cards.length;
    var codeCount = 0;
    var tableCount = 0;
    var kpCount = 0;
    var starCount = 0;

    for (var i = 0; i < cards.length; i++) {
      var c = cards[i];
      if (c.dataset.hasCode === '1') codeCount++;
      if (c.dataset.hasTable === '1') tableCount++;
      if (c.dataset.hasKeypoints === '1') kpCount++;
      if (c.id && isStarred(c.id)) starCount++;
    }

    var hero = document.createElement('section');
    hero.className = 'tab-hero';
    hero.setAttribute('aria-label', info.label + ' reference overview');

    hero.innerHTML =
      '<div class="tab-hero-row">' +
        '<div>' +
          '<h1 class="tab-hero-title">' +
            '<span class="tab-hero-icon" aria-hidden="true">' + info.icon + '</span>' +
            '<span>' + escapeHtml(info.label) + ' Reference</span>' +
          '</h1>' +
          '<p class="tab-hero-desc">' + escapeHtml(info.desc) + '</p>' +
        '</div>' +
        '<div class="tab-hero-stats">' +
          '<span class="stat-pill">' + total + ' cards</span>' +
          '<span class="stat-pill">' + sections.length + ' categories</span>' +
        '</div>' +
      '</div>' +
      '<div class="filter-bar" role="toolbar" aria-label="Quick filters">' +
        '<button type="button" class="filter-chip' + (activeFilter === 'all' ? ' active' : '') + '" data-filter="all">All <span class="filter-count">' + total + '</span></button>' +
        '<button type="button" class="filter-chip' + (activeFilter === 'code' ? ' active' : '') + '" data-filter="code">Code Templates <span class="filter-count">' + codeCount + '</span></button>' +
        '<button type="button" class="filter-chip' + (activeFilter === 'table' ? ' active' : '') + '" data-filter="table">Complexity <span class="filter-count">' + tableCount + '</span></button>' +
        '<button type="button" class="filter-chip' + (activeFilter === 'keypoints' ? ' active' : '') + '" data-filter="keypoints">Key Points &amp; Pitfalls <span class="filter-count">' + kpCount + '</span></button>' +
        '<button type="button" class="filter-chip' + (activeFilter === 'starred' ? ' active' : '') + '" data-filter="starred">Starred <span class="filter-count" data-star-count>' + starCount + '</span></button>' +
      '</div>';

    main.insertBefore(hero, main.firstChild);
  }

  /* ── Smart Grouped Sidebar ── */
  function sectionHash(tab, sectionId) {
    return '#' + tab + '/' + sectionId;
  }

  function countSectionCards(secEl) {
    var total = 0;
    var visible = 0;
    var next = secEl.nextElementSibling;
    while (next && !next.classList.contains('section-title')) {
      if (next.classList.contains('card')) {
        total++;
        if (!next.classList.contains('is-hidden')) visible++;
      }
      next = next.nextElementSibling;
    }
    return { total: total, visible: visible };
  }

  function buildNavLinks() {
    if (!navLinksEl) return;
    navLinksEl.innerHTML = '';
    lastActiveNavId = null;

    var sections = Array.prototype.slice.call(contentEl.querySelectorAll('.section-title[id]'));
    var groupOrder = SIDEBAR_GROUPS.map(function (g) { return g.label; });
    groupOrder.push('More');

    var grouped = {};
    groupOrder.forEach(function (label) { grouped[label] = []; });

    sections.forEach(function (sec) {
      var groupName = SECTION_TO_GROUP[sec.id] || 'More';
      grouped[groupName].push(sec);
    });

    var frag = document.createDocumentFragment();
    groupOrder.forEach(function (label) {
      var list = grouped[label];
      if (!list || !list.length) return;

      var header = document.createElement('div');
      header.className = 'sidebar-group-label';
      header.textContent = label;
      frag.appendChild(header);

      list.forEach(function (sec) {
        var counts = countSectionCards(sec);
        var cleanTitle = getCleanSectionTitle(sec);

        var a = document.createElement('a');
        a.className = 'nav-link';
        a.href = sectionHash(currentTab, sec.id);
        a.setAttribute('data-section-id', sec.id);
        a.title = cleanTitle;
        a.innerHTML =
          '<span class="nav-label">' + escapeHtml(cleanTitle) + '</span>' +
          '<span class="nav-count">' + counts.total + '</span>';

        a.addEventListener('click', function (e) {
          e.preventDefault();
          closeSidebar();
          if (sec.classList.contains('is-hidden')) {
            resetSearchAndFilters();
          }
          history.replaceState(null, '', sectionHash(currentTab, sec.id));
          sec.scrollIntoView({ behavior: 'smooth', block: 'start' });
          updateActiveNavLink(sec.id);
        });
        frag.appendChild(a);
      });
    });

    navLinksEl.appendChild(frag);
    cachedSections = contentEl.querySelectorAll('.section-title[id]');
    cachedNavLinks = navLinksEl.querySelectorAll('.nav-link');
    updateActiveNavLink();
  }

  function updateSidebarCounts(isFiltering) {
    if (!navLinksEl) return;
    var sections = cachedSections || contentEl.querySelectorAll('.section-title[id]');
    var byId = {};
    for (var i = 0; i < sections.length; i++) {
      byId[sections[i].id] = countSectionCards(sections[i]);
    }
    var links = cachedNavLinks || navLinksEl.querySelectorAll('.nav-link');
    for (var j = 0; j < links.length; j++) {
      var secId = links[j].getAttribute('data-section-id');
      if (!secId || !byId[secId]) continue;
      var cnt = isFiltering ? byId[secId].visible : byId[secId].total;
      var badge = links[j].querySelector('.nav-count');
      if (badge) badge.textContent = String(cnt);
      links[j].classList.toggle('is-dimmed', isFiltering && cnt === 0);
    }
  }

  var NAV_OFFSET = 90;

  function updateActiveNavLink(forcedId) {
    if (!navLinksEl) return;
    var sections = cachedSections || contentEl.querySelectorAll('.section-title[id]');
    var links = cachedNavLinks || navLinksEl.querySelectorAll('.nav-link');
    if (!sections.length) return;

    var currentId = forcedId || null;
    if (!currentId) {
      for (var i = 0; i < sections.length; i++) {
        if (sections[i].classList.contains('is-hidden')) continue;
        if (!currentId) currentId = sections[i].id;
        if (sections[i].getBoundingClientRect().top <= NAV_OFFSET) {
          currentId = sections[i].id;
        }
      }
    }
    if (!currentId || currentId === lastActiveNavId) return;
    lastActiveNavId = currentId;

    var activeLink = null;
    for (var j = 0; j < links.length; j++) {
      var isMatch = links[j].getAttribute('data-section-id') === currentId;
      links[j].classList.toggle('active', isMatch);
      if (isMatch) activeLink = links[j];
    }

    if (activeLink && !sidebarPointerInside && typeof activeLink.scrollIntoView === 'function') {
      activeLink.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    }
  }

  /* ── Reading Progress Bar + Scroll-to-Top + Scrollspy ── */
  function updateReadingProgress() {
    if (!readingProgressBar) return;
    var docH = document.documentElement.scrollHeight - window.innerHeight;
    var pct = docH > 0 ? Math.min(100, Math.max(0, (window.scrollY / docH) * 100)) : 0;
    readingProgressBar.style.width = pct.toFixed(2) + '%';
  }

  var scrollTick = false;
  window.addEventListener('scroll', function () {
    if (scrollTick) return;
    scrollTick = true;
    requestAnimationFrame(function () {
      scrollTick = false;
      updateReadingProgress();
      if (scrollTopBtn) scrollTopBtn.classList.toggle('visible', window.scrollY > 400);
      updateActiveNavLink();
    });
  }, { passive: true });

  if (scrollTopBtn) {
    scrollTopBtn.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ── Search, Quick Filters & Cross-Tab Empty State ── */
  function setSectionHeaderVisibility(sec, visible) {
    sec.classList.toggle('is-hidden', !visible);
    var next = sec.nextElementSibling;
    while (next && !next.classList.contains('section-title')) {
      if (!next.classList.contains('card') && !next.classList.contains('empty-state')) {
        next.classList.toggle('is-hidden', !visible);
      }
      next = next.nextElementSibling;
    }
  }

  function cardMatchesFilter(card, filter) {
    if (filter === 'all') return true;
    if (filter === 'code') return card.dataset.hasCode === '1';
    if (filter === 'table') return card.dataset.hasTable === '1';
    if (filter === 'keypoints') return card.dataset.hasKeypoints === '1';
    if (filter === 'starred') return !!card.id && isStarred(card.id);
    return true;
  }

  function tokensMatch(haystack, tokens) {
    for (var i = 0; i < tokens.length; i++) {
      if (haystack.indexOf(tokens[i]) === -1) return false;
    }
    return true;
  }

  function countMatchesInTab(tab, tokens) {
    if (!tokens.length) return 0;
    var idx = ensureCmdIndex(tab);
    if (!idx) return null;
    var count = 0;
    for (var i = 0; i < idx.length; i++) {
      if (idx[i].type === 'card' && tokensMatch(idx[i].search, tokens)) {
        count++;
      }
    }
    return count;
  }

  function renderEmptyState(grid, rawQuery, tokens) {
    var existing = grid.querySelector('.empty-state');
    if (existing) existing.parentNode.removeChild(existing);

    var tabInfo = TABS[currentTab];
    var titleText;
    var descText;

    if (rawQuery) {
      titleText = 'No matches for "' + rawQuery + '" in ' + tabInfo.label;
      descText = 'Try fewer keywords, clear filters, or check matches in another language.';
    } else if (activeFilter === 'starred') {
      titleText = 'No starred cards in ' + tabInfo.label + ' yet';
      descText = 'Click the star icon on any card header to bookmark your go-to templates here.';
    } else {
      titleText = 'No matching cards in ' + tabInfo.label;
      descText = 'Reset active filters to browse all cards in this reference.';
    }

    var el = document.createElement('div');
    el.className = 'empty-state';
    el.innerHTML =
      '<div class="empty-state-icon" aria-hidden="true">' + ICONS.search + '</div>' +
      '<div class="empty-state-title">' + escapeHtml(titleText) + '</div>' +
      '<p class="empty-state-desc">' + escapeHtml(descText) + '</p>' +
      '<div class="empty-state-actions">' +
        '<button type="button" class="cross-tab-btn primary" data-reset-filters>Reset search &amp; filters</button>' +
      '</div>';

    var actionsEl = el.querySelector('.empty-state-actions');

    if (tokens.length > 0) {
      var capturedTab = currentTab;
      var capturedQuery = rawQuery;
      TAB_ORDER.forEach(function (otherTab) {
        if (otherTab === currentTab) return;
        var count = countMatchesInTab(otherTab, tokens);
        if (count === null) {
          /* Lazily fetch uncached tab and append cross-tab button if matches exist */
          fetchTabCached(otherTab).then(function () {
            if (currentTab !== capturedTab) return;
            if (!searchInput || searchInput.value.trim() !== capturedQuery) return;
            if (!el.parentNode) return;
            if (actionsEl.querySelector('[data-switch-tab="' + otherTab + '"]')) return;
            var lateCount = countMatchesInTab(otherTab, tokens);
            if (lateCount && lateCount > 0) {
              var lateBtn = document.createElement('button');
              lateBtn.type = 'button';
              lateBtn.className = 'cross-tab-btn';
              lateBtn.setAttribute('data-switch-tab', otherTab);
              lateBtn.textContent = TABS[otherTab].label + ' (' + lateCount + ')';
              actionsEl.appendChild(lateBtn);
            }
          }).catch(function () { /* ignore */ });
        } else if (count > 0) {
          var btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'cross-tab-btn';
          btn.setAttribute('data-switch-tab', otherTab);
          btn.textContent = TABS[otherTab].label + ' (' + count + ')';
          actionsEl.appendChild(btn);
        }
      });
    }

    grid.appendChild(el);
  }

  function applyFilters() {
    var rawQuery = searchInput ? searchInput.value.trim() : '';
    var tokens = rawQuery ? rawQuery.toLowerCase().split(/\s+/).filter(Boolean) : [];
    var isFiltering = tokens.length > 0 || activeFilter !== 'all';

    if (searchClearBtn) {
      searchClearBtn.classList.toggle('is-hidden', !rawQuery);
    }

    var cards = contentEl.querySelectorAll('.card');
    if (cards.length) {
      var totalCards = cards.length;
      var visibleTotal = 0;

      for (var i = 0; i < totalCards; i++) {
        var card = cards[i];
        var hay = card.dataset.search || '';
        var match = cardMatchesFilter(card, activeFilter) && (!tokens.length || tokensMatch(hay, tokens));
        card.classList.toggle('is-hidden', !match);
        if (match) visibleTotal++;
      }

      var sections = contentEl.querySelectorAll('.section-title');
      for (var s = 0; s < sections.length; s++) {
        var counts = countSectionCards(sections[s]);
        setSectionHeaderVisibility(sections[s], counts.visible > 0);
      }

      if (searchCountEl) {
        if (isFiltering) {
          searchCountEl.textContent = visibleTotal + ' / ' + totalCards;
          searchCountEl.classList.remove('is-hidden');
        } else {
          searchCountEl.textContent = '';
          searchCountEl.classList.add('is-hidden');
        }
      }

      updateSidebarCounts(isFiltering);

      var grid = contentEl.querySelector('.cards-grid');
      if (grid) {
        var oldEmpty = grid.querySelector('.empty-state');
        if (oldEmpty) oldEmpty.parentNode.removeChild(oldEmpty);
        if (visibleTotal === 0 && totalCards > 0) {
          renderEmptyState(grid, rawQuery, tokens);
        }
      }
    }

    lastActiveNavId = null;
    updateActiveNavLink();
    updateReadingProgress();
  }

  function setActiveFilter(filter) {
    activeFilter = filter || 'all';
    contentEl.querySelectorAll('.filter-chip[data-filter]').forEach(function (chip) {
      chip.classList.toggle('active', chip.getAttribute('data-filter') === activeFilter);
    });
    applyFilters();
  }

  function resetSearchAndFilters() {
    clearTimeout(searchTimer);
    if (searchInput) searchInput.value = '';
    setActiveFilter('all');
  }

  if (searchInput) {
    searchInput.addEventListener('input', function () {
      clearTimeout(searchTimer);
      searchTimer = setTimeout(applyFilters, 100);
    });
    searchInput.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        e.preventDefault();
        if (searchInput.value) {
          clearTimeout(searchTimer);
          searchInput.value = '';
          applyFilters();
        } else {
          searchInput.blur();
        }
      }
    });
  }

  if (searchClearBtn) {
    searchClearBtn.addEventListener('click', function () {
      if (!searchInput) return;
      clearTimeout(searchTimer);
      searchInput.value = '';
      applyFilters();
      searchInput.focus();
    });
  }

  /* ── Delegated Content Clicks (Copy, Star, Anchor, Filter, Empty State) ── */
  contentEl.addEventListener('click', function (e) {
    var target = e.target;

    /* Copy code button */
    var copyBtn = target.closest('.copy-btn');
    if (copyBtn) {
      var wrap = copyBtn.closest('.code-wrap');
      var codeEl = wrap && wrap.querySelector('pre code, pre');
      if (!codeEl) return;
      copyText(codeEl.textContent || '').then(function () {
        copyBtn.classList.add('copied');
        copyBtn.innerHTML = ICONS.check + '<span>Copied</span>';
        clearTimeout(copyBtn._copyTimer);
        copyBtn._copyTimer = setTimeout(function () {
          copyBtn.classList.remove('copied');
          copyBtn.innerHTML = ICONS.copy + '<span>Copy</span>';
        }, 1800);
      }).catch(function () {
        showToast('Could not copy to clipboard');
      });
      return;
    }

    /* Star button */
    var starBtn = target.closest('.star-btn');
    if (starBtn) {
      var cardId = starBtn.getAttribute('data-card-id');
      if (!cardId) return;
      var nowStarred = toggleStar(cardId);
      syncStarsInDom();
      if (activeFilter === 'starred') applyFilters();
      showToast(nowStarred ? 'Starred card' : 'Removed from starred');
      return;
    }

    /* Card anchor button */
    var anchorBtn = target.closest('.anchor-btn');
    if (anchorBtn) {
      var aCardId = anchorBtn.getAttribute('data-card-id');
      if (!aCardId) return;
      var cardUrl = buildFullHashUrl(currentTab, aCardId);
      copyText(cardUrl).then(function () {
        anchorBtn.classList.add('copied');
        clearTimeout(anchorBtn._copyTimer);
        anchorBtn._copyTimer = setTimeout(function () {
          anchorBtn.classList.remove('copied');
        }, 1400);
        showToast('Link copied');
      }).catch(function () {
        showToast('Could not copy link');
      });
      return;
    }

    /* Section anchor button */
    var secAnchor = target.closest('.section-anchor');
    if (secAnchor) {
      var secId = secAnchor.getAttribute('data-anchor-id');
      if (!secId) return;
      var secUrl = buildFullHashUrl(currentTab, secId);
      copyText(secUrl).then(function () {
        secAnchor.classList.add('copied');
        clearTimeout(secAnchor._copyTimer);
        secAnchor._copyTimer = setTimeout(function () {
          secAnchor.classList.remove('copied');
        }, 1400);
        showToast('Link copied');
      }).catch(function () {
        showToast('Could not copy link');
      });
      return;
    }

    /* Quick filter chip */
    var filterChip = target.closest('.filter-chip[data-filter]');
    if (filterChip) {
      setActiveFilter(filterChip.getAttribute('data-filter'));
      return;
    }

    /* Empty-state reset button */
    if (target.closest('[data-reset-filters]')) {
      resetSearchAndFilters();
      if (searchInput) searchInput.focus();
      return;
    }

    /* Cross-tab jump button */
    var switchBtn = target.closest('[data-switch-tab]');
    if (switchBtn) {
      var destTab = switchBtn.getAttribute('data-switch-tab');
      if (destTab && TABS[destTab]) {
        pendingQuery = searchInput ? searchInput.value.trim() : '';
        location.hash = destTab;
      }
      return;
    }

    /* Retry load button */
    var retryBtn = target.closest('[data-retry-tab]');
    if (retryBtn) {
      var retryTab = retryBtn.getAttribute('data-retry-tab');
      if (retryTab && TABS[retryTab]) {
        currentTab = null;
        loadTab(retryTab, null);
      }
      return;
    }
  });

  /* ── Command Palette Index & Modal ── */
  function buildCmdIndexFromHtml(tab, html) {
    var tmp = document.createElement('div');
    tmp.innerHTML = html;
    var grid = tmp.querySelector('.cards-grid') || tmp;
    var items = [];
    var seenIds = {};
    var curSecId = 'sec';
    var curSecTitle = TABS[tab].label;
    var langText = (TABS[tab].label + ' ' + TABS[tab].short + ' ' + tab).toLowerCase();

    Array.prototype.slice.call(grid.children).forEach(function (child) {
      if (child.classList.contains('section-title') && child.id) {
        curSecId = child.id;
        curSecTitle = getCleanSectionTitle(child);
        items.push({
          type: 'section',
          tab: tab,
          id: curSecId,
          title: curSecTitle,
          titleLower: curSecTitle.toLowerCase(),
          sectionTitle: TABS[tab].label + ' · Category',
          search: (curSecTitle + ' ' + langText).toLowerCase()
        });
        return;
      }

      if (!child.classList.contains('card')) return;
      var titleEl = child.querySelector('.card-title');
      var titleText = titleEl ? titleEl.textContent.replace(/\s+/g, ' ').trim() : 'Card';
      var id = child.id || computeCardId(tab, curSecId, titleText, seenIds);
      var tags = child.querySelector('.card-tags');
      var body = child.querySelector('.card-notes, .card-desc, .card-body');
      var hay = [
        titleText,
        curSecTitle,
        langText,
        tags ? tags.textContent : '',
        body ? body.textContent : child.textContent
      ].join(' ').toLowerCase().replace(/\s+/g, ' ').trim();

      items.push({
        type: 'card',
        tab: tab,
        id: id,
        title: titleText,
        titleLower: titleText.toLowerCase(),
        sectionTitle: curSecTitle,
        search: hay
      });
    });

    cmdIndex[tab] = items;
    return items;
  }

  function ensureCmdIndex(tab) {
    if (cmdIndex[tab]) return cmdIndex[tab];
    if (pageCache[tab] && pageCache[tab].raw) {
      return buildCmdIndexFromHtml(tab, pageCache[tab].raw);
    }
    return null;
  }

  function highlightMatch(text, tokens) {
    if (!tokens.length) return escapeHtml(text);
    var escapedTokens = tokens
      .filter(function (t) { return t.length > 0; })
      .map(function (t) { return t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); });
    if (!escapedTokens.length) return escapeHtml(text);
    var re = new RegExp('(' + escapedTokens.join('|') + ')', 'ig');
    var parts = String(text).split(re);
    var out = '';
    for (var i = 0; i < parts.length; i++) {
      if (i % 2 === 1) out += '<mark>' + escapeHtml(parts[i]) + '</mark>';
      else out += escapeHtml(parts[i]);
    }
    return out;
  }

  function queryCmdItems(rawQuery) {
    var q = rawQuery.trim().toLowerCase();
    var tokens = q ? q.split(/\s+/).filter(Boolean) : [];

    if (!tokens.length) {
      /* Empty query: show current tab sections + starred cards (up to 30) */
      var curItems = ensureCmdIndex(currentTab) || [];
      var starred = [];
      var sections = [];
      TAB_ORDER.forEach(function (tab) {
        var list = ensureCmdIndex(tab) || [];
        for (var i = 0; i < list.length; i++) {
          if (list[i].type === 'card' && isStarred(list[i].id)) {
            starred.push(list[i]);
          }
        }
      });
      for (var s = 0; s < curItems.length; s++) {
        if (curItems[s].type === 'section') sections.push(curItems[s]);
      }
      return {
        groups: [
          { label: 'Starred', items: starred.slice(0, 8) },
          { label: TABS[currentTab].label + ' Categories', items: sections.slice(0, 22) }
        ].filter(function (g) { return g.items.length > 0; }),
        tokens: []
      };
    }

    var scored = [];

    /* Appearance quick commands */
    var sysNow = getSystemTheme();
    var themeCommands = [
      { type: 'theme', themeValue: 'system', title: 'Appearance: Device (' + (sysNow === 'light' ? 'Light' : 'Dark') + ')', titleLower: 'appearance: device system auto theme', sectionTitle: 'Follow OS / device settings', badge: 'Theme', search: 'appearance theme device system auto os settings color scheme' },
      { type: 'theme', themeValue: 'light',  title: 'Appearance: Light', titleLower: 'appearance: light theme', sectionTitle: 'Always use light theme', badge: 'Theme', search: 'appearance theme light mode bright day' },
      { type: 'theme', themeValue: 'dark',   title: 'Appearance: Dark',  titleLower: 'appearance: dark theme',  sectionTitle: 'Always use dark theme',  badge: 'Theme', search: 'appearance theme dark mode night' }
    ];
    for (var tc = 0; tc < themeCommands.length; tc++) {
      var tItem = themeCommands[tc];
      if (!tokensMatch(tItem.search, tokens)) continue;
      var tScore = 80;
      if (tItem.titleLower.indexOf(q) !== -1) tScore += 320;
      for (var tk = 0; tk < tokens.length; tk++) {
        if (tItem.titleLower.indexOf(tokens[tk]) !== -1) tScore += 60;
      }
      scored.push({ item: tItem, score: tScore });
    }

    TAB_ORDER.forEach(function (tab) {
      var list = ensureCmdIndex(tab);
      if (!list) return;
      for (var i = 0; i < list.length; i++) {
        var item = list[i];
        if (!tokensMatch(item.search, tokens)) continue;

        var score = 10;
        if (item.titleLower === q) score += 1000;
        else if (item.titleLower.indexOf(q) === 0) score += 500;
        else if (item.titleLower.indexOf(q) !== -1) score += 300;

        var allInTitle = true;
        for (var t = 0; t < tokens.length; t++) {
          if (item.titleLower.indexOf(tokens[t]) !== -1) score += 45;
          else allInTitle = false;
        }
        if (allInTitle) score += 160;
        if (item.type === 'section' && allInTitle) score += 25;
        if (item.tab === currentTab) score += 15;
        if (item.type === 'card' && isStarred(item.id)) score += 12;

        scored.push({ item: item, score: score });
      }
    });

    scored.sort(function (a, b) {
      return b.score - a.score;
    });

    var top = scored.slice(0, 30).map(function (entry) { return entry.item; });
    return {
      groups: top.length ? [{ label: 'Matches (' + top.length + (scored.length > 30 ? '+' : '') + ')', items: top }] : [],
      tokens: tokens
    };
  }

  function renderCmdResults() {
    if (!cmdResultsEl || !cmdInput) return;
    var res = queryCmdItems(cmdInput.value);
    cmdCurrentItems = [];

    if (!res.groups.length) {
      cmdSelectedIdx = 0;
      cmdResultsEl.innerHTML = '<div class="cmd-empty">No matching algorithms, structures, or categories found.</div>';
      return;
    }

    var html = '';
    var flatIdx = 0;
    res.groups.forEach(function (g) {
      html += '<div class="cmd-group-label">' + escapeHtml(g.label) + '</div>';
      g.items.forEach(function (item) {
        cmdCurrentItems.push(item);
        var isSel = flatIdx === cmdSelectedIdx;
        html +=
          '<button type="button" class="cmd-item' + (isSel ? ' selected' : '') + '" role="option" aria-selected="' + (isSel ? 'true' : 'false') + '" data-cmd-idx="' + flatIdx + '">' +
            '<span class="cmd-item-main">' +
              '<span class="cmd-item-title">' + highlightMatch(item.title, res.tokens) + '</span>' +
              '<span class="cmd-item-sub">' + escapeHtml(item.sectionTitle) + '</span>' +
            '</span>' +
            '<span class="cmd-item-lang">' + escapeHtml(item.badge || TABS[item.tab].short) + '</span>' +
          '</button>';
        flatIdx++;
      });
    });

    if (cmdSelectedIdx >= cmdCurrentItems.length) cmdSelectedIdx = 0;
    cmdResultsEl.innerHTML = html;
    syncCmdSelection(false);
  }

  function syncCmdSelection(shouldScroll) {
    if (!cmdResultsEl) return;
    var els = cmdResultsEl.querySelectorAll('.cmd-item');
    for (var i = 0; i < els.length; i++) {
      var sel = i === cmdSelectedIdx;
      els[i].classList.toggle('selected', sel);
      els[i].setAttribute('aria-selected', sel ? 'true' : 'false');
      if (sel && shouldScroll && typeof els[i].scrollIntoView === 'function') {
        els[i].scrollIntoView({ block: 'nearest' });
      }
    }
  }

  function openCmdPalette() {
    if (!cmdOverlay || !cmdInput) return;
    cmdOpen = true;
    cmdSelectedIdx = 0;
    cmdOverlay.classList.add('open');
    document.body.style.overflow = 'hidden';
    cmdInput.value = '';
    renderCmdResults();
    cmdInput.focus();

    /* Immediately ensure all tabs are fetched so palette covers all 4 languages */
    TAB_ORDER.forEach(function (tab) {
      if (pageCache[tab]) {
        ensureCmdIndex(tab);
        return;
      }
      fetchTabCached(tab).then(function () {
        ensureCmdIndex(tab);
        if (cmdOpen) renderCmdResults();
      }).catch(function () { /* ignore */ });
    });
  }

  function closeCmdPalette() {
    if (!cmdOverlay) return;
    cmdOpen = false;
    cmdOverlay.classList.remove('open');
    if (!sidebarEl || !sidebarEl.classList.contains('open')) {
      document.body.style.overflow = '';
    }
  }

  function selectCmdItem(idx) {
    var item = cmdCurrentItems[idx];
    if (!item) return;
    closeCmdPalette();

    if (item.type === 'theme') {
      applyThemePreference(item.themeValue, true);
      showToast('Appearance: ' + formatThemeLabel(item.themeValue, getSystemTheme()));
      return;
    }

    if (item.tab === currentTab) {
      var targetEl = document.getElementById(item.id);
      if (targetEl && targetEl.classList.contains('is-hidden')) {
        resetSearchAndFilters();
      }
      pendingSection = item.id;
      history.replaceState(null, '', sectionHash(item.tab, item.id));
      scrollToPendingSection();
    } else {
      location.hash = item.tab + '/' + item.id;
    }
  }

  if (cmdTriggerBtn) {
    cmdTriggerBtn.addEventListener('click', openCmdPalette);
  }
  if (cmdCloseBtn) {
    cmdCloseBtn.addEventListener('click', closeCmdPalette);
  }
  if (cmdOverlay) {
    cmdOverlay.addEventListener('click', function (e) {
      if (e.target === cmdOverlay) closeCmdPalette();
    });
  }
  if (cmdInput) {
    cmdInput.addEventListener('input', function () {
      cmdSelectedIdx = 0;
      renderCmdResults();
    });
    cmdInput.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        if (cmdCurrentItems.length) {
          cmdSelectedIdx = (cmdSelectedIdx + 1) % cmdCurrentItems.length;
          syncCmdSelection(true);
        }
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        if (cmdCurrentItems.length) {
          cmdSelectedIdx = (cmdSelectedIdx - 1 + cmdCurrentItems.length) % cmdCurrentItems.length;
          syncCmdSelection(true);
        }
      } else if (e.key === 'Enter') {
        e.preventDefault();
        selectCmdItem(cmdSelectedIdx);
      } else if (e.key === 'Escape') {
        e.preventDefault();
        closeCmdPalette();
      }
    });
  }
  if (cmdResultsEl) {
    cmdResultsEl.addEventListener('click', function (e) {
      var itemBtn = e.target.closest('.cmd-item[data-cmd-idx]');
      if (!itemBtn) return;
      selectCmdItem(parseInt(itemBtn.getAttribute('data-cmd-idx'), 10));
    });
    cmdResultsEl.addEventListener('mousemove', function (e) {
      var itemBtn = e.target.closest('.cmd-item[data-cmd-idx]');
      if (!itemBtn) return;
      var idx = parseInt(itemBtn.getAttribute('data-cmd-idx'), 10);
      if (idx !== cmdSelectedIdx) {
        cmdSelectedIdx = idx;
        syncCmdSelection(false);
      }
    });
  }

  /* ── Global Keyboard Shortcuts (⌘K / Ctrl+K / / / Esc) ── */
  document.addEventListener('keydown', function (e) {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      if (cmdOpen) closeCmdPalette();
      else openCmdPalette();
      return;
    }

    if (e.key === 'Escape') {
      if (themeMenuOpen) {
        e.preventDefault();
        closeThemeMenu(true);
        return;
      }
      if (cmdOpen) {
        e.preventDefault();
        closeCmdPalette();
        return;
      }
      if (sidebarEl && sidebarEl.classList.contains('open')) {
        e.preventDefault();
        closeSidebar();
        return;
      }
    }

    if (e.key === '/' && !e.metaKey && !e.ctrlKey && !e.altKey && !cmdOpen) {
      var active = document.activeElement;
      var tag = active ? active.tagName : '';
      if (tag !== 'INPUT' && tag !== 'TEXTAREA' && tag !== 'SELECT' && !(active && active.isContentEditable)) {
        e.preventDefault();
        openCmdPalette();
      }
    }
  });

  /* ── Tab Routing & Content Loading ── */
  /* Hash forms: #java | #java/sec-math | #java/card-java-... | #sec-math (legacy) */
  function parseHash() {
    var raw = (location.hash || '').replace(/^#/, '');
    if (!raw) return { tab: DEFAULT_TAB, section: null };

    var slash = raw.indexOf('/');
    if (slash !== -1) {
      var tabPart = raw.slice(0, slash);
      var sectionPart = raw.slice(slash + 1);
      if (TABS[tabPart]) return { tab: tabPart, section: sectionPart || null };
    }

    if (TABS[raw]) return { tab: raw, section: null };

    /* Legacy: bare section id like sec-math */
    if (raw.indexOf('sec-') === 0) return { tab: DEFAULT_TAB, section: raw };

    return { tab: DEFAULT_TAB, section: null };
  }

  function updateActiveTab(tab) {
    document.documentElement.setAttribute('data-lang', tab);
    document.querySelectorAll('.tab-btn[data-tab]').forEach(function (btn) {
      var isActive = btn.getAttribute('data-tab') === tab;
      btn.classList.toggle('active', isActive);
      btn.setAttribute('aria-current', isActive ? 'page' : 'false');
    });
  }

  function showLoadError(tab, err) {
    var msg = (err && err.message) ? err.message : 'Failed to load';
    contentEl.innerHTML =
      '<div class="main">' +
        '<div class="empty-state">' +
          '<div class="empty-state-title">Could not load ' + escapeHtml(TABS[tab].label) + ' content</div>' +
          '<p class="empty-state-desc">' + escapeHtml(msg) + '</p>' +
          '<div class="empty-state-actions">' +
            '<button type="button" class="cross-tab-btn primary" data-retry-tab="' + escapeHtml(tab) + '">Retry</button>' +
          '</div>' +
        '</div>' +
      '</div>';
  }

  function fetchTab(tab) {
    return fetch(TABS[tab].file).then(function (r) {
      if (!r.ok) throw new Error('HTTP ' + r.status);
      return r.text();
    });
  }

  function fetchTabCached(tab) {
    if (pageCache[tab]) return Promise.resolve(pageCache[tab].raw);
    if (inflightFetches[tab]) return inflightFetches[tab];
    inflightFetches[tab] = fetchTab(tab).then(function (content) {
      if (!pageCache[tab]) pageCache[tab] = { raw: content, highlighted: null };
      delete inflightFetches[tab];
      return content;
    }, function (err) {
      delete inflightFetches[tab];
      throw err;
    });
    return inflightFetches[tab];
  }

  function highlightBlocks(root, onDone) {
    if (typeof hljs === 'undefined') {
      if (onDone) onDone();
      return;
    }
    var blocks = Array.prototype.slice.call(root.querySelectorAll('pre code'));
    var i = 0;
    var idle = window.requestIdleCallback || function (cb) {
      setTimeout(function () { cb({ timeRemaining: function () { return 16; } }); }, 0);
    };

    function step(deadline) {
      while (i < blocks.length && deadline.timeRemaining() > 0) {
        hljs.highlightElement(blocks[i++]);
      }
      if (i < blocks.length) idle(step);
      else if (onDone) onDone();
    }

    if (blocks.length) idle(step);
    else if (onDone) onDone();
  }

  function serializeCleanGridHtml(main) {
    var clone = main.cloneNode(true);
    var hero = clone.querySelector('.tab-hero');
    if (hero && hero.parentNode) hero.parentNode.removeChild(hero);
    clone.querySelectorAll('.empty-state').forEach(function (el) {
      if (el.parentNode) el.parentNode.removeChild(el);
    });
    clone.querySelectorAll('.is-hidden').forEach(function (el) {
      el.classList.remove('is-hidden');
    });
    clone.querySelectorAll('.card--flash').forEach(function (el) {
      el.classList.remove('card--flash');
    });
    clone.querySelectorAll('.copied').forEach(function (el) {
      el.classList.remove('copied');
      if (el.classList.contains('copy-btn')) {
        el.innerHTML = ICONS.copy + '<span>Copy</span>';
      }
    });
    return clone.innerHTML;
  }

  function findOwningSectionId(el) {
    if (el.classList.contains('section-title') && el.id) return el.id;
    var prev = el.previousElementSibling;
    while (prev) {
      if (prev.classList.contains('section-title') && prev.id) return prev.id;
      prev = prev.previousElementSibling;
    }
    return null;
  }

  function scrollToPendingSection() {
    if (!pendingSection) return;
    var targetId = pendingSection;
    pendingSection = null;
    var el = document.getElementById(targetId);
    if (!el) return;

    if (el.classList.contains('is-hidden')) {
      resetSearchAndFilters();
    }

    requestAnimationFrame(function () {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      var secId = findOwningSectionId(el);
      if (secId) updateActiveNavLink(secId);
      if (el.classList.contains('card')) {
        el.classList.remove('card--flash');
        void el.offsetWidth;
        el.classList.add('card--flash');
        clearTimeout(el._flashTimer);
        el._flashTimer = setTimeout(function () {
          el.classList.remove('card--flash');
        }, 1600);
      }
    });
  }

  function renderContent(html, fromHighlightedCache) {
    contentEl.innerHTML = '<div class="main fade-in">' + html + '</div>';
    var main = contentEl.querySelector('.main');

    activeFilter = 'all';
    cachedSections = null;
    cachedNavLinks = null;
    lastActiveNavId = null;

    enrichContent(main, currentTab);
    buildSearchIndex(main);
    buildTabHero(main, currentTab);
    syncStarsInDom();
    buildNavLinks();

    /* Apply pending cross-tab query or reset search box */
    clearTimeout(searchTimer);
    if (searchInput) {
      if (pendingQuery) {
        searchInput.value = pendingQuery;
        pendingQuery = null;
        applyFilters();
      } else {
        searchInput.value = '';
        if (searchCountEl) {
          searchCountEl.textContent = '';
          searchCountEl.classList.add('is-hidden');
        }
        if (searchClearBtn) searchClearBtn.classList.add('is-hidden');
      }
    }

    window.scrollTo(0, 0);
    updateReadingProgress();
    scrollToPendingSection();

    if (fromHighlightedCache) return;

    var tabForCache = currentTab;
    highlightBlocks(main, function () {
      if (pageCache[tabForCache]) {
        pageCache[tabForCache].highlighted = serializeCleanGridHtml(main);
      }
    });
  }

  function loadTab(tab, section) {
    pendingSection = section || null;

    if (tab === currentTab) {
      if (pendingQuery && searchInput) {
        searchInput.value = pendingQuery;
        pendingQuery = null;
        applyFilters();
      }
      if (pendingSection) scrollToPendingSection();
      return;
    }

    currentTab = tab;
    var info = TABS[tab];
    var seq = ++loadSeq;

    updateActiveTab(tab);
    if (footerEl) footerEl.textContent = info.footer;
    if (searchInput) searchInput.placeholder = info.search;

    var cached = pageCache[tab];
    if (cached && cached.highlighted) {
      renderContent(cached.highlighted, true);
      prefetchOtherTabs();
      return;
    }
    if (cached && cached.raw) {
      ensureCmdIndex(tab);
      renderContent(cached.raw, false);
      prefetchOtherTabs();
      return;
    }

    renderSkeleton();

    fetchTabCached(tab)
      .then(function (content) {
        if (seq !== loadSeq || tab !== currentTab) return;
        ensureCmdIndex(tab);
        renderContent(content, false);
        prefetchOtherTabs();
      })
      .catch(function (err) {
        if (seq !== loadSeq || tab !== currentTab) return;
        delete pageCache[tab];
        showLoadError(tab, err);
      });
  }

  function applyRoute() {
    var route = parseHash();
    loadTab(route.tab, route.section);
  }

  /* ── Tab & Logo Click Handling ── */
  document.querySelectorAll('.tab-btn[data-tab]').forEach(function (btn) {
    btn.addEventListener('click', function (e) {
      e.preventDefault();
      var tab = this.getAttribute('data-tab');
      if (tab === currentTab) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        location.hash = tab;
      }
    });
  });

  if (logoLink) {
    logoLink.addEventListener('click', function (e) {
      e.preventDefault();
      if (currentTab === DEFAULT_TAB) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        location.hash = DEFAULT_TAB;
      }
    });
  }

  window.addEventListener('hashchange', applyRoute);

  /* ── Prefetch Other Tabs During Idle ── */
  function prefetchOtherTabs() {
    var idle = window.requestIdleCallback || function (cb) { setTimeout(cb, 200); };
    TAB_ORDER.forEach(function (tab) {
      if (pageCache[tab] || inflightFetches[tab]) return;
      idle(function () {
        if (pageCache[tab] || inflightFetches[tab]) return;
        fetchTabCached(tab).then(function () {
          ensureCmdIndex(tab);
        }).catch(function () { /* ignore prefetch failures */ });
      });
    });
  }

  /* ── Initial Load ── */
  if (!location.hash) location.hash = DEFAULT_TAB;
  else applyRoute();
})();
