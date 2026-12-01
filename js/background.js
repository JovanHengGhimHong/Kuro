const toggleBannerMenuId = "kuro-toggle-banner";

chrome.runtime.onInstalled.addListener(() => {
  // Create the page context-menu item when the extension is installed or updated.
  chrome.contextMenus.create({
    id: toggleBannerMenuId,
    title: "Toggle Kuro banner",
    contexts: ["page"]
  });
});

async function toggleBannerOnActiveTab() {
  const [tab] = await chrome.tabs.query({
    active: true,
    currentWindow: true
  });

  if (tab?.id === undefined) {
    throw new Error("No active tab is available.");
  }

  await chrome.scripting.insertCSS({
    target: { tabId: tab.id },
    files: ["static/css/content.css"]
  });

  await chrome.scripting.executeScript({
    target: { tabId: tab.id },
    files: ["js/contentScript.js"]
  });
}

function logToggleError(error) {
  console.error("Could not toggle the Kuro banner:", error);
}

// Messages let the popup request page work without injecting scripts itself.
chrome.runtime.onMessage.addListener((message, _sender, sendResponse) => {
  if (message.type !== "toggle-banner") {
    return;
  }

  toggleBannerOnActiveTab()
    .then(() => sendResponse({ ok: true }))
    .catch((error) => {
      logToggleError(error);
      sendResponse({
        ok: false,
        error: error instanceof Error ? error.message : String(error)
      });
    });

  return true;
});

// Keyboard shortcuts configured in manifest.json arrive here.
chrome.commands.onCommand.addListener((command) => {
  if (command === "toggle-banner") {
    toggleBannerOnActiveTab().catch(logToggleError);
  }
});

// Context-menu clicks are another way to trigger the same page action.
chrome.contextMenus.onClicked.addListener((info) => {
  if (info.menuItemId === toggleBannerMenuId) {
    toggleBannerOnActiveTab().catch(logToggleError);
  }
});
