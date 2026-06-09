document.addEventListener('DOMContentLoaded', () => {
  // --- Password Visibility Toggle Logic ---
  const passwordInput = document.getElementById('password');
  const togglePasswordBtn = document.querySelector('.toggle-password');
  const toast = document.getElementById('fualert');

  if (togglePasswordBtn && passwordInput) {
    togglePasswordBtn.addEventListener('click', function () {
      const isPassword = passwordInput.getAttribute('type') === 'password';
      passwordInput.setAttribute('type', isPassword ? 'text' : 'password');
      this.classList.toggle('visible');
    });
  }

  const phoneInput = document.getElementById('mobileNumber'); //ADD THIS
  phoneInput.addEventListener('input', () => {
    phoneInput.setCustomValidity('');
  });
  
  const signupForm = document.querySelector('.signup-form');
    if (signupForm) {
      signupForm.addEventListener('submit', (event) => {
        event.preventDefault();

        // 1. Ambil nilai dari input
        const firstName = document.getElementById('firstName').value;
        const lastName = document.getElementById('lastName').value;
        const email = document.getElementById('email').value; // TAMBAHKAN INI
        const phone = phoneInput.value.trim(); //ADD THIS

        // 2. Validasi nomor telepon (hanya angka, tidak boleh kosong)
        phoneInput.setCustomValidity('');
        if (!phone) {
        phoneInput.setCustomValidity("Mobile number can't be empty.");
        phoneInput.reportValidity();
        return;
      }
      if (isNaN(phone)) {
        phoneInput.setCustomValidity('Please only use numbers for mobile number.');
        phoneInput.reportValidity();
        return;
      }
        phoneInput.setCustomValidity('');

        // 3. Simpan ke localStorage
        localStorage.setItem('profile_firstName', firstName);
        localStorage.setItem('profile_lastName', lastName);
        localStorage.setItem('profile_fullName', `${firstName} ${lastName}`);
        localStorage.setItem('profile_email', email); // TAMBAHKAN INI
        localStorage.setItem('profile_phone', phone); // ADD THIS

        // 4. Pindah halaman
        window.location.href = 'setup/setup-profile.html';
      });
  }
});