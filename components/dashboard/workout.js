document.addEventListener("DOMContentLoaded", () => {
  const sidebar = document.getElementById("sidebar");
  const openBtn = document.getElementById("openBtn");
  const closeBtn = document.getElementById("closeBtn");
  const overlay = document.getElementById("sidebarOverlay");

  const openSidebar = () => {
    sidebar.classList.add("active");
    overlay.classList.add("active");
    document.body.style.overflow = "hidden";
  };

  const closeSidebar = () => {
    sidebar.classList.remove("active");
    overlay.classList.remove("active");
    document.body.style.overflow = "auto";
  };

  if (openBtn) openBtn.addEventListener("click", openSidebar);
  if (closeBtn) closeBtn.addEventListener("click", closeSidebar);
  if (overlay) overlay.addEventListener("click", closeSidebar);


  const btnBeginner = document.querySelector(".category-card.beginner .btn-explore");
  const btnIntermediate = document.querySelector(".category-card.intermediate .btn-explore");
  const btnAdvanced = document.querySelector(".category-card.advanced .btn-explore");

  // buat tombol-tombol biar kalo dipencet diarahin ke halaman yang sesuai
  if (btnBeginner) {
    btnBeginner.addEventListener("click", () => {
      window.location.href = "beginner-workouts.html";
    });
  }

  if (btnIntermediate) {
    btnIntermediate.addEventListener("click", () => {
      window.location.href = "intermediate-workouts.html";
    });
  }

  if (btnAdvanced) {
    btnAdvanced.addEventListener("click", () => {
      window.location.href = "advanced-workouts.html";
    });
  }
});