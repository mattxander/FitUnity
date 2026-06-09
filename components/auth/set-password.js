document.addEventListener('DOMContentLoaded', () => {
  const setPasswordForm = document.getElementById('setPasswordForm');
  const newPassword = document.getElementById('newPassword');
  const confirmPassword = document.getElementById('confirmPassword');
  const toast = document.getElementById('fualert');

  // --- 1. Fixed Password Visibility Toggle Logic ---
  // Use querySelectorAll to get BOTH toggle buttons
// --- 1. Fixed Password Visibility Toggle Logic ---
  const toggleButtons = document.querySelectorAll('.toggle-password');

  // Store the two different SVGs
  const eyeClosedSVG = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"></path><line x1="1" y1="1" x2="23" y2="23"></line></svg>`;
  const eyeOpenSVG = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle></svg>`;

  toggleButtons.forEach(btn => {
    btn.addEventListener('click', function() {
      const inputField = this.previousElementSibling;
      
      if (inputField) {
        // Check if it is currently hidden
        const isPassword = inputField.getAttribute('type') === 'password';
        
        // Toggle the input type
        inputField.setAttribute('type', isPassword ? 'text' : 'password');
        
        // NEW: Swap the SVG picture inside the button
        this.innerHTML = isPassword ? eyeOpenSVG : eyeClosedSVG;
        
        this.classList.toggle('visible');
      }
    });
  });

  // --- 2. Form Submission Handling ---
  if (setPasswordForm) {
    setPasswordForm.addEventListener('submit', (event) => {
      event.preventDefault();
      
      if (newPassword.value.length < 8) {
        toast.show("Password baru minimal harus terdiri dari 8 karakter!");
        newPassword.focus();
        return;
      }

      if (newPassword.value !== confirmPassword.value) {
        toast.show("Konfirmasi password tidak cocok! Pastikan kedua kolom berisi password yang sama.");
        confirmPassword.focus();
        return;
      }

      // Show the success toast
      toast.success("Password Anda berhasil diperbarui!");
      
      // FIX: Wait 2.5 seconds BEFORE redirecting so the user actually sees the toast!
      setTimeout(() => {
        window.location.href = 'login.html';
      }, 2500); 
    });
  }
});