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

  const greetingElement = document.getElementById("userGreeting");
  if (greetingElement) {
    const savedUsername = localStorage.getItem("profile_username");
    const savedFirstName = localStorage.getItem("profile_firstName");
    const displayName = savedUsername || savedFirstName || "User";
    greetingElement.innerText = `Hi, ${displayName}!`;
  }

  const avatarContainer = document.querySelector(".profile-avatar");

  if (avatarContainer) {
    const savedAvatar = localStorage.getItem("equipped_avatar");
    const savedFrame = localStorage.getItem("equipped_frame");

    if (savedAvatar || savedFrame) {
      avatarContainer.style.position = "relative";
      avatarContainer.innerHTML = "";

      if (savedAvatar) {
        const avatarImg = document.createElement("img");
        avatarImg.src = savedAvatar;
        avatarImg.style.width = "100%";
        avatarImg.style.height = "100%";
        avatarImg.style.borderRadius = "50%";
        avatarImg.style.objectFit = "cover";
        avatarImg.style.position = "relative";
        avatarImg.style.zIndex = "1";
        avatarContainer.appendChild(avatarImg);
      } else {
        avatarContainer.innerHTML = '<i class="fa-solid fa-circle-user" style="position: relative; z-index: 1;"></i>';
      }

      if (savedFrame) {
        const frameImg = document.createElement("img");
        frameImg.src = savedFrame;
        frameImg.style.position = "absolute";
        frameImg.style.top = "-12%";
        frameImg.style.left = "-12%";
        frameImg.style.width = "124%";
        frameImg.style.height = "124%";
        frameImg.style.zIndex = "2";
        frameImg.style.pointerEvents = "none";
        avatarContainer.appendChild(frameImg);
      }
    }
  }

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

  const achGrid = document.querySelector(".ach-grid");

  if (achGrid) {
    let displayedItems = JSON.parse(localStorage.getItem("fitunity_displayed_ach"));

    if (!displayedItems || displayedItems.length === 0) {
      displayedItems = [
        "First Workout", "Challenge Completer", "Consistency Starter",
        "7 Day Streak", "The Grinder", "Newbie Starter"
      ];
    }

    achGrid.innerHTML = "";
    displayedItems.forEach(itemName => {
      const db = achievementDB[itemName];
      if (db) {
        const itemHTML = `
          <div class="ach-item">
            <div class="hex-badge ${db.color}">${db.icon}</div>
            <span>${itemName}</span>
          </div>
        `;
        achGrid.insertAdjacentHTML("beforeend", itemHTML);
      }
    });
  }

  const syncProfileStats = () => {
    if (!localStorage.getItem('userLevel')) localStorage.setItem('userLevel', 5);
    if (!localStorage.getItem('userXP')) localStorage.setItem('userXP', 50);
    if (!localStorage.getItem('userStreak')) localStorage.setItem('userStreak', 7);
    if (!localStorage.getItem('workoutsCompleted')) localStorage.setItem('workoutsCompleted', 24);
    if (!localStorage.getItem('totalXP')) localStorage.setItem('totalXP', 450);

    if (!localStorage.getItem('totalChallengesCompleted')) localStorage.setItem('totalChallengesCompleted', 12);

    const level = parseInt(localStorage.getItem('userLevel'));
    const xp = parseInt(localStorage.getItem('userXP'));
    const streak = localStorage.getItem('userStreak');
    const totalXP = localStorage.getItem('totalXP');
    const workouts = localStorage.getItem('workoutsCompleted');
    const challenges = localStorage.getItem('totalChallengesCompleted');

    const xpNeeded = level * 20;
    const progressPercentage = (xp / xpNeeded) * 100;

    const profLevelBadge = document.getElementById('profLevelBadge');
    const profXpText = document.getElementById('profXpText');
    const profXpBar = document.getElementById('profXpBar');
    const profWorkouts = document.getElementById('profWorkouts');
    const profTotalXp = document.getElementById('profTotalXp');
    const profStreak = document.getElementById('profStreak');
    const profChallenges = document.getElementById('profChallenges');

    if (profLevelBadge) profLevelBadge.innerText = `Level ${level}`;
    if (profXpText) profXpText.innerText = `${xp}/${xpNeeded} XP`;
    if (profXpBar) profXpBar.style.width = `${progressPercentage}%`;
    if (profWorkouts) profWorkouts.innerText = workouts;
    if (profTotalXp) profTotalXp.innerText = totalXP;
    if (profStreak) profStreak.innerText = streak;
    if (profChallenges) profChallenges.innerText = challenges;
  };

  syncProfileStats();
});