document.addEventListener("DOMContentLoaded", () => {
  const fuAlert = document.getElementById("fualert");
  const fuModal = document.getElementById("fumodal");

  const closeBtn = document.getElementById("closeBtn");
  if (closeBtn) {
    closeBtn.addEventListener("click", () => {
      window.history.back();
    });
  }

  const offerCards = document.querySelectorAll('.card');

  offerCards.forEach(card => {
    card.addEventListener('click', async () => {
      // ambil nilai koin dari atribut data-coin
      const coinValue = parseInt(card.getAttribute('data-coin'));
      
      // Jika tidak ada nilai koin, batalkan
      if (isNaN(coinValue)) return;

      // Pop-up Konfirmasi Custom Component (Menunggu input user)
      const confirmPurchase = await fuModal.confirm(`Buy this package and add ${coinValue} coins to your account?`);
      
      if (confirmPurchase) {
        // cek saldo koin saat ini (default 0 jika belum ada)
        let currentCoins = parseInt(localStorage.getItem('profile_coins')) || 0;
        
        // tambahin koin ke saldo
        currentCoins += coinValue;
        
        // simpan saldo baru
        localStorage.setItem('profile_coins', currentCoins);
        
        // notifikasi sukses
        fuAlert.success(`Success! Your coin balance is now: ${currentCoins}`);
      }
    });
  });

});