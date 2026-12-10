// Google Analytics 4 with Consent Mode v2. Nothing is stored on the
// visitor's device until they press "Accept" in the banner.
(function () {
  var GA_ID = "G-X4GR8470VK";
  var KEY = "ag-consent"; // "granted" or "denied"

  window.dataLayer = window.dataLayer || [];
  function gtag() { dataLayer.push(arguments); }
  window.gtag = gtag;

  var saved = null;
  try { saved = localStorage.getItem(KEY); } catch (e) {}

  gtag("consent", "default", {
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied",
    analytics_storage: saved === "granted" ? "granted" : "denied"
  });
  gtag("js", new Date());
  gtag("config", GA_ID);

  var s = document.createElement("script");
  s.async = true;
  s.src = "https://www.googletagmanager.com/gtag/js?id=" + GA_ID;
  document.head.appendChild(s);

  function choose(value) {
    try { localStorage.setItem(KEY, value); } catch (e) {}
    gtag("consent", "update", { analytics_storage: value });
    var b = document.getElementById("ag-consent");
    if (b) b.remove();
  }

  function showBanner() {
    if (document.getElementById("ag-consent")) return;
    var css = document.createElement("style");
    css.textContent =
      "#ag-consent{position:fixed;left:16px;right:16px;bottom:16px;z-index:50;max-width:560px;margin:0 auto;" +
      "background:#fff;color:#16213a;border:1px solid #e1e7f2;border-radius:18px;padding:16px 18px;" +
      "box-shadow:0 14px 40px rgba(30,60,140,.22);font:15px/1.5 Roboto,system-ui,sans-serif}" +
      "#ag-consent p{margin:0 0 12px}#ag-consent a{color:#2b5fd0}" +
      "#ag-consent .btns{display:flex;gap:10px;justify-content:flex-end}" +
      "#ag-consent button{font:600 15px Roboto,system-ui,sans-serif;border-radius:12px;padding:9px 18px;cursor:pointer;border:1px solid #3a74e6}" +
      "#ag-consent .yes{background:#3a74e6;color:#fff}#ag-consent .no{background:#fff;color:#2b5fd0}";
    document.head.appendChild(css);
    var b = document.createElement("div");
    b.id = "ag-consent";
    b.setAttribute("role", "dialog");
    b.setAttribute("aria-label", "Cookie consent");
    b.innerHTML =
      '<p>This website uses Google Analytics cookies to count visits. ' +
      'Our apps do not track you. <a href="/privacy.html">Website privacy</a></p>' +
      '<div class="btns"><button class="no" type="button">Decline</button>' +
      '<button class="yes" type="button">Accept</button></div>';
    b.querySelector(".yes").onclick = function () { choose("granted"); };
    b.querySelector(".no").onclick = function () { choose("denied"); };
    document.body.appendChild(b);
  }
  window.agConsentSettings = showBanner;

  if (saved !== "granted" && saved !== "denied") {
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", showBanner);
    else showBanner();
  }
})();
