export default function decorate(block) {
  const form = block.querySelector('form');
  if (!form) return;

  form.setAttribute('novalidate', 'true');

  const status = form.querySelector('.form-status') || document.createElement('p');
  status.classList.add('form-status');
  status.setAttribute('aria-live', 'polite');
  if (!status.parentElement) {
    form.append(status);
  }

  form.addEventListener('submit', (event) => {
    event.preventDefault();

    const requiredFields = [...form.querySelectorAll('input[required], textarea[required], select[required]')];
    const invalid = requiredFields.find((field) => !field.value.trim());

    if (invalid) {
      status.textContent = 'Please complete all required fields.';
      status.classList.add('error');
      invalid.focus();
      return;
    }

    const emailField = form.querySelector('input[type="email"]');
    if (emailField && emailField.value.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailField.value.trim())) {
      status.textContent = 'Please enter a valid email address.';
      status.classList.add('error');
      emailField.focus();
      return;
    }

    status.classList.remove('error');
    status.textContent = 'Thanks! Your message has been sent.';
    form.reset();
  });
}
