// popup.js — Toggle dark theme on/off for mobile.bg

const STORAGE_KEY = "mobilebg_dark_enabled";
const toggle = document.getElementById("toggleDark");
const statusText = document.getElementById("statusText");

function updateStatusText(enabled) {
  statusText.textContent = enabled ? "Enabled" : "Disabled";
  statusText.style.color = enabled ? "#66bb6a" : "#ef5350";
}

// Load current state from storage
chrome.storage.local.get([STORAGE_KEY], (result) => {
  const enabled = result[STORAGE_KEY] !== undefined ? result[STORAGE_KEY] : true;
  toggle.checked = enabled;
  updateStatusText(enabled);
});

// Handle toggle change
toggle.addEventListener("change", () => {
  const enabled = toggle.checked;

  // Save preference
  chrome.storage.local.set({ [STORAGE_KEY]: enabled });
  updateStatusText(enabled);

  // Send message to the active tab's content script
  chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
    if (tabs[0] && tabs[0].id) {
      chrome.tabs.sendMessage(tabs[0].id, {
        action: "toggle_dark",
        enabled: enabled,
      });
    }
  });
});
