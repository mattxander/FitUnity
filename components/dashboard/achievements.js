document.addEventListener("DOMContentLoaded", () => {

  const fuModal = document.getElementById("customModal");
  const fuAlert = document.getElementById("customAlert");

  const closeBtn = document.getElementById("closeBtn");
  if (closeBtn) {
    closeBtn.addEventListener("click", () => {
      window.history.back();
    });
  }

  const achievementDB = {
    "First Workout": { icon: '<i class="fa-solid fa-hand-fist"></i>', color: "bg-blue", desc: "" },
    "Challenge Completer": { icon: '<i class="fa-solid fa-star"></i>', color: "bg-purple", desc: "" },
    "Consistency Starter": { icon: '<i class="fa-solid fa-fire"></i>', color: "bg-red", desc: "" },
    "7 Day Streak": { icon: '<i class="fa-regular fa-calendar-check"></i>', color: "bg-teal", desc: "" },
    "The Grinder": { icon: '<i class="fa-solid fa-hammer"></i>', color: "bg-olive", desc: "" },
    "Newbie Starter": { icon: '<i class="fa-solid fa-award"></i>', color: "bg-green", desc: "" },

    "Rising Challenger": { icon: '<span class="badge-text">20</span>', color: "bg-light-blue", desc: "Reached level 20", req: null },
    "Elite Champion": { icon: '<span class="badge-text">50</span>', color: "bg-yellow", desc: "Reached level 50", req: null },
    "Quick Learner": { icon: '<i class="fa-solid fa-head-side-virus"></i>', color: "bg-green-alt", desc: "Watch workout tutorial", req: null },
    "Rich Spender": { icon: '<i class="fa-solid fa-coins"></i>', color: "bg-pink", desc: "Spend fit token", req: null },
    "Special User": { icon: '<i class="fa-solid fa-certificate"></i>', color: "bg-red-special", desc: "Buy the basic plan", req: "basic" },
    "Premium User": { icon: '<i class="fa-solid fa-crown"></i>', color: "bg-purple-premium", desc: "Buy the premium plan", req: "premium" }
  };

  const allAchievements = Object.keys(achievementDB);

  const renderUI = () => {
    let ownedItems = [
      "First Workout", "Challenge Completer", "Consistency Starter",
      "7 Day Streak", "The Grinder", "Newbie Starter"
    ];

    if (localStorage.getItem("claimed_ach_basic") === "true") ownedItems.push("Special User");
    if (localStorage.getItem("claimed_ach_premium") === "true") ownedItems.push("Premium User");

    let notOwnedItems = allAchievements.filter(item => !ownedItems.includes(item));
    const currentSub = localStorage.getItem("fitunity_subscription");

    const ownedGrid = document.querySelector(".owned-grid");
    const notOwnedList = document.querySelector(".not-owned-list");

    if (ownedGrid) ownedGrid.innerHTML = "";
    if (notOwnedList) notOwnedList.innerHTML = "";

    ownedItems.forEach(itemName => {
      const db = achievementDB[itemName];
      if (!db) return;
      const html = `
        <div class="ach-item">
          <div class="hex-badge ${db.color}">${db.icon}</div>
          <span>${itemName}</span>
        </div>
      `;
      if (ownedGrid) ownedGrid.insertAdjacentHTML('beforeend', html);
    });

    notOwnedItems.forEach(itemName => {
      const db = achievementDB[itemName];
      if (!db) return;

      let btnDisabled = "disabled";
      let btnClass = "";

      if (db.req) {
        if ((db.req === "basic" && (currentSub === "basic" || currentSub === "premium")) ||
          (db.req === "premium" && currentSub === "premium")) {
          btnDisabled = "";
          btnClass = "active claim-btn-dynamic";
        }
      }

      const html = `
        <div class="ach-card">
          <div class="hex-badge ${db.color}">${db.icon}</div>
          <div class="ach-info">
            <h4>${itemName}</h4>
            <p>${db.desc}</p>
          </div>
          <button class="btn-claim ${btnClass}" data-plan-req="${db.req}" data-name="${itemName}" ${btnDisabled}>Claim</button>
        </div>
      `;
      if (notOwnedList) notOwnedList.insertAdjacentHTML('beforeend', html);
    });

    document.querySelectorAll(".claim-btn-dynamic").forEach(btn => {
      btn.addEventListener("click", async function () {
        const req = this.getAttribute("data-plan-req");
        const name = this.getAttribute("data-name");

        if (!fuModal || !fuAlert) {
          alert(`Claimed ${name}!`);
          return;
        }

        const isConfirmed = await fuModal.confirm(`Are you sure you want to claim "${name}"?`);

        if (isConfirmed) {
          localStorage.setItem(`claimed_ach_${req}`, "true");
          renderUI();

          fuAlert.success(`Achievement "${name}" claimed successfully! Bonus XP awarded!`);
        } else {
          fuAlert.neutral("Claim action canceled.");
        }
      });
    });
  };

  const devSelector = document.getElementById("devSubSelector");
  if (devSelector) {
    const cachedSub = localStorage.getItem("fitunity_subscription") || "none";
    devSelector.value = cachedSub;
    if (!localStorage.getItem("fitunity_subscription")) {
      localStorage.setItem("fitunity_subscription", "none");
    }

    devSelector.addEventListener("change", (e) => {
      localStorage.setItem("fitunity_subscription", e.target.value);
      localStorage.removeItem("claimed_ach_basic");
      localStorage.removeItem("claimed_ach_premium");
      renderUI();
    });
  }

  renderUI();

  const editBtn = document.querySelector(".btn-edit");
  if (editBtn) {
    editBtn.addEventListener("click", () => {
      window.location.href = "edit-achievements.html";
    });
  }
});