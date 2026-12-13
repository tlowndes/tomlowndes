// Cookie consent, then Google Analytics (GA4) and Microsoft Clarity.
// Neither is requested until the visitor chooses Accept. On later pages they load on the first
// interaction, or 4 seconds after the page has loaded, so they don't slow the first paint.
(function () {
  const GA_ID = "G-XHZP9XQC73";
  const CLARITY_ID = "zrw1rjgvfq";
  const KEY = "analytics-consent";
  let loaded = false;
  let reopened = false;
  let choice = null;
  try { choice = localStorage.getItem(KEY); } catch { /* storage blocked: ask again next visit */ }

  function addScript(src) {
    const script = document.createElement("script");
    script.async = true;
    script.src = src;
    document.head.appendChild(script);
  }

  function load() {
    if (loaded) return;
    loaded = true;

    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag("consent", "default", {
      analytics_storage: "granted",
      ad_storage: "denied",
      ad_user_data: "denied",
      ad_personalization: "denied",
    });
    window.gtag("js", new Date());
    window.gtag("config", GA_ID);
    addScript("https://www.googletagmanager.com/gtag/js?id=" + GA_ID);

    window.clarity = window.clarity || function () { (window.clarity.q = window.clarity.q || []).push(arguments); };
    window.clarity("consentv2", { ad_Storage: "denied", analytics_Storage: "granted" });
    addScript("https://www.clarity.ms/tag/" + CLARITY_ID);
  }

  // For visitors who accepted on an earlier visit
  function loadLater() {
    const events = ["scroll", "pointerdown", "keydown", "touchstart"];
    const options = { capture: true, passive: true };
    function start() {
      events.forEach((name) => window.removeEventListener(name, start, options));
      // They may have declined while waiting
      if (choice === "granted") load();
    }
    events.forEach((name) => window.addEventListener(name, start, options));
    window.addEventListener("load", () => setTimeout(start, 4000));
  }

  function deleteCookies() {
    const parts = location.hostname.split(".");
    const domains = [""].concat(parts.map((_, i) => "; domain=." + parts.slice(i).join(".")));
    document.cookie.split(";").forEach((cookie) => {
      const name = cookie.split("=")[0].trim();
      if (!/^(_ga|_gid|_clck|_clsk)/.test(name)) return;
      domains.forEach((domain) => {
        document.cookie = name + "=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/" + domain;
      });
    });
  }

  // The banner is re-rendered on each page change, so set its visibility every time
  function render() {
    const banner = document.getElementById("cookie-banner");
    if (banner) banner.hidden = !reopened && (choice === "granted" || choice === "denied");
  }

  function choose(value) {
    choice = value;
    reopened = false;
    try { localStorage.setItem(KEY, value); } catch { /* choice lasts for this page only */ }
    render();
    if (value === "granted") return load();
    deleteCookies();
    // Reload to stop scripts that are already running
    if (loaded) location.reload();
  }

  document.addEventListener("click", (event) => {
    const button = event.target.closest("[data-consent]");
    if (!button) return;
    const action = button.dataset.consent;
    if (action === "open") {
      reopened = true;
      render();
      document.getElementById("cookie-banner")?.focus();
    } else {
      choose(action);
    }
  });
  document.addEventListener("DOMContentLoaded", render);
  document.addEventListener("astro:after-swap", render);

  if (choice === "granted") loadLater();
  else deleteCookies(); // clears cookies set before the banner existed
})();
