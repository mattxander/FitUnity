document.addEventListener("DOMContentLoaded", () => {
  const fuAlert = document.getElementById("fualert");
  const fuModal = document.getElementById("fumodal");

  const closeBtn = document.getElementById("closeBtn");
  if (closeBtn) {
    closeBtn.addEventListener("click", () => {
      window.history.back();
    });
  }

  const buyButtons = document.querySelectorAll(".buy-plan");
  const freeButton = document.querySelector(".free-card .btn-plan");

  const getOwnedPlans = () => {
    const owned = localStorage.getItem("fitunity_owned_plans");
    return owned ? JSON.parse(owned) : []; 
  };

  const getActivePlan = () => {
    return localStorage.getItem("fitunity_active_plan");
  };

  const updateUI = () => {
    const ownedPlans = getOwnedPlans();
    const activePlan = getActivePlan();

    buyButtons.forEach(btn => {
      const planType = btn.getAttribute("data-plan");
      
      if (planType === activePlan) {
        btn.textContent = "Your current plan";
        btn.classList.add("current-plan");
        btn.disabled = true;
        btn.style.cursor = "not-allowed";
        btn.style.opacity = "1";
      } else if (ownedPlans.includes(planType)) {
        btn.textContent = "Switch plan";
        btn.classList.remove("current-plan");
        btn.disabled = false;
        btn.style.cursor = "pointer";
        btn.style.opacity = "1";
      } else {
        btn.textContent = "Buy plan";
        btn.classList.remove("current-plan");
        btn.disabled = false;
        btn.style.cursor = "pointer";
        btn.style.opacity = "1";
      }
    });

    if (freeButton) {
      if (activePlan) {
        freeButton.textContent = "Plan Ended";
        freeButton.classList.remove("current-plan");
        freeButton.style.opacity = "0.5";
      } else {
        freeButton.textContent = "Your current plan";
        freeButton.classList.add("current-plan");
        freeButton.style.opacity = "1";
      }
    }
  };

  updateUI();

  buyButtons.forEach(button => {
    button.addEventListener("click", async (e) => {
      const planType = e.target.getAttribute("data-plan");
      const planName = planType === "premium" ? "Premium" : "Basic";
      
      const ownedPlans = getOwnedPlans();
      
      if (!ownedPlans.includes(planType)) {
        const confirmBuy = await fuModal.confirm(`Are you sure you want to buy the ${planName} plan?`);
        
        if (confirmBuy) {
          ownedPlans.push(planType);
          localStorage.setItem("fitunity_owned_plans", JSON.stringify(ownedPlans));
          localStorage.setItem("fitunity_active_plan", planType);
          localStorage.setItem("fitunity_subscription", planType); 
          localStorage.setItem("isPremiumUser", "true"); 
          
          fuAlert.success(`Success! You have bought and equipped the ${planName} plan.`);
          updateUI();
        }
      } 
      else {
        const confirmSwitch = await fuModal.confirm(`You already own this. Do you want to switch your active plan to ${planName}?`);
        
        if (confirmSwitch) {
          localStorage.setItem("fitunity_active_plan", planType);
          localStorage.setItem("fitunity_subscription", planType); 
          
          fuAlert.success(`Success! You switched to the ${planName} plan.`);
          updateUI();
        }
      }
    });
  });
});