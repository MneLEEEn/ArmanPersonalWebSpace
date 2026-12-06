/*
 * i18n.js — language switching for azamat.zone.
 * Reads text from window.SITE_CONTENT[lang] (content/*.js) and fills elements marked with:
 *   data-i18n="path.to.key"            -> textContent
 *   data-i18n-attr="alt:ui.avatarAlt"  -> attributes (";"-separated list)
 *   data-i18n-list="path.to.array"     -> repeats the child <template> for every item;
 *                                         inside it data-field="key" (or ".") and data-field-href="key"
 * Text is always set with textContent (never innerHTML), so content can't inject markup.
 */
(function () {
  "use strict";

  var SUPPORTED = ["kk", "ru", "en"];
  var DEFAULT_LANG = "ru";
  var STORAGE_KEY = "azamat-zone-lang";
  var current = null;

  function get(obj, path) {
    return path.split(".").reduce(function (o, k) {
      return o == null ? undefined : o[k];
    }, obj);
  }

  function isTodo(value) {
    return typeof value === "string" && value.indexOf("TODO:") === 0;
  }

  function setText(el, value) {
    el.textContent = value;
    el.classList.toggle("todo", isTodo(value));
  }

  function readStored() {
    try { return localStorage.getItem(STORAGE_KEY); } catch (e) { return null; }
  }

  function store(lang) {
    try { localStorage.setItem(STORAGE_KEY, lang); } catch (e) { /* private mode: ignore */ }
  }

  function pickInitial() {
    var fromUrl = new URLSearchParams(window.location.search).get("lang");
    if (SUPPORTED.indexOf(fromUrl) !== -1) return fromUrl;
    var saved = readStored();
    if (SUPPORTED.indexOf(saved) !== -1) return saved;
    var prefs = navigator.languages || [navigator.language || ""];
    for (var i = 0; i < prefs.length; i++) {
      var code = String(prefs[i]).slice(0, 2).toLowerCase();
      if (SUPPORTED.indexOf(code) !== -1) return code;
    }
    return DEFAULT_LANG;
  }

  function renderLists(root, dict) {
    root.querySelectorAll("[data-i18n-list]").forEach(function (container) {
      var tpl = container.querySelector(":scope > template");
      var items = get(dict, container.getAttribute("data-i18n-list"));
      if (!tpl || !Array.isArray(items)) {
        console.warn("[i18n] bad list:", container.getAttribute("data-i18n-list"));
        return;
      }
      Array.prototype.slice.call(container.children).forEach(function (child) {
        if (child !== tpl) container.removeChild(child);
      });
      items.forEach(function (item) {
        var frag = tpl.content.cloneNode(true);
        frag.querySelectorAll("[data-field-href]").forEach(function (a) {
          var href = item[a.getAttribute("data-field-href")];
          if (!href) { a.parentNode.removeChild(a); return; }
          a.setAttribute("href", href);
        });
        frag.querySelectorAll("[data-field]").forEach(function (el) {
          var key = el.getAttribute("data-field");
          var value = key === "." ? item : item[key];
          if (value == null || value === "") { el.parentNode.removeChild(el); return; }
          setText(el, String(value));
        });
        container.appendChild(frag);
      });
    });
  }

  function apply(lang) {
    var dict = window.SITE_CONTENT && window.SITE_CONTENT[lang];
    if (!dict) { console.error("[i18n] no content for", lang); return; }
    current = lang;
    document.documentElement.lang = lang;

    renderLists(document, dict);

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var key = el.getAttribute("data-i18n");
      var value = get(dict, key);
      if (typeof value === "string") setText(el, value);
      else console.warn("[i18n] missing key:", key);
    });

    document.querySelectorAll("[data-i18n-attr]").forEach(function (el) {
      el.getAttribute("data-i18n-attr").split(";").forEach(function (pair) {
        var parts = pair.split(":");
        var value = get(dict, (parts[1] || "").trim());
        if (typeof value === "string") el.setAttribute(parts[0].trim(), value);
      });
    });

    var page = document.body.getAttribute("data-page");
    var pageDict = dict.pages[page];
    if (pageDict) {
      document.title = pageDict.title + " · " + dict.site.name;
      var meta = document.querySelector('meta[name="description"]');
      if (meta) meta.setAttribute("content", pageDict.description);
    }

    document.querySelectorAll("[data-lang]").forEach(function (btn) {
      btn.setAttribute("aria-pressed", String(btn.getAttribute("data-lang") === lang));
    });

    document.dispatchEvent(new CustomEvent("langchange", { detail: { lang: lang, dict: dict } }));
  }

  function setLang(lang) {
    if (SUPPORTED.indexOf(lang) === -1) return;
    store(lang);
    var url = new URL(window.location.href);
    if (url.searchParams.has("lang")) {
      url.searchParams.set("lang", lang);
      history.replaceState(null, "", url);
    }
    apply(lang);
  }

  document.querySelectorAll("[data-lang]").forEach(function (btn) {
    btn.addEventListener("click", function () { setLang(btn.getAttribute("data-lang")); });
  });

  window.I18N = {
    supported: SUPPORTED.slice(),
    current: function () { return current; },
    t: function (path) { return get(window.SITE_CONTENT[current], path); },
    setLang: setLang
  };

  document.documentElement.classList.remove("no-js");
  apply(pickInitial());
})();
