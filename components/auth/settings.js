document.addEventListener("DOMContentLoaded", () => {
  // --- 1. Navigation Button Action ---
  const closeBtn = document.getElementById("closeBtn");
  if (closeBtn) {
    closeBtn.addEventListener("click", () => {
      window.history.back();
    });
  }

  // --- 2. Theme State Manager Engine ---
  const darkModeCheckbox = document.getElementById("darkModeCheckbox");
  const darkModeToggleRow = document.getElementById("darkModeToggle");

  // A. Check for saved preferences inside storage profiles
  const currentTheme = localStorage.getItem("fitunity_theme");

  if (currentTheme === "dark") {
    document.body.classList.add("dark-theme");
    if (darkModeCheckbox) darkModeCheckbox.checked = true;
  }

  // B. Toggle Function Action Trigger Handler
  const toggleTheme = () => {
    if (document.body.classList.contains("dark-theme")) {
      document.body.classList.remove("dark-theme");
      localStorage.setItem("fitunity_theme", "light");
      if (darkModeCheckbox) darkModeCheckbox.checked = false;
    } else {
      document.body.classList.add("dark-theme");
      localStorage.setItem("fitunity_theme", "dark");
      if (darkModeCheckbox) darkModeCheckbox.checked = true;
    }
  };

  // Attach event listeners to both the row click and the input field
  if (darkModeCheckbox) {
    darkModeCheckbox.addEventListener("change", (e) => {
      // Synchronize changes securely from checkbox elements
      if (e.target.checked !== document.body.classList.contains("dark-theme")) {
        toggleTheme();
      }
    });
  }

  if (darkModeToggleRow) {
    darkModeToggleRow.addEventListener("click", (e) => {
      // Prevent action collisions if the user clicks exactly on the input element
      if (e.target !== darkModeCheckbox && !darkModeCheckbox.contains(e.target)) {
        toggleTheme();
      }
    });
  }
});