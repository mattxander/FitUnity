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

  const isPremium = localStorage.getItem("isPremiumUser");
  if (isPremium === "true") {
    // tampilin fitur premium
  } else {
    // sembunyiin fitur
  }

  // timer
  const timerElement = document.getElementById('daily-timer');
  if (timerElement) {
    let totalSeconds = (20 * 3600) + (10 * 60);

    const countdown = setInterval(() => {
      if (totalSeconds <= 0) {
        clearInterval(countdown);
        timerElement.textContent = "0h 0m 0s";
        timerElement.style.color = "red";
        return;
      }

      totalSeconds--;
      const hours = Math.floor(totalSeconds / 3600);
      const minutes = Math.floor((totalSeconds % 3600) / 60);
      const seconds = totalSeconds % 60;
      timerElement.textContent = `${hours}h ${minutes}m ${seconds}s`;

    }, 1000);
  }

  const syncHomeStats = () => {
    // init data user
    if (!localStorage.getItem('userLevel')) localStorage.setItem('userLevel', 5);
    if (!localStorage.getItem('userXP')) localStorage.setItem('userXP', 50);
    if (!localStorage.getItem('userStreak')) localStorage.setItem('userStreak', 7);
    if (!localStorage.getItem('workoutsCompleted')) localStorage.setItem('workoutsCompleted', 24);
    if (!localStorage.getItem('totalXP')) localStorage.setItem('totalXP', 450);
    if (!localStorage.getItem('totalChallengesCompleted')) localStorage.setItem('totalChallengesCompleted', 12);

    const level = parseInt(localStorage.getItem('userLevel'));
    const xp = parseInt(localStorage.getItem('userXP'));
    const streak = localStorage.getItem('userStreak');
    const workouts = localStorage.getItem('workoutsCompleted');
    const totalXP = localStorage.getItem('totalXP');
    const challenges = localStorage.getItem('totalChallengesCompleted');

    // buat progress bar
    const xpNeeded = level * 20;
    const progressPercentage = (xp / xpNeeded) * 100;

    const levelElement = document.querySelector(".level-info strong");
    const xpBarElement = document.querySelector(".progress-bar");
    const xpTextElement = document.querySelector(".xp-text");
    const streakElement = document.querySelector(".streak-info strong");

    if (levelElement) levelElement.innerText = `Level ${level}`;
    if (xpBarElement) xpBarElement.style.width = `${progressPercentage}%`;
    if (xpTextElement) xpTextElement.innerText = `${xp}/${xpNeeded} XP`;
    if (streakElement) streakElement.innerText = `${streak} Days`;

    const progressItems = document.querySelectorAll(".progress-item strong");

    if (progressItems.length >= 3) {
      progressItems[0].innerText = workouts;
      progressItems[1].innerText = totalXP;
      progressItems[2].innerText = challenges;
    }
  };

  syncHomeStats();
});