document.addEventListener('DOMContentLoaded', () => {
  const inputs = document.querySelectorAll('.otp-input');

  inputs.forEach((input, index) => {
    // 1. Pindah ke kotak berikutnya saat mengetik
    input.addEventListener('input', (e) => {
      if (e.target.value.length > 0 && index < inputs.length - 1) {
        inputs[index + 1].focus();
      }
    });

    // 2. Kembali ke kotak sebelumnya saat menghapus (Backspace)
    input.addEventListener('keydown', (e) => {
      if (e.key === 'Backspace' && e.target.value.length === 0 && index > 0) {
        inputs[index - 1].focus();
      }
    });
  });
  
  // Mencegah input selain angka
  inputs.forEach(input => {
    input.addEventListener('keypress', (e) => {
      if (!/[0-9]/.test(e.key)) {
        e.preventDefault();
      }
    });
  });

  const form = document.getElementById("verificationForm");
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    // const finalHeight = heightInput.value;
    // localStorage.setItem("fitUnity_userHeight", finalHeight);
    window.location.href = "set-password.html"; 
  });
});