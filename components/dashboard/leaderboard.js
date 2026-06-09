document.addEventListener("DOMContentLoaded", () => {
  const closeBtn = document.getElementById("closeBtn");
  if (closeBtn) closeBtn.addEventListener("click", () => window.history.back());

  const leaderboardData = {
    daily: [
      { name: "Richard", xp: 90 },
      { name: "Ryan", xp: 90 },
      { name: "Matthew", xp: 80 },
      { name: "Filbert", xp: 70 },
      { name: "Raynard", xp: 60 },
      { name: "Wilbert", xp: 60 },
      { name: "Dixon", xp: 40 },
      { name: "Darien", xp: 30 },
      { name: "Felix", xp: 30 },
      { name: "Dimas", xp: 30 }
    ],
    weekly: [
      { name: "Darren", xp: 67670 },
      { name: "Ryan", xp: 67000 },
      { name: "Dexter", xp: 60000 },
      { name: "Felix", xp: 45000 },
      { name: "Matthew", xp: 34000 },
      { name: "Richard", xp: 30000 },
      { name: "Dixon", xp: 25000 },
      { name: "Wilbert", xp: 20000 },
      { name: "Darien", xp: 15000 },
      { name: "Dimas", xp: 10000 }
    ]
  };

  const listContainer = document.querySelector(".leaderboard-list");
  const btnDaily = document.getElementById("lbBtnDaily");
  const btnWeekly = document.getElementById("lbBtnWeekly");
  const xpElement = document.getElementById("myLeaderboardXp");
  const nameElement = document.getElementById("myLeaderboardName");

  const renderLeaderboard = (type) => {
    // 1. Bersihkan daftar lama (kecuali baris "You" di bagian bawah)
    const items = listContainer.querySelectorAll(".lb-item");
    // Hapus semua kecuali item terakhir (posisi "You")
    for (let i = 0; i < items.length - 1; i++) {
      items[i].remove();
    }

    // render leaderboard baru berdasarkan tipe (daily/weekly)
    const data = leaderboardData[type];
    data.forEach((user, index) => {
      const rankHtml = index < 3 
        ? `<div class="lb-rank"><i class="fa-solid fa-medal" style="color: ${['#FFD700', '#C0C0C0', '#CD7F32'][index]};"></i></div>`
        : `<div class="lb-rank num">${index + 1}</div>`;

      const newRow = document.createElement("div");
      newRow.className = "lb-item";
      newRow.innerHTML = `${rankHtml}<div class="lb-name">${user.name}</div><div class="lb-xp" style="margin-left:auto; font-weight:700;">${user.xp} XP</div>`;
      listContainer.insertBefore(newRow, listContainer.lastElementChild);
    });

    // upd xp
    const savedName = localStorage.getItem("profile_username") || "User";
    if (nameElement) nameElement.innerText = savedName;
    xpElement.innerText = (type === "daily" ? localStorage.getItem("todayXP") : localStorage.getItem("weeklyXP")) || 0;
  };

  btnDaily.addEventListener("click", () => {
    btnDaily.classList.add("active");
    btnWeekly.classList.remove("active");
    renderLeaderboard("daily");
  });

  btnWeekly.addEventListener("click", () => {
    btnWeekly.classList.add("active");
    btnDaily.classList.remove("active");
    renderLeaderboard("weekly");
  });

  renderLeaderboard("daily");
});