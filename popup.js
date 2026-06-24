document.addEventListener("DOMContentLoaded", () => {
  chrome.storage.local.get(["usage"], (result) => {
    const data = result.usage || {};
    const container = document.getElementById("usageData");

    container.innerHTML = "";

    if (Object.keys(data).length === 0) {
      container.innerHTML = "<p>No data available yet.</p>";
      return;
    }

    for (let site in data) {
      const div = document.createElement("div");
      div.className = "site";

      div.innerHTML = `
        <strong>${site}</strong>
        <span>${data[site]} sec</span>
      `;

      container.appendChild(div);
    }
  });
});

document.getElementById("clearBtn").addEventListener("click", () => {
  chrome.storage.local.set({
    usage: {},
  });

  location.reload();
});
