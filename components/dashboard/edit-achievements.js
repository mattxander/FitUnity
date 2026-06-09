document.addEventListener("DOMContentLoaded", () => {

  const achievementDB = {
    "First Workout": { icon: '<i class="fa-solid fa-hand-fist"></i>', color: "bg-blue" },
    "Challenge Completer": { icon: '<i class="fa-solid fa-star"></i>', color: "bg-purple" },
    "Consistency Starter": { icon: '<i class="fa-solid fa-fire"></i>', color: "bg-red" },
    "7 Day Streak": { icon: '<i class="fa-regular fa-calendar-check"></i>', color: "bg-teal" },
    "The Grinder": { icon: '<i class="fa-solid fa-hammer"></i>', color: "bg-olive" },
    "Newbie Starter": { icon: '<i class="fa-solid fa-award"></i>', color: "bg-green" },
    "Rising Challenger": { icon: '<span class="badge-text">20</span>', color: "bg-light-blue" },
    "Elite Champion": { icon: '<span class="badge-text">50</span>', color: "bg-yellow" },
    "Quick Learner": { icon: '<i class="fa-solid fa-head-side-virus"></i>', color: "bg-green-alt" },
    "Rich Spender": { icon: '<i class="fa-solid fa-coins"></i>', color: "bg-pink" },
    "Special User": { icon: '<i class="fa-solid fa-certificate"></i>', color: "bg-red-special" },
    "Premium User": { icon: '<i class="fa-solid fa-crown"></i>', color: "bg-purple-premium" }
  };

  // buat owned achievements berdasarkan data yang sudah ada di localStorage (hasil claim, dsb)
  let ownedItems = [
    "First Workout", "Challenge Completer", "Consistency Starter",
    "7 Day Streak", "The Grinder", "Newbie Starter"
  ];

  // cek user udah claim atau belum
  if (localStorage.getItem("claimed_ach_basic") === "true") {
    ownedItems.push("Special User");
  }
  if (localStorage.getItem("claimed_ach_premium") === "true") {
    ownedItems.push("Premium User");
  }

  let displayedItems = JSON.parse(localStorage.getItem("fitunity_displayed_ach"));

  if (!displayedItems) {
    displayedItems = ownedItems.slice(0, 6);
  } else {
    displayedItems = displayedItems.filter(item => ownedItems.includes(item));
  }

  let inventoryItems = ownedItems.filter(item => !displayedItems.includes(item));

  const displayedGrid = document.getElementById("displayedGrid");
  const inventoryList = document.getElementById("inventoryList");

  const renderUI = () => {
    displayedGrid.innerHTML = "";
    displayedItems.forEach(itemName => {
      const db = achievementDB[itemName];
      if (!db) return;

      const itemHTML = `
        <div class="ach-item-display" data-name="${itemName}">
          <button class="btn-remove"><i class="fa-solid fa-minus"></i></button>
          <div class="hex-badge ${db.color}">${db.icon}</div>
          <span>${itemName}</span>
        </div>
      `;
      displayedGrid.insertAdjacentHTML('beforeend', itemHTML);
    });

    inventoryList.innerHTML = "";
    inventoryItems.forEach(itemName => {
      const db = achievementDB[itemName];
      if (!db) return;

      const itemHTML = `
        <div class="ach-card" data-name="${itemName}">
          <div class="hex-badge ${db.color}">${db.icon}</div>
          <div class="ach-info">
            <h4>${itemName}</h4>
          </div>
        </div>
      `;
      inventoryList.insertAdjacentHTML('beforeend', itemHTML);
    });

    attachEventListeners();
  };

  const attachEventListeners = () => {
    // copot dari etalase
    document.querySelectorAll(".btn-remove").forEach(btn => {
      btn.addEventListener("click", function () {
        const itemName = this.closest(".ach-item-display").getAttribute("data-name");
        displayedItems = displayedItems.filter(i => i !== itemName);
        inventoryItems.push(itemName);
        renderUI();
      });
    });

    // pasang ke etalase
    document.querySelectorAll(".ach-card").forEach(card => {
      card.addEventListener("click", function () {
        if (displayedItems.length >= 6) {
          alert("Display is full! Please remove an achievement first.");
          return;
        }

        const itemName = this.getAttribute("data-name");
        inventoryItems = inventoryItems.filter(i => i !== itemName);
        displayedItems.push(itemName);
        renderUI();
      });
    });
  };

  // initialize
  renderUI();

  // close/save
  const closeBtn = document.getElementById("closeBtn");
  if (closeBtn) {
    closeBtn.addEventListener("click", () => {
      // simpan susunan terbaru ke localStorage sebelum kembali ke halaman profil
      localStorage.setItem("fitunity_displayed_ach", JSON.stringify(displayedItems));
      window.history.back();
    });
  }

});