/*
 * main.js — page behaviour that is not translation:
 * "last updated" date, contact links and the contact form (validation + mailto).
 * Re-runs on every "langchange" event fired by i18n.js.
 */
(function () {
  "use strict";

  var profile = window.SITE_PROFILE || { links: [] };
  var EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  function renderUpdated(dict) {
    var el = document.getElementById("updated-date");
    if (!el || !profile.updated) return;
    // Formatted by hand: some browsers have no Kazakh locale data for toLocaleDateString.
    var parts = profile.updated.split("-").map(Number);
    el.setAttribute("datetime", profile.updated);
    el.textContent = dict.ui.dateFormat
      .replace("{y}", parts[0])
      .replace("{m}", dict.ui.months[parts[1] - 1])
      .replace("{d}", parts[2]);
  }

  function renderContactLinks(dict) {
    var list = document.getElementById("contact-links");
    if (!list) return;
    list.textContent = "";
    profile.links.forEach(function (link) {
      var li = document.createElement("li");
      li.className = "contact-link contact-" + link.id;
      if (link.url) {
        var a = document.createElement("a");
        a.href = link.url;
        if (/^https?:/.test(link.url)) {
          a.rel = "noopener noreferrer me";
          a.target = "_blank";
        }
        a.textContent = link.label;
        li.appendChild(a);
      } else {
        var name = document.createElement("strong");
        name.textContent = link.label + ": ";
        var todo = document.createElement("span");
        todo.className = "todo";
        todo.textContent = dict.pages.contact.linkMissing;
        li.appendChild(name);
        li.appendChild(todo);
      }
      list.appendChild(li);
    });
  }

  function renderSideLinks() {
    var list = document.getElementById("side-links");
    if (!list || list.children.length) return;
    var labels = { github: "GitHub", telegram: "Telegram", email: "E-mail" };
    var icons = { github: "</>", telegram: "✈", email: "✉" };
    profile.links.forEach(function (link) {
      if (!link.url) return;
      var li = document.createElement("li");
      var a = document.createElement("a");
      a.className = "link-badge link-" + link.id;
      a.href = link.url;
      if (/^https?:/.test(link.url)) { a.target = "_blank"; a.rel = "noopener noreferrer me"; }
      var icon = document.createElement("b");
      icon.setAttribute("aria-hidden", "true");
      icon.textContent = icons[link.id] || "★";
      var text = document.createElement("span");
      text.textContent = labels[link.id] || link.label;
      a.appendChild(icon);
      a.appendChild(text);
      li.appendChild(a);
      list.appendChild(li);
    });
  }

  function renderKanji(dict) {
    var box = document.getElementById("kanji-of-day");
    if (!box || !dict.ui.kanji || !dict.ui.kanji.length) return;
    // Same kanji for everyone on a given day; changes daily.
    var day = Math.floor(Date.now() / 86400000);
    var item = dict.ui.kanji[day % dict.ui.kanji.length];
    box.querySelector(".kanji-big").textContent = item.k;
    box.querySelector(".kanji-reading").textContent = item.reading;
    box.querySelector(".kanji-meaning").textContent = item.meaning;
  }

  function renderGithubFooter() {
    var a = document.getElementById("footer-github");
    if (!a) return;
    var gh = profile.links.filter(function (l) { return l.id === "github" && l.url; })[0];
    if (gh) a.href = gh.url; else a.parentNode.removeChild(a);
  }

  /* Decorative banner animation: twinkling stars + falling sakura petals. */
  function initBannerFx() {
    var fx = document.querySelector(".banner-fx");
    if (!fx) return;
    var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var i, el;
    for (i = 0; i < 14; i++) {
      el = document.createElement("span");
      el.className = "banner-star";
      el.style.left = (Math.random() * 100).toFixed(1) + "%";
      el.style.top = (Math.random() * 30).toFixed(1) + "%";
      el.style.animationDelay = (Math.random() * 3).toFixed(2) + "s";
      fx.appendChild(el);
    }
    if (reduce) return;
    for (i = 0; i < 16; i++) {
      el = document.createElement("span");
      el.className = "petal";
      el.style.left = (5 + Math.random() * 95).toFixed(1) + "%";
      el.style.animationDuration = (7 + Math.random() * 7).toFixed(1) + "s";
      el.style.animationDelay = (-Math.random() * 14).toFixed(1) + "s";
      fx.appendChild(el);
    }
  }
  initBannerFx();

  /* Pause/play button for the banner animation, remembered between pages. */
  (function () {
    var banner = document.querySelector(".banner");
    var btn = document.querySelector(".banner-pause");
    if (!banner || !btn) return;
    var KEY = "arman-zone-paused";
    function set(paused) {
      banner.classList.toggle("is-paused", paused);
      btn.setAttribute("aria-pressed", String(paused));
      btn.textContent = paused ? "▶" : "❚❚";
      try { localStorage.setItem(KEY, paused ? "1" : "0"); } catch (e) { /* ignore */ }
    }
    var saved = null;
    try { saved = localStorage.getItem(KEY); } catch (e) { /* ignore */ }
    set(saved === "1");
    btn.addEventListener("click", function () { set(!banner.classList.contains("is-paused")); });
  })();

  /* ---------- contact form ---------- */

  var form = document.getElementById("contact-form");
  var dictRef = null;

  function setError(input, message) {
    var errorEl = document.getElementById(input.id + "-error");
    input.setAttribute("aria-invalid", message ? "true" : "false");
    if (errorEl) errorEl.textContent = message || "";
  }

  function validate() {
    var c = dictRef.pages.contact;
    var name = form.elements.name;
    var email = form.elements.email;
    var message = form.elements.message;
    var nameVal = name.value.trim();
    var emailVal = email.value.trim();
    var msgVal = message.value.trim();
    var firstInvalid = null;

    var nameOk = nameVal.length >= 2 && nameVal.length <= 80;
    setError(name, nameOk ? "" : c.errorName);
    if (!nameOk) firstInvalid = firstInvalid || name;

    var emailOk = EMAIL_RE.test(emailVal) && emailVal.length <= 120;
    setError(email, emailOk ? "" : c.errorEmail);
    if (!emailOk) firstInvalid = firstInvalid || email;

    var msgOk = msgVal.length >= 10 && msgVal.length <= 1000;
    setError(message, msgOk ? "" : c.errorMessage);
    if (!msgOk) firstInvalid = firstInvalid || message;

    return { ok: !firstInvalid, first: firstInvalid, name: nameVal, email: emailVal, message: msgVal };
  }

  function setStatus(text, kind) {
    var status = document.getElementById("form-status");
    status.textContent = text;
    status.className = "form-status" + (kind ? " is-" + kind : "");
  }

  if (form) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      var c = dictRef.pages.contact;
      var result = validate();
      if (!result.ok) {
        setStatus(c.errorSummary, "error");
        result.first.focus();
        return;
      }
      if (!profile.email) {
        setStatus(c.noEmail, "error");
        return;
      }
      var body = result.message + "\n\n— " + result.name + " <" + result.email + ">";
      var href = "mailto:" + encodeURIComponent(profile.email) +
        "?subject=" + encodeURIComponent(c.mailSubject) +
        "&body=" + encodeURIComponent(body);
      setStatus(c.success, "ok");
      window.location.href = href;
    });
  }

  document.addEventListener("langchange", function (event) {
    dictRef = event.detail.dict;
    renderUpdated(event.detail.dict);
    renderContactLinks(dictRef);
    renderKanji(dictRef);
    renderSideLinks();
    renderGithubFooter();
    if (form) {
      // Re-translate any visible errors after a language switch.
      var hasErrors = form.querySelector('[aria-invalid="true"]');
      if (hasErrors) { validate(); setStatus(dictRef.pages.contact.errorSummary, "error"); }
      else setStatus("", "");
    }
  });

  // i18n.js runs before this file and has already fired the first langchange,
  // so render once with the current language.
  if (window.I18N && window.I18N.current()) {
    document.dispatchEvent(new CustomEvent("langchange", {
      detail: { lang: window.I18N.current(), dict: window.SITE_CONTENT[window.I18N.current()] }
    }));
  }
})();
