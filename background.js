let currentSite = "";
let startTime = Date.now();

chrome.tabs.onActivated.addListener(async (activeInfo) => {
  const tab = await chrome.tabs.get(activeInfo.tabId);

  if (!tab.url) return;

  savePreviousSite();

  currentSite = new URL(tab.url).hostname;
  startTime = Date.now();
});

function savePreviousSite() {
  if (!currentSite) return;

  const timeSpent = Math.floor((Date.now() - startTime) / 1000);

  chrome.storage.local.get(["usage"], (result) => {
    let usage = result.usage || {};

    usage[currentSite] = (usage[currentSite] || 0) + timeSpent;

    chrome.storage.local.set({ usage });
  });
}
