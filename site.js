(function () {
  var KEY = "pw-lang";
  var copy = {
    "zh-CN": {
      lang: "zh-CN",
      label: "简体中文",
      intro: "活着，爱着，赴宴去。",
      description: "Patrick Wong 的个人主页。",
      switcher: "语言",
      creditPrefix: "照片：",
      briefings: "简报",
      writings: "文字",
      sections: "栏目",
      sectionTools: "栏目导航",
      home: "首页",
      all: "全部",
      allSections: "全部栏目",
      search: "搜索",
      archive: "归档",
      about: "关于",
      themeToNight: "切到夜晚",
      themeToDay: "切到白天",
      places: "页面",
      pinned: "置顶",
      pager: "分页",
      pageLabel: "页码",
      perPage: "每页",
      go: "跳转",
      previousPage: "上一页",
      nextPage: "下一页",
      searchLabel: "关键词",
      scope: "范围",
      searchSubmit: "搜索",
      searchLoading: "正在搜索…",
      searchResults: "{count} 条结果",
      searchNoResults: "没有找到匹配内容。",
      searchError: "搜索暂时不可用，请再试一次。",
      entryPager: "文章导航",
      previousArticle: "上一篇",
      nextArticle: "下一篇",
      notFound: "页面不存在，或已经搬走。",
      lockLabel: "答案",
      lockSubmit: "解锁",
      lockError: "答案不对。",
      comments: "评论"
    },
    "zh-HK": {
      lang: "zh-HK",
      label: "繁體中文",
      intro: "活著，愛著，赴宴去。",
      description: "Patrick Wong 的個人主頁。",
      switcher: "語言",
      creditPrefix: "相片：",
      briefings: "簡報",
      writings: "文字",
      sections: "欄目",
      sectionTools: "欄目導覽",
      home: "首頁",
      all: "全部",
      allSections: "全部欄目",
      search: "搜尋",
      archive: "歸檔",
      about: "關於",
      themeToNight: "切到夜晚",
      themeToDay: "切到白天",
      places: "頁面",
      pinned: "置頂",
      pager: "分頁",
      pageLabel: "頁碼",
      perPage: "每頁",
      go: "跳轉",
      previousPage: "上一頁",
      nextPage: "下一頁",
      searchLabel: "關鍵詞",
      scope: "範圍",
      searchSubmit: "搜尋",
      searchLoading: "正在搜尋…",
      searchResults: "{count} 條結果",
      searchNoResults: "找不到相符內容。",
      searchError: "搜尋暫時無法使用，請再試一次。",
      entryPager: "文章導覽",
      previousArticle: "上一篇",
      nextArticle: "下一篇",
      notFound: "頁面不存在，或已經搬走。",
      lockLabel: "答案",
      lockSubmit: "解鎖",
      lockError: "答案不對。",
      comments: "評論"
    },
    en: {
      lang: "en",
      label: "English",
      intro: "Living, Loving, Party Going.",
      description: "Personal site of Patrick Wong.",
      switcher: "Language",
      creditPrefix: "Photo: ",
      briefings: "Briefings",
      writings: "Writings",
      sections: "Sections",
      sectionTools: "Section navigation",
      home: "Home",
      all: "All",
      allSections: "All sections",
      search: "Search",
      archive: "Archive",
      about: "About",
      themeToNight: "Switch to night",
      themeToDay: "Switch to day",
      places: "Pages",
      pinned: "Pinned",
      pager: "Pagination",
      pageLabel: "Page",
      perPage: "Per page",
      go: "Go",
      previousPage: "Previous",
      nextPage: "Next",
      searchLabel: "Keywords",
      scope: "Scope",
      searchSubmit: "Search",
      searchLoading: "Searching…",
      searchResults: "{count} results",
      searchNoResults: "No matching pages.",
      searchError: "Search is unavailable. Please try again.",
      entryPager: "Article navigation",
      previousArticle: "Previous",
      nextArticle: "Next",
      notFound: "This page does not exist, or it has moved.",
      lockLabel: "Answer",
      lockSubmit: "Unlock",
      lockError: "Wrong answer.",
      comments: "Comments"
    }
  };

  var root = document.querySelector(".lang");
  var button = root.querySelector(".lang-button");
  var value = root.querySelector(".lang-value");
  var list = root.querySelector(".lang-list");
  var options = Array.prototype.slice.call(list.querySelectorAll("[role='option']"));
  var activeIndex = 0;

  function preferredLanguage() {
    try {
      var saved = localStorage.getItem(KEY);
      if (copy[saved]) return saved;
    } catch (error) {
      /* Storage can be blocked; use the default. */
    }
    return "en";
  }

  function indexOf(lang) {
    for (var i = 0; i < options.length; i += 1) {
      if (options[i].getAttribute("data-lang") === lang) return i;
    }
    return 0;
  }

  function apply(lang) {
    var text = copy[lang] || copy["zh-CN"];
    document.documentElement.lang = text.lang;
    value.textContent = text.label;
    button.setAttribute("aria-label", text.switcher);
    list.setAttribute("aria-label", text.switcher);

    var nodes = document.querySelectorAll("[data-i18n]");
    for (var i = 0; i < nodes.length; i += 1) {
      var key = nodes[i].getAttribute("data-i18n");
      if (!text[key]) continue;
      if (nodes[i].tagName === "IMG") nodes[i].alt = text[key];
      else nodes[i].textContent = text[key];
    }

    var labelled = document.querySelectorAll("[data-i18n-label]");
    for (var n = 0; n < labelled.length; n += 1) {
      var labelKey = labelled[n].getAttribute("data-i18n-label");
      if (text[labelKey]) labelled[n].setAttribute("aria-label", text[labelKey]);
    }

    var description = document.querySelector('meta[name="description"]');
    if (description) description.setAttribute("content", text.description);

    for (var j = 0; j < options.length; j += 1) {
      var selected = options[j].getAttribute("data-lang") === text.lang;
      options[j].setAttribute("aria-selected", selected ? "true" : "false");
    }
    button.setAttribute("aria-activedescendant", options[indexOf(text.lang)].id);
    refreshCredit();
    refreshLockPrompt();
    refreshSearch();
    refreshThemeToggle();
    refreshGiscus();
  }

  function remember(lang) {
    try {
      localStorage.setItem(KEY, lang);
    } catch (error) {
      /* Ignore private-mode storage failures. */
    }
  }

  function setActive(index) {
    activeIndex = (index + options.length) % options.length;
    for (var i = 0; i < options.length; i += 1) {
      options[i].classList.toggle("is-active", i === activeIndex);
    }
    button.setAttribute("aria-activedescendant", options[activeIndex].id);
  }

  function openList() {
    list.hidden = false;
    button.setAttribute("aria-expanded", "true");
    setActive(indexOf(document.documentElement.lang));
  }

  function closeList() {
    list.hidden = true;
    button.setAttribute("aria-expanded", "false");
    for (var i = 0; i < options.length; i += 1) {
      options[i].classList.remove("is-active");
    }
  }

  function choose(lang) {
    if (!copy[lang]) return;
    remember(lang);
    apply(lang);
    closeList();
  }

  button.addEventListener("click", function () {
    if (list.hidden) openList();
    else closeList();
  });

  button.addEventListener("keydown", function (event) {
    if (list.hidden) {
      if (event.key === "ArrowDown" || event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        openList();
      }
      return;
    }

    if (event.key === "ArrowDown") {
      event.preventDefault();
      setActive(activeIndex + 1);
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setActive(activeIndex - 1);
    } else if (event.key === "Home") {
      event.preventDefault();
      setActive(0);
    } else if (event.key === "End") {
      event.preventDefault();
      setActive(options.length - 1);
    } else if (event.key === "Escape") {
      event.preventDefault();
      closeList();
    } else if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      choose(options[activeIndex].getAttribute("data-lang"));
    } else if (event.key === "Tab") {
      closeList();
    }
  });

  options.forEach(function (option, index) {
    option.addEventListener("click", function () {
      choose(option.getAttribute("data-lang"));
    });
    option.addEventListener("mousemove", function () {
      if (!list.hidden) setActive(index);
    });
  });

  document.addEventListener("click", function (event) {
    if (!root.contains(event.target)) closeList();
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && !list.hidden) closeList();
  });

  var refreshCredit = function () {};
  var refreshSearch = function () {};
  var FRAME = "pw-frame";

  function readFrame(area, count) {
    try {
      var storage = window[area];
      var n = parseInt(storage.getItem(FRAME), 10);
      if (n >= 0 && n < count) return n;
    } catch (error) {
      /* Storage can be blocked. */
    }
    return null;
  }

  function rememberFrame(area, n) {
    try {
      var storage = window[area];
      storage.setItem(FRAME, String(n));
    } catch (error) {
      /* Ignore private-mode storage failures. */
    }
  }

  function initGround() {
    var ground = document.querySelector(".ground");
    if (!ground) return;
    var nodes = ground.querySelectorAll(".ground-photo");
    if (!nodes.length) return;
    var still = ground.classList.contains("is-still");

    var photos = [
      {
        file: "/images/orca-pittman-jumping.jpg",
        credit: "Robert Pittman / NOAA",
        commons: "https://commons.wikimedia.org/wiki/File:Killerwhales_jumping.jpg"
      },
      {
        file: "/images/orca-noaa-pair.jpg",
        credit: "NOAA Photo Library",
        commons: "https://commons.wikimedia.org/wiki/File:Anim1102_-_Flickr_-_NOAA_Photo_Library.jpg"
      },
      {
        file: "/images/orca-dorsal.jpg",
        credit: "Shannon Rankin / NOAA",
        commons: "https://commons.wikimedia.org/wiki/File:Orcinus_orca_NOAA_Photo_Library.jpg"
      },
      {
        file: "/images/orca-shimada-surface.jpg",
        credit: "Allen Shimada / NOAA",
        commons: "https://commons.wikimedia.org/wiki/File:Anim1133_-_Flickr_-_NOAA_Photo_Library.jpg"
      },
      {
        file: "/images/orca-shimada-birds.jpg",
        credit: "Allen Shimada / NOAA",
        commons: "https://commons.wikimedia.org/wiki/File:Anim1125_-_Flickr_-_NOAA_Photo_Library.jpg"
      },
      {
        file: "/images/orca-shimada-wake.jpg",
        credit: "Allen Shimada / NOAA",
        commons: "https://commons.wikimedia.org/wiki/File:Anim1130_-_Flickr_-_NOAA_Photo_Library.jpg"
      }
    ];
    var credit = document.querySelector(".credit");
    var index;
    if (still) {
      var sessionFrame = readFrame("sessionStorage", photos.length);
      var localFrame = readFrame("localStorage", photos.length);
      index = sessionFrame !== null ? sessionFrame : localFrame;
      if (index === null) index = Math.floor(Math.random() * photos.length);
      rememberFrame("sessionStorage", index);
      if (sessionFrame === null && localFrame === null) {
        rememberFrame("localStorage", index);
      }
    } else {
      var previous = readFrame("localStorage", photos.length);
      if (previous === null) previous = readFrame("sessionStorage", photos.length);
      index = previous === null ? Math.floor(Math.random() * photos.length) : (previous + 1) % photos.length;
      rememberFrame("sessionStorage", index);
      rememberFrame("localStorage", index);
    }
    var shown = 0;
    var motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    var timer = 0;
    var hold = 18000;

    function paint(node, photo) {
      node.style.backgroundImage = 'url("' + photo.file + '")';
    }

    function preload(file) {
      var img = new Image();
      img.decoding = "async";
      img.src = file;
    }

    refreshCredit = function () {
      if (!credit) return;
      var photo = photos[index];
      var text = copy[document.documentElement.lang] || copy["zh-CN"];
      credit.textContent = text.creditPrefix + photo.credit;
      credit.setAttribute("href", photo.commons);
    };

    paint(nodes[0], photos[index]);
    nodes[0].classList.add("is-on");
    refreshCredit();
    preload(photos[index].file);
    if (still) return;

    var queue = [];
    var cursor = 0;
    for (var i = 1; i < photos.length; i += 1) queue.push(photos[(index + i) % photos.length].file);
    function preloadNext() {
      if (cursor >= queue.length) return;
      preload(queue[cursor]);
      cursor += 1;
      if (cursor < queue.length) window.setTimeout(preloadNext, 240);
    }
    window.setTimeout(preloadNext, 160);

    function advance() {
      var next = (index + 1) % photos.length;
      rememberFrame("sessionStorage", next);
      rememberFrame("localStorage", next);
      var incoming = shown === 0 ? 1 : 0;
      var outgoing = shown;
      paint(nodes[incoming], photos[next]);
      nodes[incoming].style.zIndex = "2";
      nodes[outgoing].style.zIndex = "1";
      nodes[incoming].classList.add("is-on");
      window.setTimeout(function () {
        nodes[outgoing].classList.remove("is-on");
        index = next;
        shown = incoming;
        refreshCredit();
      }, 3400);
    }

    function arm() {
      if (timer || motion.matches) return;
      timer = window.setInterval(advance, hold);
    }

    function disarm() {
      if (!timer) return;
      window.clearInterval(timer);
      timer = 0;
    }

    if (!motion.matches) arm();
    if (motion.addEventListener) {
      motion.addEventListener("change", function () {
        if (motion.matches) disarm();
        else arm();
      });
    }
  }

  /* Section-aware full-site search. Locked documents only expose their title and summary. */
  var searchForm = document.getElementById("search-form");
  var searchInput = document.getElementById("search-query");
  var searchScopeSelect = document.getElementById("search-scope");
  var searchStatus = document.getElementById("search-status");
  var searchResults = document.getElementById("search-results");
  var searchToggle = document.getElementById("search-toggle");
  var searchPanel = document.getElementById("search-panel");
  var searchDefaultScope = searchForm ? searchForm.getAttribute("data-search-section") || "all" : "all";
  var searchScope = searchDefaultScope;
  var searchIndex = null;
  var searchRequest = null;
  var searchQuery = "";
  var searchMatches = [];
  var searchRun = 0;
  var searchFailed = false;

  function searchCopy() {
    return copy[document.documentElement.lang] || copy.en;
  }

  function normalizeSearch(value) {
    return String(value || "").replace(/\s+/g, " ").trim().toLocaleLowerCase();
  }

  function searchTokens() {
    var normalized = normalizeSearch(searchQuery);
    return normalized ? normalized.split(" ") : [];
  }

  function isSearchScope(value) {
    return value === "all" || value === "briefings" || value === "writings";
  }

  function searchScopeFromUrl() {
    var value = new URLSearchParams(window.location.search).get("scope");
    return isSearchScope(value) ? value : searchDefaultScope;
  }

  function searchUrl(scope) {
    var url = new URL(window.location.href);
    if (searchQuery) url.searchParams.set("q", searchQuery);
    else url.searchParams.delete("q");
    if (scope === searchDefaultScope) url.searchParams.delete("scope");
    else url.searchParams.set("scope", scope);
    return url.pathname + url.search;
  }

  function setCollectionVisible(visible) {
    if (pagedList) pagedList.hidden = !visible;
    if (listPager) listPager.hidden = !visible;
  }

  function setSearchOpen(open) {
    if (!searchPanel) return;
    searchPanel.hidden = !open;
    if (searchToggle) searchToggle.setAttribute("aria-expanded", open ? "true" : "false");
  }

  function clearSearchUrl(mode) {
    var url = new URL(window.location.href);
    url.searchParams.delete("q");
    url.searchParams.delete("scope");
    var next = url.pathname + url.search;
    if (next !== window.location.pathname + window.location.search) {
      window.history[mode === "push" ? "pushState" : "replaceState"](null, "", next);
    }
  }

  function resetSearchState() {
    searchRun += 1;
    searchQuery = "";
    searchMatches = [];
    searchFailed = false;
    if (searchInput) searchInput.value = "";
    if (searchResults) searchResults.textContent = "";
    if (searchStatus) searchStatus.textContent = "";
    if (searchScopeSelect) {
      searchScope = searchDefaultScope;
      searchScopeSelect.value = searchScope;
    }
    setCollectionVisible(true);
    setSearchOpen(false);
  }

  function loadSearchIndex() {
    if (!searchRequest) {
      searchRequest = window.fetch("/search.json", { credentials: "same-origin" })
        .then(function (response) {
          if (!response.ok) throw new Error("Search index request failed");
          return response.json();
        })
        .then(function (index) {
          searchIndex = index;
          return index;
        })
        .catch(function (error) {
          searchRequest = null;
          throw error;
        });
    }
    return searchRequest;
  }

  function scoreSearchItem(item, tokens, query) {
    var title = normalizeSearch(item.title);
    var description = normalizeSearch(item.description);
    var content = normalizeSearch(item.content);
    var date = normalizeSearch(item.date);
    var haystack = title + "\n" + description + "\n" + content + "\n" + date;
    var score = title.indexOf(query) >= 0 ? 40 : 0;

    for (var i = 0; i < tokens.length; i += 1) {
      var token = tokens[i];
      if (haystack.indexOf(token) < 0) return 0;
      if (title.indexOf(token) >= 0) score += 12;
      if (description.indexOf(token) >= 0) score += 5;
      if (content.indexOf(token) >= 0) score += 2;
      if (date.indexOf(token) >= 0) score += 3;
    }
    return score;
  }

  function searchSnippet(item, tokens) {
    if (item.description) return item.description;
    var content = String(item.content || "").replace(/\s+/g, " ").trim();
    if (!content) return "";
    var normalized = content.toLocaleLowerCase();
    var position = -1;
    for (var i = 0; i < tokens.length; i += 1) {
      position = normalized.indexOf(tokens[i]);
      if (position >= 0) break;
    }
    if (position < 0) position = 0;
    var start = Math.max(0, position - 60);
    var end = Math.min(content.length, position + 150);
    return (start > 0 ? "…" : "") + content.slice(start, end) + (end < content.length ? "…" : "");
  }

  function renderSearchResults() {
    if (!searchResults || !searchStatus) return;
    var text = searchCopy();
    var tokens = searchTokens();
    searchResults.textContent = "";

    if (!searchMatches.length) {
      searchStatus.textContent = text.searchNoResults;
      return;
    }

    searchStatus.textContent = text.searchResults.replace("{count}", String(searchMatches.length));
    if (document.documentElement.lang === "en" && searchMatches.length === 1) {
      searchStatus.textContent = "1 result";
    }

    searchMatches.forEach(function (match) {
      var item = match.item;
      var row = document.createElement("li");
      var link = document.createElement("a");
      var title = document.createElement("span");
      var section = document.createElement("span");
      link.href = item.url;
      title.className = "index-title";
      title.textContent = item.title;
      section.className = "pin-mark";
      section.textContent = text[item.section] || item.section;
      title.appendChild(section);
      link.appendChild(title);

      if (item.date) {
        var time = document.createElement("time");
        time.dateTime = item.date;
        time.textContent = item.date;
        link.appendChild(time);
      }
      row.appendChild(link);

      var snippet = searchSnippet(item, tokens);
      if (snippet) {
        var summary = document.createElement("p");
        summary.className = "dek";
        summary.textContent = snippet;
        row.appendChild(summary);
      }
      searchResults.appendChild(row);
    });
  }

  function runSearch() {
    searchQuery = searchQuery.trim();
    if (searchScopeSelect) searchScope = searchScopeSelect.value;
    if (!isSearchScope(searchScope)) searchScope = searchDefaultScope;
    searchRun += 1;
    var run = searchRun;
    searchMatches = [];
    searchFailed = false;
    if (searchResults) searchResults.textContent = "";
    if (!searchQuery) {
      if (searchStatus) searchStatus.textContent = "";
      setCollectionVisible(true);
      return;
    }

    setSearchOpen(true);
    setCollectionVisible(false);
    if (searchStatus) searchStatus.textContent = searchCopy().searchLoading;
    loadSearchIndex()
      .then(function (index) {
        if (run !== searchRun) return;
        var normalized = normalizeSearch(searchQuery);
        var tokens = normalized.split(" ");
        searchMatches = index.map(function (item) {
          if (searchScope !== "all" && item.section !== searchScope) return null;
          return { item: item, score: scoreSearchItem(item, tokens, normalized) };
        }).filter(function (match) {
          return match && match.score > 0;
        }).sort(function (a, b) {
          if (a.score !== b.score) return b.score - a.score;
          if (a.item.date !== b.item.date) return b.item.date.localeCompare(a.item.date);
          return a.item.title.localeCompare(b.item.title);
        });
        renderSearchResults();
      })
      .catch(function () {
        if (run !== searchRun) return;
        searchFailed = true;
        if (searchStatus) searchStatus.textContent = searchCopy().searchError;
      });
  }

  function initSearch() {
    if (!searchForm || !searchInput) return;

    refreshSearch = function () {
      if (searchFailed) {
        if (searchStatus) searchStatus.textContent = searchCopy().searchError;
      } else if (searchQuery && searchIndex) {
        renderSearchResults();
      } else if (searchQuery) {
        if (searchStatus) searchStatus.textContent = searchCopy().searchLoading;
      }
    };

    if (searchToggle) {
      searchToggle.addEventListener("click", function () {
        if (searchPanel && searchPanel.hidden) {
          setSearchOpen(true);
          searchInput.focus();
        } else {
          resetSearchState();
          clearSearchUrl("push");
        }
      });
    }

    searchForm.addEventListener("submit", function (event) {
      event.preventDefault();
      searchQuery = searchInput.value.trim();
      if (!searchQuery) {
        resetSearchState();
        clearSearchUrl("push");
        return;
      }
      if (searchScopeSelect) searchScope = searchScopeSelect.value;
      setSearchOpen(true);
      window.history.pushState(null, "", searchUrl(searchScope));
      runSearch();
    });

    if (searchScopeSelect) {
      searchScopeSelect.addEventListener("change", function () {
        searchScope = searchScopeSelect.value;
        if (!searchQuery) return;
        window.history.pushState(null, "", searchUrl(searchScope));
        runSearch();
      });
    }

    window.addEventListener("popstate", function () {
      var params = new URLSearchParams(window.location.search);
      searchQuery = params.get("q") || "";
      searchScope = searchScopeFromUrl();
      if (searchScopeSelect) searchScopeSelect.value = searchScope;
      searchInput.value = searchQuery;
      if (!searchQuery) {
        resetSearchState();
        return;
      }
      setSearchOpen(true);
      runSearch();
    });

    searchQuery = new URLSearchParams(window.location.search).get("q") || "";
    searchScope = searchScopeFromUrl();
    if (searchScopeSelect) searchScopeSelect.value = searchScope;
    searchInput.value = searchQuery;
    if (searchQuery) {
      setSearchOpen(true);
      runSearch();
    }
  }

  /* Collection pagination with adjustable page size and direct page jump. */
  var listPager = document.getElementById("list-pager");
  var pagedList = document.querySelector(".index[data-paged]");
  var listPageInput = document.getElementById("list-page");
  var listSizeInput = document.getElementById("list-size");
  var listTotal = document.getElementById("list-total");
  var listPrevious = document.getElementById("list-prev");
  var listNext = document.getElementById("list-next");

  function initListPager() {
    if (!listPager || !pagedList || !listPageInput || !listSizeInput || !listTotal) return;
    var items = Array.prototype.slice.call(pagedList.querySelectorAll(".index-item"));
    if (!items.length) return;

    var defaultPerPage = Math.max(1, Math.min(10, items.length));
    var perPage = defaultPerPage;
    var currentPage = 1;
    var totalPages = 1;

    function clamp(value, minimum, maximum) {
      return Math.min(Math.max(value, minimum), maximum);
    }

    function integer(value, fallback) {
      var parsed = parseInt(value, 10);
      return isNaN(parsed) ? fallback : parsed;
    }

    function readState() {
      var params = new URLSearchParams(window.location.search);
      perPage = clamp(integer(params.get("per"), defaultPerPage), 1, items.length);
      currentPage = Math.max(1, integer(params.get("page"), 1));
    }

    function writeUrl(mode) {
      var url = new URL(window.location.href);
      if (perPage === defaultPerPage) url.searchParams.delete("per");
      else url.searchParams.set("per", String(perPage));
      if (currentPage === 1) url.searchParams.delete("page");
      else url.searchParams.set("page", String(currentPage));
      var next = url.pathname + url.search;
      var current = window.location.pathname + window.location.search;
      if (next !== current) {
        window.history[mode === "push" ? "pushState" : "replaceState"](null, "", next);
      }
    }

    function render(mode) {
      totalPages = Math.max(1, Math.ceil(items.length / perPage));
      currentPage = clamp(currentPage, 1, totalPages);
      var start = (currentPage - 1) * perPage;
      var end = start + perPage;

      items.forEach(function (item, index) {
        item.hidden = index < start || index >= end;
      });

      listPageInput.max = String(totalPages);
      listPageInput.value = String(currentPage);
      listSizeInput.max = String(items.length);
      listSizeInput.value = String(perPage);
      listTotal.textContent = String(totalPages);
      if (listPrevious) listPrevious.disabled = currentPage <= 1;
      if (listNext) listNext.disabled = currentPage >= totalPages;
      listPager.hidden = false;

      if (mode) {
        writeUrl(mode);
        if (mode === "push") pagedList.scrollIntoView({ block: "start" });
      }
    }

    function applyPage(mode) {
      perPage = clamp(integer(listSizeInput.value, defaultPerPage), 1, items.length);
      currentPage = Math.max(1, integer(listPageInput.value, 1));
      render(mode);
    }

    function applySize() {
      perPage = clamp(integer(listSizeInput.value, defaultPerPage), 1, items.length);
      currentPage = 1;
      render("push");
    }

    if (listPrevious) {
      listPrevious.addEventListener("click", function () {
        currentPage -= 1;
        render("push");
      });
    }
    if (listNext) {
      listNext.addEventListener("click", function () {
        currentPage += 1;
        render("push");
      });
    }

    listPageInput.addEventListener("change", function () { applyPage("push"); });
    listSizeInput.addEventListener("change", applySize);

    listPageInput.addEventListener("keydown", function (event) {
      if (event.key !== "Enter") return;
      event.preventDefault();
      applyPage("push");
    });
    listSizeInput.addEventListener("keydown", function (event) {
      if (event.key !== "Enter") return;
      event.preventDefault();
      applySize();
    });

    window.addEventListener("popstate", function () {
      readState();
      render(null);
    });

    readState();
    render("replace");
  }

  /* Article lock (soft gate for casual readers) */
  var lockArticle = document.querySelector("article[data-locked]");
  var unlockedState = !lockArticle;

  var pickedLockQuestion = null;
  var LOCK_BANK = [
    {
      id: "roman-poet",
      answer: "Catullus",
      prompts: {
        en: "Who is the site owner's favorite ancient Roman poet?",
        "zh-CN": "网站主人最爱的古罗马诗人是谁？",
        "zh-HK": "網站主人最愛的古羅馬詩人是誰？"
      }
    },
    {
      id: "italian-poet",
      answer: "Giacomo Leopardi",
      prompts: {
        en: "Who is the site owner's favorite Italian-language poet?",
        "zh-CN": "网站主人最爱的意大利语诗人是谁？",
        "zh-HK": "網站主人最愛的意大利語詩人是誰？"
      }
    }
  ];

  function decodeLock(value) {
    return decodeURIComponent(String(value || "").replace(/\+/g, "%20"));
  }

  function currentLang() {
    return document.documentElement.lang || "en";
  }

  function lockQuestionKey() {
    return "pw-lock-question:" + location.pathname;
  }

  function findLockQuestion(id) {
    for (var i = 0; i < LOCK_BANK.length; i += 1) {
      if (LOCK_BANK[i].id === id) return LOCK_BANK[i];
    }
    return null;
  }

  function chosenLockQuestion() {
    if (!lockArticle) return null;
    if (pickedLockQuestion) return pickedLockQuestion;
    var key = lockQuestionKey();
    var stored = null;
    try {
      stored = sessionStorage.getItem(key);
    } catch (error) {
      /* Storage can be blocked. */
    }
    var question = findLockQuestion(stored);
    if (!question) {
      question = LOCK_BANK[Math.floor(Math.random() * LOCK_BANK.length)];
    }
    pickedLockQuestion = question;
    try {
      sessionStorage.setItem(key, question.id);
    } catch (error) {
      /* Ignore private-mode storage failures. */
    }
    return question;
  }

  function refreshLockPrompt() {
    if (!lockArticle) return;
    var prompt = document.getElementById("lock-prompt");
    if (!prompt) return;
    var question = chosenLockQuestion();
    if (!question) return;
    var lang = currentLang();
    prompt.textContent = question.prompts[lang] || question.prompts.en || "";
  }

  function isUnlocked() {
    return unlockedState;
  }

  function revealLockedArticle() {
    if (!lockArticle || unlockedState) return;
    unlockedState = true;
    var body = document.getElementById("article-body");
    var payload = document.getElementById("locked-body");
    if (body && payload) {
      body.innerHTML = decodeLock(payload.textContent);
      body.hidden = false;
    }
    var lock = document.getElementById("lock");
    if (lock) lock.hidden = true;
    try {
      sessionStorage.setItem("pw-unlocked:" + location.pathname, "1");
    } catch (error) {
      /* Ignore private-mode storage failures. */
    }
    loadGiscus();
  }

  function initLock() {
    if (!lockArticle) return;
    var form = document.getElementById("lock-form");
    var input = document.getElementById("lock-answer");
    var error = document.getElementById("lock-error");
    if (!form || !input) return;

    var question = chosenLockQuestion();
    var expected = question ? decodeLock(question.answer) : "";

    var saved = false;
    try {
      saved = sessionStorage.getItem("pw-unlocked:" + location.pathname) === "1";
    } catch (error) {
      /* Storage can be blocked. */
    }
    if (saved) {
      revealLockedArticle();
      return;
    }

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      var given = (input.value || "").replace(/^\s+|\s+$/g, "").toLowerCase();
      var want = expected.replace(/^\s+|\s+$/g, "").toLowerCase();
      if (given === want) {
        revealLockedArticle();
      } else if (error) {
        error.hidden = false;
        input.select();
      }
    });

    refreshLockPrompt();
  }

  /* giscus comments */
  var commentsSection = document.getElementById("comments");
  var giscusLoaded = false;

  function giscusLang(lang) {
    if (lang === "zh-CN") return "zh-CN";
    if (lang === "zh-HK") return "zh-TW";
    return "en";
  }

  function giscusConfigured() {
    if (!commentsSection) return false;
    return (
      (commentsSection.getAttribute("data-giscus-repo-id") || "") !== "" &&
      (commentsSection.getAttribute("data-giscus-category-id") || "") !== ""
    );
  }

  function loadGiscus(force) {
    if (!commentsSection) return;
    if (!giscusConfigured() || !isUnlocked()) {
      commentsSection.hidden = true;
      return;
    }
    if (giscusLoaded && !force) return;
    commentsSection.hidden = false;
    commentsSection.innerHTML = "";
    var script = document.createElement("script");
    script.src = "https://giscus.app/client.js";
    script.async = true;
    script.crossOrigin = "anonymous";
    script.setAttribute("data-repo", commentsSection.getAttribute("data-giscus-repo"));
    script.setAttribute("data-repo-id", commentsSection.getAttribute("data-giscus-repo-id"));
    script.setAttribute("data-category", commentsSection.getAttribute("data-giscus-category"));
    script.setAttribute("data-category-id", commentsSection.getAttribute("data-giscus-category-id"));
    script.setAttribute("data-mapping", commentsSection.getAttribute("data-giscus-mapping"));
    script.setAttribute("data-strict", commentsSection.getAttribute("data-giscus-strict"));
    script.setAttribute("data-reactions-enabled", commentsSection.getAttribute("data-giscus-reactions-enabled"));
    script.setAttribute("data-emit-metadata", commentsSection.getAttribute("data-giscus-emit-metadata"));
    script.setAttribute("data-input-position", commentsSection.getAttribute("data-giscus-input-position"));
    script.setAttribute("data-theme", resolvedTheme());
    script.setAttribute("data-lang", giscusLang(currentLang()));
    commentsSection.appendChild(script);
    giscusLoaded = true;
  }

  function refreshGiscus() {
    loadGiscus(true);
  }

  /* Day and night switch */
  var themeToggle = document.querySelector(".theme-toggle");

  function resolvedTheme() {
    return document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
  }

  function restyleGiscus() {
    var frame = document.querySelector("iframe.giscus-frame");
    if (!frame || !frame.contentWindow) return;
    frame.contentWindow.postMessage(
      { giscus: { setConfig: { theme: resolvedTheme() } } },
      "https://giscus.app"
    );
  }

  function refreshThemeToggle() {
    if (!themeToggle) return;
    var text = copy[document.documentElement.lang] || copy.en;
    var dark = resolvedTheme() === "dark";
    themeToggle.setAttribute("aria-label", dark ? text.themeToDay : text.themeToNight);
  }

  function initThemeToggle() {
    if (!themeToggle || !window.__pwTheme) return;
    themeToggle.addEventListener("click", function () {
      window.__pwTheme.set(resolvedTheme() === "dark" ? "light" : "dark");
      refreshThemeToggle();
      restyleGiscus();
    });

    var media = window.matchMedia("(prefers-color-scheme: dark)");
    function follow() {
      if (window.__pwTheme.get()) return;
      refreshThemeToggle();
      restyleGiscus();
    }
    if (media.addEventListener) media.addEventListener("change", follow);
    else if (media.addListener) media.addListener(follow);
  }

  apply(preferredLanguage());
  initGround();
  initListPager();
  initSearch();
  initLock();
  initThemeToggle();
})();
