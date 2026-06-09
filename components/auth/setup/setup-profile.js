document.addEventListener('DOMContentLoaded', () => {
  const profileForm = document.getElementById('profileForm');
  const genderCards = document.querySelectorAll('.gender-card');
  const selectedGenderInput = document.getElementById('selectedGender');

  // milih gender
  genderCards.forEach(card => {
    card.addEventListener('click', () => {
      genderCards.forEach(c => c.classList.remove('selected'));
      card.classList.add('selected');
      
      const genderValue = card.getAttribute('data-gender');
      selectedGenderInput.value = genderValue;
      
      // Simpan gender ke localStorage saat dipilih
      localStorage.setItem('profile_gender', genderValue);
    });
  });

  // submit form
  if (profileForm) {
    profileForm.addEventListener('submit', (event) => {
      event.preventDefault();

      if (!selectedGenderInput.value) {
        const customAlert = document.querySelector('fu-alert');
        if (customAlert) {
          customAlert.show('Please select your gender!'); // Memanggil alert warna merah
        } else {
          alert('Please select your gender!'); // Fallback jika tag HTML lupa dipasang
        }
        return;
      }

      // ambil nilai dari input
      const username = document.getElementById('username').value;
      const month = document.getElementById('dobMonth').value;
      const day = document.getElementById('dobDay').value;
      const year = document.getElementById('dobYear').value;

      // simpan username
      localStorage.setItem('profile_username', username);

      // Simpan DOB dalam format yang mudah dibaca (misal: 12-12-2007)
      const formattedDOB = `${day.padStart(2, '0')}-${month.padStart(2, '0')}-${year}`;
      localStorage.setItem('profile_dob', formattedDOB);

      console.log('Profile saved to localStorage.');

      // pindah ke next step
      window.location.href = 'setup-weight.html';
    });
  }
});