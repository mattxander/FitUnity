document.addEventListener("DOMContentLoaded", () => {
  // --- Sidebar Logic ---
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

  openBtn.addEventListener("click", openSidebar);
  closeBtn.addEventListener("click", closeSidebar);
  overlay.addEventListener("click", closeSidebar);

  const btnDaily = document.getElementById("btnDaily");
  const btnWeekly = document.getElementById("btnWeekly");
  const dailyContent = document.getElementById("dailyContent");
  const weeklyContent = document.getElementById("weeklyContent");

  const activateDaily = () => {
    btnDaily.classList.add("active");
    btnWeekly.classList.remove("active");
    dailyContent.classList.remove("hidden");
    weeklyContent.classList.add("hidden");
  };

  const activateWeekly = () => {
    btnWeekly.classList.add("active");
    btnDaily.classList.remove("active");
    weeklyContent.classList.remove("hidden");
    dailyContent.classList.add("hidden");
  };

  const handleHash = () => {
    if (window.location.hash === "#weekly") {
      activateWeekly();
    } else {
      activateDaily();
    }
  };

  btnDaily.addEventListener("click", () => {
    activateDaily();
    window.location.hash = "#daily";
  });

  btnWeekly.addEventListener("click", () => {
    activateWeekly();
    window.location.hash = "#weekly";
  });

  handleHash();
  window.addEventListener("hashchange", handleHash);


  const initUserData = () => {
    if (!localStorage.getItem('userLevel')) localStorage.setItem('userLevel', 5);
    if (!localStorage.getItem('userXP')) localStorage.setItem('userXP', 80);
    if (!localStorage.getItem('userStreak')) localStorage.setItem('userStreak', 7);
    if (!localStorage.getItem('totalXP')) localStorage.setItem('totalXP', 480);
    if (!localStorage.getItem('totalChallengesCompleted')) localStorage.setItem('totalChallengesCompleted', 12);

    // Trackers
    if (!localStorage.getItem('todayChallenges')) localStorage.setItem('todayChallenges', 0);
    if (!localStorage.getItem('todayXP')) localStorage.setItem('todayXP', 0);
    if (!localStorage.getItem('weeklyChallenges')) localStorage.setItem('weeklyChallenges', 0);
    if (!localStorage.getItem('weeklyXP')) localStorage.setItem('weeklyXP', 0);

    // Auto-Trackers khusus untuk Weekly Quests
    if (!localStorage.getItem('dailyQuestsCompletedThisWeek')) localStorage.setItem('dailyQuestsCompletedThisWeek', 0);
    if (!localStorage.getItem('weeklyStepsTracker')) localStorage.setItem('weeklyStepsTracker', 0);
    if (!localStorage.getItem('weeklyRepsTracker')) localStorage.setItem('weeklyRepsTracker', 0);
  };

  const getXpNeeded = (level) => parseInt(level) * 20;

  const setCardCompleted = (card, maxVal) => {
    const progressText = card.querySelector('.challenge-progress span:first-child');
    const progressFill = card.querySelector('.fill');
    const btn = card.querySelector('.exercise-btn');

    if (progressText) progressText.innerText = `${maxVal}/${maxVal}`;
    if (progressFill) {
      progressFill.style.setProperty('width', '100%', 'important');
      progressFill.style.setProperty('background-color', '#FFD700', 'important');
    }
    if (btn) {
      btn.setAttribute('data-state', 'done');
      btn.innerHTML = '<i class="fa-solid fa-circle-check"></i> Completed';
      btn.disabled = true;
      btn.style.opacity = "0.6";
      btn.style.backgroundColor = "#ccc";
      btn.style.cursor = "not-allowed";
    }
  };

  const loadCompletedChallenges = () => {
    const exerciseBtns = document.querySelectorAll('.exercise-btn');
    exerciseBtns.forEach(btn => {
      const id = btn.getAttribute('data-id');
      // Gunakan target yang benar untuk Weekly dari JS, sisanya baca dari HTML
      let maxVal = btn.getAttribute('data-max');
      if (id === 'week2') maxVal = 20000;

      const isCompleted = localStorage.getItem(`challenge_completed_${id}`) === 'true';
      if (isCompleted) {
        const card = btn.closest('.challenge-card');
        setCardCompleted(card, maxVal);
      }
    });
  };

  const updateAutoChallenges = () => {
    // 1. Quest 10 Dailies
    const week1Btn = document.querySelector('.exercise-btn[data-id="week1"]');
    const trackedDaily = parseInt(localStorage.getItem('dailyQuestsCompletedThisWeek')) || 0;
    updateSingleAutoTrack(week1Btn, 'week1', trackedDaily, 10);

    // 2. Quest 20.000 Steps
    const week2Btn = document.querySelector('.exercise-btn[data-id="week2"]');
    const trackedSteps = parseInt(localStorage.getItem('weeklyStepsTracker')) || 0;
    updateSingleAutoTrack(week2Btn, 'week2', trackedSteps, 20000);

    // 3. Quest 150 Reps
    const week3Btn = document.querySelector('.exercise-btn[data-id="week3"]');
    const trackedReps = parseInt(localStorage.getItem('weeklyRepsTracker')) || 0;
    updateSingleAutoTrack(week3Btn, 'week3', trackedReps, 150);
  };

  const updateSingleAutoTrack = (btn, id, currentVal, maxVal) => {
    if (!btn) return;
    const card = btn.closest('.challenge-card');
    const progressText = card.querySelector('.challenge-progress span:first-child');
    const progressFill = card.querySelector('.fill');

    if (localStorage.getItem(`challenge_completed_${id}`) === 'true') {
      if (progressText) progressText.innerText = `${maxVal}/${maxVal}`;
      if (progressFill) progressFill.style.width = '100%';
      return;
    }

    if (progressText) progressText.innerText = `${Math.min(currentVal, maxVal)}/${maxVal}`;
    if (progressFill) progressFill.style.width = `${Math.min((currentVal / maxVal) * 100, 100)}%`;

    if (currentVal >= maxVal) {
      btn.setAttribute('data-state', 'claim');
      btn.innerHTML = '<i class="fa-solid fa-clipboard-check"></i> Claim';
      btn.style.backgroundColor = "#4CAF50";
      btn.style.cursor = "pointer";
      btn.style.opacity = "1";
      btn.disabled = false;
    } else {
      btn.setAttribute('data-state', 'locked');
      btn.innerHTML = '<i class="fa-solid fa-lock"></i> Auto-Track';
      btn.style.backgroundColor = "#a8a8a8";
      btn.style.cursor = "not-allowed";
    }
  };

  const updateStatsUI = () => {
    // Header
    const level = parseInt(localStorage.getItem('userLevel'));
    const xp = parseInt(localStorage.getItem('userXP'));
    const streak = localStorage.getItem('userStreak');
    const xpNeeded = getXpNeeded(level);
    let levelProgress = (xp / xpNeeded) * 100;

    if (document.getElementById('chalLevelText')) document.getElementById('chalLevelText').innerText = `Level ${level}`;
    if (document.getElementById('chalXpText')) document.getElementById('chalXpText').innerText = `${xp}/${xpNeeded} XP`;
    if (document.getElementById('chalXpBar')) document.getElementById('chalXpBar').style.width = `${levelProgress}%`;
    if (document.getElementById('chalStreakText')) document.getElementById('chalStreakText').innerText = `${streak} Days`;

    // Today's Progress
    const todayChal = parseInt(localStorage.getItem('todayChallenges')) || 0;
    const todayXp = parseInt(localStorage.getItem('todayXP')) || 0;
    const dailyChalPerc = (todayChal / 3) * 100;
    const dailyXpPerc = (todayXp / 90) * 100;
    const dailyTotalPerc = Math.round((dailyChalPerc + dailyXpPerc) / 2);

    if (document.getElementById('todayChalText')) document.getElementById('todayChalText').innerText = `${todayChal}/3`;
    if (document.getElementById('todayXpText')) document.getElementById('todayXpText').innerText = `${todayXp}/90`;
    if (document.getElementById('todayPercentText')) document.getElementById('todayPercentText').innerText = `${dailyTotalPerc}%`;
    if (document.getElementById('todayChalBar')) document.getElementById('todayChalBar').style.width = `${dailyChalPerc}%`;
    if (document.getElementById('todayXpBar')) document.getElementById('todayXpBar').style.width = `${dailyXpPerc}%`;

    const dailyRing = document.getElementById('todayProgressRing');
    if (dailyRing) {
      dailyRing.style.background = `conic-gradient(#009bb4 0%, #009bb4 ${dailyTotalPerc}%, #cbd5e1 ${dailyTotalPerc}%, #cbd5e1 100%)`;
    }

    // Weekly Progress
    const weekChal = parseInt(localStorage.getItem('weeklyChallenges')) || 0;
    const weekXp = parseInt(localStorage.getItem('weeklyXP')) || 0;
    const weekChalPerc = (weekChal / 3) * 100;
    const weekXpPerc = (weekXp / 400) * 100;
    const weekTotalPerc = Math.round((weekChalPerc + weekXpPerc) / 2);

    if (document.getElementById('weeklyChalText')) document.getElementById('weeklyChalText').innerText = `${weekChal}/3`;
    if (document.getElementById('weeklyXpText')) document.getElementById('weeklyXpText').innerText = `${weekXp}/400`;
    if (document.getElementById('weeklyPercentText')) document.getElementById('weeklyPercentText').innerText = `${weekTotalPerc}%`;
    if (document.getElementById('weeklyChalBar')) document.getElementById('weeklyChalBar').style.width = `${weekChalPerc}%`;
    if (document.getElementById('weeklyXpBar')) document.getElementById('weeklyXpBar').style.width = `${weekXpPerc}%`;

    const weeklyRing = document.getElementById('weeklyProgressRing');
    if (weeklyRing) {
      weeklyRing.style.background = `conic-gradient(#009bb4 0%, #009bb4 ${weekTotalPerc}%, #cbd5e1 ${weekTotalPerc}%, #cbd5e1 100%)`;
    }
  };

  const claimReward = (btn, xpReward) => {
    const id = btn.getAttribute('data-id');
    const type = btn.getAttribute('data-type');
    const card = btn.closest('.challenge-card');

    let maxVal = btn.getAttribute('data-max');
    if (id === 'week2') maxVal = 20000;

    if (localStorage.getItem(`challenge_completed_${id}`) === 'true') return;

    localStorage.setItem(`challenge_completed_${id}`, 'true');
    setCardCompleted(card, maxVal);

    if (type === 'daily') {
      let todayChal = parseInt(localStorage.getItem('todayChallenges')) || 0;
      let todayXp = parseInt(localStorage.getItem('todayXP')) || 0;
      localStorage.setItem('todayChallenges', Math.min(todayChal + 1, 3));
      localStorage.setItem('todayXP', Math.min(todayXp + parseInt(xpReward), 90));

      // --- LOGIKA HUBUNGAN DAILY KE WEEKLY ---
      let trackedDaily = parseInt(localStorage.getItem('dailyQuestsCompletedThisWeek')) || 0;
      localStorage.setItem('dailyQuestsCompletedThisWeek', trackedDaily + 1);

      if (id === 'walk') {
        let trackedSteps = parseInt(localStorage.getItem('weeklyStepsTracker')) || 0;
        localStorage.setItem('weeklyStepsTracker', trackedSteps + 3500); // 30 mins walk ≈ 3500 steps
      }

      if (id === 'squats') {
        let trackedReps = parseInt(localStorage.getItem('weeklyRepsTracker')) || 0;
        localStorage.setItem('weeklyRepsTracker', trackedReps + 10); // 10 squats = 10 reps
      }

    } else if (type === 'weekly') {
      let weekChal = parseInt(localStorage.getItem('weeklyChallenges')) || 0;
      let weekXp = parseInt(localStorage.getItem('weeklyXP')) || 0;
      localStorage.setItem('weeklyChallenges', Math.min(weekChal + 1, 3));
      localStorage.setItem('weeklyXP', Math.min(weekXp + parseInt(xpReward), 400));
    }

    let totalChallenges = parseInt(localStorage.getItem('totalChallengesCompleted')) || 0;
    localStorage.setItem('totalChallengesCompleted', totalChallenges + 1);

    let currentXP = parseInt(localStorage.getItem('userXP'));
    let currentLevel = parseInt(localStorage.getItem('userLevel'));
    let totalXP = parseInt(localStorage.getItem('totalXP'));

    currentXP += parseInt(xpReward);
    totalXP += parseInt(xpReward);
    let xpNeeded = getXpNeeded(currentLevel);

    while (currentXP >= xpNeeded) {
      currentXP -= xpNeeded;
      currentLevel++;
      xpNeeded = getXpNeeded(currentLevel);
    }

    localStorage.setItem('userXP', currentXP);
    localStorage.setItem('userLevel', currentLevel);
    localStorage.setItem('totalXP', totalXP);

    let today = new Date().toDateString();
    let lastWorkout = localStorage.getItem('lastWorkoutDate');
    if (lastWorkout !== today) {
      let streak = parseInt(localStorage.getItem('userStreak'));
      localStorage.setItem('userStreak', streak + 1);
      localStorage.setItem('lastWorkoutDate', today);
    }

    updateStatsUI();
    updateAutoChallenges(); 
  };

  const exerciseBtns = document.querySelectorAll('.exercise-btn');
  let isTimerRunning = false;

  exerciseBtns.forEach(btn => {
    btn.addEventListener('click', function () {
      let state = this.getAttribute('data-state');
      let xpReward = this.getAttribute('data-xp');

      // Cegah klik untuk quest yang sedang auto-track
      if (state === 'locked') {
        alert("This challenge tracks your progress automatically! Keep completing Daily Challenges/Workouts to unlock it.");
        return;
      }

      if (state === 'claim') {
        claimReward(this, xpReward);
        return;
      }

      if (state === 'running' || state === 'done') return;

      if (isTimerRunning) {
        alert("You can only complete one challenge at a time! Finish or wait for your active challenge to wrap up.");
        return;
      }

      isTimerRunning = true;
      this.setAttribute('data-state', 'running');
      let duration = parseInt(this.getAttribute('data-duration'));

      let timer = setInterval(() => {
        let minutes = Math.floor(duration / 60);
        let seconds = duration % 60;

        this.innerText = `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;

        if (duration <= 0) {
          clearInterval(timer);
          isTimerRunning = false;
          this.setAttribute('data-state', 'claim');
          this.innerHTML = '<i class="fa-solid fa-clipboard-check"></i> Claim';
          this.style.backgroundColor = "#4CAF50";
        }
        duration--;
      }, 1000);
    });
  });

  initUserData();
  updateStatsUI();
  loadCompletedChallenges();
  updateAutoChallenges();
});