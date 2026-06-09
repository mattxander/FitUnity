document.addEventListener("DOMContentLoaded", () => {
  const fuAlert = document.getElementById("fualert");
  const fuModal = document.getElementById("fumodal");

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

  const updateCoinDisplay = () => {
    const coinDisplay = document.querySelector(".coin-amount");
    if (coinDisplay) {
      const totalCoins = parseInt(localStorage.getItem('profile_coins')) || 0;
      coinDisplay.innerText = totalCoins;
    }
  };
  updateCoinDisplay(); 

  const getBoostStorageKey = (itemName) => {
    const name = itemName.toLowerCase();
    if (name.includes("1 day")) return "fitunity_boost_xp1";
    if (name.includes("3 day")) return "fitunity_boost_xp3";
    if (name.includes("5 day")) return "fitunity_boost_xp5";
    if (name.includes("shield")) return "fitunity_shield_active";
    if (name.includes("reroll")) return "fitunity_reroll_active";
    if (name.includes("whey")) return "fitunity_discount_whey";
    if (name.includes("creatine") || name.includes("crea")) return "fitunity_discount_creatine";
    return null;
  };

  const getBoostDuration = (itemName) => {
    const name = itemName.toLowerCase();
    if (name.includes("1 day")) return 24 * 60 * 60 * 1000;
    if (name.includes("3 day")) return 3 * 24 * 60 * 60 * 1000;
    if (name.includes("5 day")) return 5 * 24 * 60 * 60 * 1000;
    if (name.includes("discount")) return 7 * 24 * 60 * 60 * 1000; // 7 days for discount active countdown
    return 24 * 60 * 60 * 1000;
  };

  const shopItems = document.querySelectorAll(".shop-item");

  const updateItemsUI = () => {
    const currentSub = localStorage.getItem("fitunity_subscription");
    const ownedItems = JSON.parse(localStorage.getItem("fitunity_owned_items")) || [];
    const equippedAvatar = localStorage.getItem("equipped_avatar");
    const equippedFrame = localStorage.getItem("equipped_frame");
    const now = Date.now();

    shopItems.forEach(item => {
      const priceElement = item.querySelector(".item-price");
      const titleElement = item.querySelector(".item-title");
      const imgElement = item.querySelector("img"); 
      
      if (!priceElement || !titleElement) return;

      const itemName = titleElement.innerText.trim();
      const sectionParent = item.closest(".shop-section");
      const sectionTitle = sectionParent ? sectionParent.querySelector("h3").innerText.toLowerCase().trim() : "";
      
      let imgSrc = imgElement ? imgElement.getAttribute("src") : null;
      if (imgSrc && imgSrc.includes("/")) {
        const parts = imgSrc.split("/");
        imgSrc = parts[parts.length - 1];
      }

      if (priceElement.classList.contains("tag-premium") && !priceElement.hasAttribute("data-is-premium")) {
        priceElement.setAttribute("data-is-premium", "true");
        priceElement.setAttribute("data-original-text", priceElement.innerText.toLowerCase()); 
      }
      const isPremiumItem = priceElement.getAttribute("data-is-premium") === "true";

      if (sectionTitle === "boost" || sectionTitle === "discount") {
        const storageKey = getBoostStorageKey(itemName);
        const expiryTime = parseInt(localStorage.getItem(storageKey)) || 0;

        if (expiryTime > now) {
          const timeLeft = expiryTime - now;
          const d = Math.floor(timeLeft / (1000 * 60 * 60 * 24));
          const h = Math.floor((timeLeft % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
          const m = Math.floor((timeLeft % (1000 * 60 * 60)) / (1000 * 60));
          const s = Math.floor((timeLeft % (1000 * 60)) / 1000);
          
          let timeString = `${h}h ${m}m`;
          if (d > 0) timeString = `${d}d ${h}h`;
          if (d === 0 && h === 0) timeString = `${m}m ${s}s`;

          priceElement.setAttribute("data-state", "active");
          priceElement.innerHTML = `<i class="fa-solid fa-circle-check"></i> Active (${timeString})`;
          item.setAttribute("data-card-active", "true");
          return;
        } else {
          item.removeAttribute("data-card-active");
          priceElement.setAttribute("data-state", "lock");
        }
      }

      if (sectionTitle === "avatar" || sectionTitle === "frame") {
        let isCurrentEquipped = false;
        
        if (sectionTitle === "avatar" && equippedAvatar && imgSrc && equippedAvatar.includes(imgSrc)) {
          isCurrentEquipped = true;
        } else if (sectionTitle === "frame" && equippedFrame && imgSrc && equippedFrame.includes(imgSrc)) {
          isCurrentEquipped = true;
        }

        if (isCurrentEquipped) {
          priceElement.setAttribute("data-state", "equipped");
          priceElement.innerHTML = '<i class="fa-solid fa-circle-check"></i> Equipped';
          item.setAttribute("data-card-active", "true");
          return; 
        } else {
          item.removeAttribute("data-card-active");
        }

        let isUnlocked = ownedItems.includes(itemName);
        if (isPremiumItem) {
          const tagText = priceElement.innerText.toLowerCase();
          if (currentSub === "premium") isUnlocked = true;
          if (currentSub === "basic" && (tagText.includes("subscription") || priceElement.getAttribute("data-state") === "owned")) {
            isUnlocked = true;
          }
        }

        if (isUnlocked) {
          priceElement.setAttribute("data-state", "owned");
          priceElement.innerHTML = 'Equip'; 
          return;
        }
      }

      if (!isPremiumItem) {
        priceElement.setAttribute("data-state", "lock");
        if (!priceElement.hasAttribute("data-price-value")) {
          const rawNum = priceElement.innerText.replace(/[^0-9]/g, '');
          priceElement.setAttribute("data-price-value", rawNum || "500");
        }
        const priceVal = priceElement.getAttribute("data-price-value");
        priceElement.innerHTML = `<i class="fa-solid fa-coins coin-small"></i> ${priceVal}`;
      } else {
        priceElement.setAttribute("data-state", "premium-lock");
      }
    });
  };

  updateItemsUI();
  setInterval(updateItemsUI, 1000);

  shopItems.forEach(item => {
    const priceElement = item.querySelector(".item-price");
    const titleElement = item.querySelector(".item-title");
    const imgElement = item.querySelector("img");
    
    if (!priceElement || !titleElement) return;

    const itemName = titleElement.innerText.trim();
    const sectionParent = item.closest(".shop-section");
    const sectionTitle = sectionParent ? sectionParent.querySelector("h3").innerText.toLowerCase().trim() : "";

    priceElement.addEventListener("click", async () => {
      const state = priceElement.getAttribute("data-state");
      if (state === "equipped" || state === "active") return;

      const currentSub = localStorage.getItem("fitunity_subscription");
      let ownedItems = JSON.parse(localStorage.getItem("fitunity_owned_items")) || [];
      const isPremiumItem = priceElement.getAttribute("data-is-premium") === "true";
      
      let isUnlocked = ownedItems.includes(itemName);
      if (isPremiumItem) {
        if (currentSub === "premium") isUnlocked = true;
        if (currentSub === "basic" && !titleElement.closest('.shop-item').querySelector('.item-price').innerText.toLowerCase().includes("premium")) {
          isUnlocked = true;
        }
      }

      if (isUnlocked && (sectionTitle === "avatar" || sectionTitle === "frame")) {
        if (sectionTitle === "avatar" && imgElement) {
          localStorage.setItem("equipped_avatar", imgElement.src);
        } else if (sectionTitle === "frame" && imgElement) {
          localStorage.setItem("equipped_frame", imgElement.src);
        }
        fuAlert.success(`Awesome! ${itemName} is now equipped.`);
        updateItemsUI();
        return;
      }

      if (isPremiumItem && !isUnlocked) {
        const originalText = priceElement.getAttribute("data-original-text") || priceElement.innerText.toLowerCase();
        
        if (originalText.includes("premium")) {
          fuAlert.neutral(`This asset requires an active Premium Tier subscription.`);
        } else {
          fuAlert.neutral(`This asset requires a Basic or Premium subscription.`);
        }
        return;
      }

      let currentCoins = parseInt(localStorage.getItem("profile_coins")) || 0;
      const price = parseInt(priceElement.getAttribute("data-price-value") || "0");

      if (currentCoins >= price) {
        const confirmBuy = await fuModal.confirm(`Do you want to buy ${itemName} for ${price} coins?`);
        
        if (confirmBuy) {
          currentCoins -= price;
          localStorage.setItem("profile_coins", currentCoins);
          updateCoinDisplay();

          if (sectionTitle === "boost" || sectionTitle === "discount") {
            const duration = getBoostDuration(itemName);
            const storageKey = getBoostStorageKey(itemName);
            const currentExpiry = parseInt(localStorage.getItem(storageKey)) || Date.now();
            const newExpiry = Math.max(currentExpiry, Date.now()) + duration;
            
            localStorage.setItem(storageKey, newExpiry);
            fuAlert.success(`Success! ${itemName} has been activated!`);
          } else {
            ownedItems.push(itemName);
            localStorage.setItem("fitunity_owned_items", JSON.stringify(ownedItems));
            fuAlert.success(`Success! You bought ${itemName}. Click it again to equip!`);
          }
          updateItemsUI();
        }
      } else {
        fuAlert.neutral(`Not enough coins! You need ${price - currentCoins} more coins.`);
      }
    });
  });
});