// ============================================================
// MIPS Insurance — JavaScript behavior
// Sections: mobile menu, header scroll state, quote form
// ============================================================

// Mobile navigation menu: open/close the menu and close after a link is selected
const menuToggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');

if (menuToggle && nav) {
  menuToggle.addEventListener('click', () => {
    const open = menuToggle.getAttribute('aria-expanded') === 'true';
    menuToggle.setAttribute('aria-expanded', String(!open));
    nav.classList.toggle('open');
  });
}

// Close mobile navigation when a visitor chooses a page section
document.querySelectorAll('.nav a').forEach(link => {
  link.addEventListener('click', () => {
    if (nav) nav.classList.remove('open');
    if (menuToggle) menuToggle.setAttribute('aria-expanded', 'false');
  });
});

// Header shadow: appear when the visitor scrolls down
const header = document.querySelector('.header');
if (header) {
  window.addEventListener('scroll', () => {
    header.classList.toggle('scrolled', window.scrollY > 20);
  });
}

// Quote form submission: send fields to Formspree and show success/error text
const form = document.querySelector('#quoteForm');
const formStatus = document.querySelector('.form-status');

if (form && formStatus) form.addEventListener('submit', async event => {
  event.preventDefault();

  const submitButton = form.querySelector('button[type="submit"]');
  submitButton.disabled = true;
  submitButton.textContent = 'Sending...';
  formStatus.textContent = '';

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 12000);

  try {
    const formData = new FormData(form);
    const subject = formData.get('subject')?.trim();
    const customerEmail = formData.get('email')?.trim();

    // Email subject and reply address: make each request easy to identify and answer
    formData.set('_subject', subject ? `MIPS Quote: ${subject}` : 'New MIPS Insurance Quote Request');
    formData.set('_replyto', customerEmail || '');

    const response = await fetch(form.action, {
      method: 'POST',
      body: formData,
      headers: { Accept: 'application/json' },
      signal: controller.signal
    });

    if (!response.ok) throw new Error('Submission failed');

    const name = new FormData(form).get('name').trim();
    formStatus.textContent = `Thank you${name ? `, ${name}` : ''}! An MIPS advisor will contact you shortly.`;
    form.reset();
  } catch (error) {
    formStatus.textContent = 'Sorry, your request could not be sent. Please check your connection and try again.';
  } finally {
    clearTimeout(timeout);
    submitButton.disabled = false;
    submitButton.innerHTML = 'Request a quote <span>→</span>';
  }
});
