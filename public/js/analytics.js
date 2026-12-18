// Cookie consent, then Google Analytics (GA4) and Microsoft Clarity.
// Neither is requested until the visitor chooses Accept.
// After that, a page view is sent immediately and again on each Astro view transition.
// The router does not fire a second window "load", so page views listen for astro:page-load.
(function () {
  // The script tag survives view transitions. Don't bind twice if it is evaluated again.
  if (window.__tlAnalytics) return;
  window.__tlAnalytics = true;

  const GA_ID = "G-XHZP9XQC73";
  const CLARITY_ID = "zrw1rjgvfq";
  const KEY = "analytics-consent";
  let gaLoaded = false;
  let clarityLoaded = false;
  let reopened = false;
  let choice = null;
  let trackedUrl = "";
  try { choice = localStorage.getItem(KEY); } catch { /* storage blocked: ask again next visit */ }

  let gaReady = false;
  const pendingViews = [];

  function addScript(src) {
    if (document.querySelector(`script[src="${src}"]`)) return;
    const script = document.createElement("script");
    script.async = true;
    script.src = src;
    // View transitions replace <head> and <body>, and the router waits for any
    // unmarked <script src> before it finishes the swap. Marking it executed
    // and parking it on <html> (which is not swapped) lets the download finish.
    script.dataset.astroExec = "";
    document.documentElement.appendChild(script);
  }

  // Page views queued before gtag.js hooks dataLayer.push are dropped, except
  // the first. Hold them until the hook is in place, then send each one.
  function watchForGtag() {
    const stubPush = window.dataLayer.push;
    let tries = 0;
    const timer = setInterval(() => {
      if (window.dataLayer.push === stubPush) {
        // An ad blocker never loads the tag. Stop checking after half a minute.
        if (++tries > 600) clearInterval(timer);
        return;
      }
      clearInterval(timer);
      gaReady = true;
      for (const payload of pendingViews) window.gtag("event", "page_view", payload);
      pendingViews.length = 0;
    }, 50);
  }

  function pageUrl() {
    return location.href.split("#")[0];
  }

  function sendPageView() {
    if (!gaLoaded || choice !== "granted" || !window.gtag) return;
    const url = pageUrl();
    if (url === trackedUrl) return;
    trackedUrl = url;
    const payload = {
      page_title: document.title,
      page_location: url,
      page_path: location.pathname + location.search,
    };
    if (gaReady) window.gtag("event", "page_view", payload);
    else pendingViews.push(payload);
  }

  function load() {
    if (choice !== "granted") return;

    if (!gaLoaded) {
      gaLoaded = true;
      window.dataLayer = window.dataLayer || [];
      window.gtag = function () { window.dataLayer.push(arguments); };
      // Page views are sent by sendPageView, with the URL captured at send time,
      // so a view transition before gtag.js arrives still records the right page.
      window.gtag("consent", "default", {
        analytics_storage: "granted",
        ad_storage: "denied",
        ad_user_data: "denied",
        ad_personalization: "denied",
      });
      window.gtag("js", new Date());
      window.gtag("config", GA_ID, { send_page_view: false });
      addScript("https://www.googletagmanager.com/gtag/js?id=" + GA_ID);
      watchForGtag();
    }

    if (!clarityLoaded) {
      clarityLoaded = true;
      window.clarity = window.clarity || function () { (window.clarity.q = window.clarity.q || []).push(arguments); };
      window.clarity("consentv2", { ad_Storage: "denied", analytics_Storage: "granted" });
      addScript("https://www.clarity.ms/tag/" + CLARITY_ID);
    }

    sendPageView();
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
    if (gaLoaded || clarityLoaded) location.reload();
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
  document.addEventListener("astro:page-load", () => {
    render();
    if (choice === "granted") load();
  });

  if (choice === "granted") load();
  else deleteCookies(); // clears cookies set before the banner existed
})();
