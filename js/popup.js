const status = document.getElementById("status");

document.getElementById("toggle-banner").addEventListener("click", async () => {
  status.textContent = "Working...";

  try {
    const response = await chrome.runtime.sendMessage({
      type: "toggle-banner"
    });

    if (!response?.ok) {
      throw new Error(response?.error ?? "The request failed.");
    }

    status.textContent = "Banner toggled.";
  } catch (error) {
    status.textContent = `Error: ${error.message}`;
  }
});

document.getElementById("open-options").addEventListener("click", () => {
  chrome.runtime.openOptionsPage();
});
