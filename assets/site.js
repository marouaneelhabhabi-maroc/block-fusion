// Language switch (English, French, Arabic). No cookies, no storage, no tracking: the choice lives in the URL (?lang=fr).
(function () {
  var LANGS = ["en", "fr", "ar"];
  var root = document.documentElement;
  var params = new URLSearchParams(location.search);
  var lang = params.get("lang");
  if (LANGS.indexOf(lang) < 0) {
    var pref = (navigator.languages || [navigator.language || "en"]).map(function (l) { return String(l).slice(0, 2).toLowerCase(); });
    lang = "en";
    for (var i = 0; i < pref.length; i++) { if (LANGS.indexOf(pref[i]) >= 0) { lang = pref[i]; break; } }
  }

  function apply(l) {
    root.lang = l;
    root.dir = l === "ar" ? "rtl" : "ltr";
    var t = root.getAttribute("data-title-" + l);
    if (t) document.title = t;
    document.querySelectorAll(".lang button").forEach(function (b) { b.setAttribute("aria-pressed", String(b.lang === l)); });
    // Text pieces shared by all languages (header, footer).
    document.querySelectorAll("[data-t-" + l + "]").forEach(function (el) { el.textContent = el.getAttribute("data-t-" + l); });
    // Internal links keep the chosen language.
    document.querySelectorAll("a[data-keep]").forEach(function (a) {
      var u = new URL(a.getAttribute("href"), location.href);
      if (l === "en") u.searchParams.delete("lang"); else u.searchParams.set("lang", l);
      a.setAttribute("href", u.pathname.split("/").pop() + u.search + u.hash);
    });
  }

  document.querySelectorAll(".lang").forEach(function (box) { box.classList.add("ready"); });
  document.querySelectorAll(".lang button").forEach(function (b) {
    b.addEventListener("click", function () {
      apply(b.lang);
      var u = new URL(location.href);
      if (b.lang === "en") u.searchParams.delete("lang"); else u.searchParams.set("lang", b.lang);
      history.replaceState(null, "", u);
    });
  });
  // Shared texts start in English: remember them so switching back works.
  document.querySelectorAll("[data-t-fr],[data-t-ar]").forEach(function (el) { if (!el.hasAttribute("data-t-en")) el.setAttribute("data-t-en", el.textContent); });
  apply(lang);
})();
