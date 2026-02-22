// content.js — Dynamically injects/removes the dark theme CSS for mobile.bg

(function () {
  const STORAGE_KEY = "mobilebg_dark_enabled";
  const STYLE_ID = "mobilebg-dark-theme";
  const INSTANT_ID = "mobilebg-dark-instant";

  // Load CSS text from the extension bundle
  const cssURL = chrome.runtime.getURL("darktheme.css");

  // Broad instant-dark CSS covering the most common white-background elements.
  // This is injected synchronously at document_start BEFORE any content renders
  // to eliminate the white flash entirely. It is removed once the full CSS loads.
  const INSTANT_CSS = [
    "html,body{background-color:#1a1a2e!important;color:#e0e0e0!important}",
    "div,table,tbody,tr,td,th,form,header,footer,nav,section,article,aside,main,",
    "ul,ol,li,dl,dd,dt,fieldset,legend,figure,figcaption,details,summary,p,span,",
    "h1,h2,h3,h4,h5,h6,blockquote,pre,iframe,input,select,textarea,button{",
    "  background-color:transparent!important;color:inherit!important}",
    "a{color:#64b5f6!important}",
    "img,video,picture,canvas,svg{background-color:transparent!important}",
  ].join("");

  function injectInstantDark() {
    if (document.getElementById(INSTANT_ID)) return;
    const s = document.createElement("style");
    s.id = INSTANT_ID;
    s.textContent = INSTANT_CSS;
    (document.head || document.documentElement).appendChild(s);
  }

  function removeInstantDark() {
    const el = document.getElementById(INSTANT_ID);
    if (el) el.remove();
  }

  function injectDarkTheme() {
    if (document.getElementById(STYLE_ID)) return; // already injected

    // Keep instant style while full CSS loads
    injectInstantDark();

    fetch(cssURL)
      .then((res) => res.text())
      .then((css) => {
        const style = document.createElement("style");
        style.id = STYLE_ID;
        style.textContent = css;
        (document.head || document.documentElement).appendChild(style);
        // Remove instant style once full CSS is loaded
        removeInstantDark();
      });
  }

  function removeDarkTheme() {
    const el = document.getElementById(STYLE_ID);
    if (el) el.remove();
    removeInstantDark();
  }

  // Inject instant dark CSS IMMEDIATELY (synchronously, before storage check).
  // This runs at document_start so no white frame is ever painted.
  // If the user has dark mode disabled, we remove it in the storage callback.
  injectInstantDark();

  // Then check stored preference (default ON)
  chrome.storage.local.get([STORAGE_KEY], (result) => {
    const enabled = result[STORAGE_KEY] !== undefined ? result[STORAGE_KEY] : true;
    if (enabled) {
      injectDarkTheme();
    } else {
      // User has explicitly disabled dark mode — remove the instant style
      removeInstantDark();
    }
  });

  // Listen for toggle messages from the popup
  chrome.runtime.onMessage.addListener((message, _sender, sendResponse) => {
    if (message.action === "toggle_dark") {
      if (message.enabled) {
        injectDarkTheme();
      } else {
        removeDarkTheme();
      }
      sendResponse({ status: "ok" });
    }
    if (message.action === "get_status") {
      sendResponse({ enabled: !!document.getElementById(STYLE_ID) });
    }
  });
})();
