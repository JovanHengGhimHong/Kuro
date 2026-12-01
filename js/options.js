const defaultBannerText = "Hello from Kuro!";
const form = document.getElementById("settings-form");
const bannerTextInput = document.getElementById("banner-text");
const status = document.getElementById("status");

async function loadSettings() {
  const settings = await chrome.storage.sync.get({
    bannerText: defaultBannerText
  });
  bannerTextInput.value = settings.bannerText;
}

form.addEventListener("submit", async (event) => {
  event.preventDefault();

  try {
    await chrome.storage.sync.set({
      bannerText: bannerTextInput.value.trim()
    });
    status.textContent = "Settings saved.";
  } catch (error) {
    status.textContent = `Error: ${error.message}`;
  }
});

loadSettings().catch((error) => {
  status.textContent = `Error loading settings: ${error.message}`;
});
