document.addEventListener("DOMContentLoaded", () => {
  const rulerTrack = document.getElementById("rulerTrack");
  const heightInput = document.getElementById("selectedHeight");
  const rulerWindow = document.getElementById("rulerWindow");

  // rentang tinggi badan (dalam cm)
  const minHeight = 100;
  const maxHeight = 250;
  const initialHeight = 174; // Sesuai desain

  // generate garis dan angka
  for (let i = minHeight; i <= maxHeight; i++) {
    // Wrapper untuk setiap baris agar mempermudah posisi angka
    const tickWrapper = document.createElement("div");
    tickWrapper.classList.add("tick-wrapper", "major-wrapper");
    tickWrapper.dataset.value = i;

    const majorTick = document.createElement("div");
    majorTick.classList.add("tick", "major");
    
    const valueLabel = document.createElement("div");
    valueLabel.classList.add("tick-value");
    valueLabel.innerText = i;
    
    tickWrapper.appendChild(majorTick);
    tickWrapper.appendChild(valueLabel);
    rulerTrack.appendChild(tickWrapper);

    // minor ticks (garis kecil) di antara angka
    if (i < maxHeight) {
      for (let j = 1; j <= 4; j++) {
        const minorWrapper = document.createElement("div");
        minorWrapper.classList.add("tick-wrapper");
        
        const minorTick = document.createElement("div");
        minorTick.classList.add("tick", "minor");
        
        minorWrapper.appendChild(minorTick);
        rulerTrack.appendChild(minorWrapper);
      }
    }
  }

  // fungsi untuk memposisikan angka ke tengah secara vertikal
  const centerOnValue = (value, smooth = false) => {
    const targetWrapper = document.querySelector(`.major-wrapper[data-value="${value}"]`);
    if (targetWrapper) {
      // Perhitungan Y (Top)
      const centerPosition = targetWrapper.offsetTop - (rulerWindow.clientHeight / 2) + (targetWrapper.clientHeight / 2);
      rulerWindow.scrollTo({
        top: centerPosition,
        behavior: smooth ? "smooth" : "auto"
      });
    }
  };

  setTimeout(() => centerOnValue(initialHeight), 50);

  // snap
  const snapToNearest = () => {
    const windowCenterY = rulerWindow.scrollTop + (rulerWindow.clientHeight / 2);
    let closestWrapper = null;
    let minDistance = Infinity;

    document.querySelectorAll(".major-wrapper").forEach(wrapper => {
      const wrapperCenterY = wrapper.offsetTop + (wrapper.clientHeight / 2);
      const distance = Math.abs(windowCenterY - wrapperCenterY);
      
      if (distance < minDistance) {
        minDistance = distance;
        closestWrapper = wrapper;
      }
    });

    if (closestWrapper) {
      const selectedValue = closestWrapper.dataset.value;
      heightInput.value = selectedValue;
      centerOnValue(selectedValue, true);
    }
  };

  // drag to scroll
  let isDragging = false;
  let startY;
  let scrollTop;

  rulerWindow.addEventListener('mousedown', (e) => {
    isDragging = true;
    rulerWindow.style.cursor = 'grabbing';
    startY = e.pageY - rulerWindow.offsetTop;
    scrollTop = rulerWindow.scrollTop;
  });

  rulerWindow.addEventListener('mouseleave', () => {
    if (!isDragging) return;
    isDragging = false;
    rulerWindow.style.cursor = 'grab';
    snapToNearest(); 
  });

  rulerWindow.addEventListener('mouseup', () => {
    if (!isDragging) return;
    isDragging = false;
    rulerWindow.style.cursor = 'grab';
    snapToNearest(); 
  });

  rulerWindow.addEventListener('mousemove', (e) => {
    if (!isDragging) return;
    e.preventDefault();
    const y = e.pageY - rulerWindow.offsetTop;
    const walk = y - startY; 
    rulerWindow.scrollTop = scrollTop - walk;
  });

  // scroll
  let scrollTimeout;
  rulerWindow.addEventListener("scroll", () => {
    if (isDragging) return;

    window.clearTimeout(scrollTimeout);
    scrollTimeout = setTimeout(() => {
      snapToNearest();
    }, 150);
  });

  const heightForm = document.getElementById("heightForm");
  heightForm.addEventListener("submit", (e) => {
    e.preventDefault();
// ... di dalam event listener submit
heightForm.addEventListener("submit", (e) => {
  e.preventDefault();
  
  // Ambil nilai yang dipilih
  const finalHeight = heightInput.value;
  
  // Simpan ke localStorage
  localStorage.setItem("profile_height", finalHeight + " cm");
  
  window.location.href = "../../dashboard/home.html"; 
});
  });
});