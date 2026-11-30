// Mobile navigation toggle (all pages)
(function () {
  var toggle = document.getElementById('menu-toggle');
  var nav = document.getElementById('nav-wrap');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }
})();

// Contact form validation (only runs on ContactUs.html)
var contactForm = document.getElementById('contactForm');
if (contactForm) {
  contactForm.addEventListener('submit', function (event) {
    event.preventDefault();
    clearErrors(contactForm);

    var nameInput = document.getElementById('name');
    if (nameInput.value.trim() === '') {
      displayError(nameInput, 'Please enter your name');
      return;
    }

    var phoneInput = document.getElementById('phone');
    if (!validatePhoneNumber(phoneInput.value.trim())) {
      displayError(phoneInput, 'Please enter a valid phone number');
      return;
    }

    var emailInput = contactForm.querySelector('#email');
    if (!validateEmail(emailInput.value.trim())) {
      displayError(emailInput, 'Please enter a valid email address');
      return;
    }

    var messageInput = document.getElementById('message');
    if (messageInput.value.trim() === '') {
      displayError(messageInput, 'Please enter a message');
      return;
    }

    var emailCheckbox = document.getElementById('contactMethodEmail');
    var phoneCheckbox = document.getElementById('contactMethodPhone');
    if (!emailCheckbox.checked && !phoneCheckbox.checked) {
      alert('Please choose at least one preferred contact method');
      return;
    }

    // Replace with real submission logic
    alert('Form submitted successfully!');
    this.reset();
  });
}

function clearErrors(form) {
  form.querySelectorAll('.error').forEach(function (el) { el.remove(); });
}

function displayError(inputElement, errorMessage) {
  var errorElement = document.createElement('span');
  errorElement.className = 'error';
  errorElement.textContent = errorMessage;
  inputElement.parentNode.insertBefore(errorElement, inputElement.nextSibling);
}

function validatePhoneNumber(phoneNumber) {
  // 8-15 digits, optional leading +
  return /^\+?[0-9]{8,15}$/.test(phoneNumber);
}

function validateEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}
