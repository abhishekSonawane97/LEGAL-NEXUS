/* ============================================
   LEGAL NEXUS — Contact Form (EmailJS)
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('contactForm');
  const successMsg = document.getElementById('formSuccess');

  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = form.querySelector('#name').value.trim();
    const phone = form.querySelector('#phone').value.trim();
    const message = form.querySelector('#message').value.trim();

    // Basic validation
    if (!name || !phone) {
      alert('Please fill in your name and phone number.');
      return;
    }

    // Phone validation (basic)
    const phoneRegex = /^[+]?[\d\s-]{8,15}$/;
    if (!phoneRegex.test(phone)) {
      alert('Please enter a valid phone number.');
      return;
    }

    // TODO: Replace with actual EmailJS integration
    // emailjs.send('service_id', 'template_id', {
    //   from_name: name,
    //   phone: phone,
    //   message: message,
    // }).then(() => { ... });

    // For now, simulate success
    form.style.display = 'none';
    if (successMsg) {
      successMsg.classList.add('show');
    }

    // Reset after 5 seconds
    setTimeout(() => {
      form.style.display = 'flex';
      form.reset();
      if (successMsg) {
        successMsg.classList.remove('show');
      }
    }, 5000);
  });
});
