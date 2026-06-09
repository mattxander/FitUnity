document.addEventListener("DOMContentLoaded", () => {
  
  const closeBtn = document.getElementById("closeBtn");
  if (closeBtn) {
    closeBtn.addEventListener("click", () => {
      window.history.back();
    });
  }

  const playBtns = document.querySelectorAll(".btn-play");
  
  playBtns.forEach(btn => {
    btn.addEventListener("click", function() {
      const workoutItem = this.closest(".workout-item");
      const workoutName = workoutItem.querySelector(".workout-name").innerText;
      
      window.location.href = `workout-details.html?workout=${encodeURIComponent(workoutName)}`;
      
    });
  });

});