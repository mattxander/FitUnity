document.addEventListener("DOMContentLoaded", () => {
  const closeBtn = document.getElementById("closeBtn");

  closeBtn.addEventListener("click", () => {
    //balik ke page sblmnya
    window.history.back();
    
  });
});