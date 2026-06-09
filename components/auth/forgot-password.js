    document.addEventListener('DOMContentLoaded', () => {
      const forgotForm = document.getElementById('forgotForm');
      const emailInput = document.getElementById('recoveryEmail');

      if (forgotForm && emailInput) {
        forgotForm.addEventListener('submit', (event) => {
          // stop reload
          event.preventDefault(); 

          //cek input email kosong
          if (!emailInput.value.trim()) {
            alert('Please enter your email first!');
            emailInput.focus();
            return;
          }

          //cek format email
          if (!emailInput.checkValidity()) {
            alert('The email format you entered is invalid!');
            emailInput.focus();
            return;
          }
          
          console.log('Validation successful! Redirecting...');
          
          window.location.href = 'verification.html';
        });
      }
    });