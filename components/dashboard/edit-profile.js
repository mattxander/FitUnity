document.addEventListener("DOMContentLoaded", () => {
  
  const inputFields = [
    "username",
    "fullName",
    "email",
    "dob",       
    "gender",
    "height",
    "weight",
    "bio"
  ];

  //narik data dari signup
  const loadInitialData = () => {
    if (!localStorage.getItem('profile_initialized')) {
      const firstName = localStorage.getItem('profile_firstName');
      const lastName = localStorage.getItem('profile_lastName');
      const savedEmail = localStorage.getItem('profile_email');
      const emailInput = document.getElementById('email');

      if (firstName || lastName) {
        const fullNameInput = document.getElementById('fullName');
        if (fullNameInput) fullNameInput.value = `${firstName || ''} ${lastName || ''}`.trim();
        
        localStorage.setItem('profile_fullName', fullNameInput.value);
      }

      if (emailInput && savedEmail) {
      emailInput.value = savedEmail;
      localStorage.setItem('profile_email', savedEmail);
      }
      
      localStorage.setItem('profile_initialized', 'true');
    }
  };

  loadInitialData();

  inputFields.forEach((fieldId) => {
    const inputElement = document.getElementById(fieldId);
    
    if (inputElement) {
      const savedData = localStorage.getItem(`profile_${fieldId}`);
      if (savedData !== null) {
        inputElement.value = savedData;
      }

      inputElement.addEventListener("input", (event) => {
        localStorage.setItem(`profile_${fieldId}`, event.target.value);
      });
    }
  });

  const closeBtn = document.getElementById("closeBtn");
  if (closeBtn) {
    closeBtn.addEventListener("click", () => {
      window.history.back();
    });
  }
});