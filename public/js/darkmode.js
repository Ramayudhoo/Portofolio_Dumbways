const html = document.documentElement;
const toggles = document.querySelectorAll(".dark-toggle-input");

// Load saved theme
const saved = localStorage.getItem("theme") || "light";
html.setAttribute("data-bs-theme", saved);

// Set posisi toggle
toggles.forEach((t) => {
  t.checked = saved === "dark";
});

// Event toggle
toggles.forEach((toggle) => {
  toggle.addEventListener("change", () => {
    const isDark = toggle.checked;

    html.setAttribute("data-bs-theme", isDark ? "dark" : "light");

    // sync semua toggle
    toggles.forEach((t) => {
      t.checked = isDark;
    });

    localStorage.setItem("theme", isDark ? "dark" : "light");
  });
});
