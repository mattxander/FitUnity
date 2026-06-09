document.addEventListener("DOMContentLoaded", () => {
  const rulerTrack = document.getElementById("rulerTrack");
  const weightInput = document.getElementById("selectedWeight");
  const rulerWindow = document.getElementById("rulerWindow");

  const minWeight = 40;
  const maxWeight = 120;
  const initialWeight = 67; 

  // generate garis dan angka
  for (let i = minWeight; i <= maxWeight; i++) {
    const majorTick = document.createElement("div");
    majorTick.classList.add("tick", "major");
    majorTick.dataset.value = i;
    
    const valueLabel = document.createElement("div");
    valueLabel.classList.add("tick-value");
    valueLabel.innerText = i;
    
    majorTick.appendChild(valueLabel);
    rulerTrack.appendChild(majorTick);

    if (i < maxWeight) {
      for (let j = 1; j <= 4; j++) {
        const minorTick = document.createElement("div");
        minorTick.classList.add("tick", "minor");
        rulerTrack.appendChild(minorTick);
      }
    }
  }

  // posisiin angka ke tengah
  const centerOnValue = (value, smooth = false) => {
    const targetTick = document.querySelector(`.tick.major[data-value="${value}"]`);
    if (targetTick) {
      const centerPosition = targetTick.offsetLeft - (rulerWindow.clientWidth / 2) + (targetTick.clientWidth / 2);
      rulerWindow.scrollTo({
        left: centerPosition,
        behavior: smooth ? "smooth" : "auto"
      });
    }
  };

  setTimeout(() => centerOnValue(initialWeight), 50);

  // snap
  const snapToNearest = () => {
    const windowCenter = rulerWindow.scrollLeft + (rulerWindow.clientWidth / 2);
    let closestTick = null;
    let minDistance = Infinity;

    document.querySelectorAll(".tick.major").forEach(tick => {
      const tickCenter = tick.offsetLeft + (tick.clientWidth / 2);
      const distance = Math.abs(windowCenter - tickCenter);
      
      if (distance < minDistance) {
        minDistance = distance;
        closestTick = tick;
      }
    });

    if (closestTick) {
      const selectedValue = closestTick.dataset.value;
      weightInput.value = selectedValue;
      centerOnValue(selectedValue, true);
    }
  };

  // drag to scroll
  let isDragging = false;
  let startX;
  let scrollLeft;

  rulerWindow.addEventListener('mousedown', (e) => {
    isDragging = true;
    rulerWindow.style.cursor = 'grabbing';
    startX = e.pageX - rulerWindow.offsetLeft;
    scrollLeft = rulerWindow.scrollLeft;
  });

  rulerWindow.addEventListener('mouseleave', () => {
    if (!isDragging) return;
    isDragging = false;
    rulerWindow.style.cursor = 'grab';
    snapToNearest(); // Langsung kunci saat kursor keluar area
  });

  rulerWindow.addEventListener('mouseup', () => {
    if (!isDragging) return;
    isDragging = false;
    rulerWindow.style.cursor = 'grab';
    snapToNearest(); // Langsung kunci saat klik dilepas
  });

  rulerWindow.addEventListener('mousemove', (e) => {
    if (!isDragging) return;
    e.preventDefault();
    const x = e.pageX - rulerWindow.offsetLeft;
    const walk = x - startX; // Rasio gerakan 1:1 dengan mouse
    rulerWindow.scrollLeft = scrollLeft - walk;
  });

  // scroll
  let scrollTimeout;
  rulerWindow.addEventListener("scroll", () => {
    if (isDragging) return; // Abaikan scroll otomatis kalau user sedang klik-tahan (drag)

    window.clearTimeout(scrollTimeout);
    scrollTimeout = setTimeout(() => {
      snapToNearest();
    }, 150);
  });

  const weightForm = document.getElementById("weightForm");
  weightForm.addEventListener("submit", (e) => {
    e.preventDefault();
    weightForm.addEventListener("submit", (e) => {
  e.preventDefault();
  
  // Ambil nilai yang dipilih dari input ruler
  const finalWeight = weightInput.value;
  
  // Simpan ke localStorage
  localStorage.setItem("profile_weight", finalWeight + " Kg");
  
  window.location.href = "setup-height.html"; 
});
  });
});