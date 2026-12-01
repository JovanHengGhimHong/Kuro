(() => {
  const bannerId = "kuro-extension-banner";
  const existingBanner = document.getElementById(bannerId);

  if (existingBanner) {
    existingBanner.remove();
    return;
  }

  chrome.storage.sync.get({ bannerText: "Hello from Kuro!" }, (settings) => {
    if (chrome.runtime.lastError) {
      console.error("Could not load the banner text:", chrome.runtime.lastError);
      return;
    }

    const banner = document.createElement("div");
    banner.id = bannerId;
    banner.textContent = settings.bannerText;
    document.body.appendChild(banner);
  });
})();
