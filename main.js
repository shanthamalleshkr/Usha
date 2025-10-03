
// Mobile menu toggle and simple helpers
const toggle = document.querySelector('[data-toggle]');
const links = document.querySelector('.nav-links');
if (toggle && links) {
  toggle.addEventListener('click', () => links.classList.toggle('open'));
}

// Highlight active nav link based on pathname
(function markActive(){
  const path = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav a').forEach(a => {
    const href = a.getAttribute('href');
    if ((path === '' && href.endsWith('index.html')) || href.endsWith(path)) a.classList.add('active');
  });
})();

// Contact form handler (front-end only)
const form = document.querySelector('#enquiry-form');
if (form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = form.querySelector('[name="name"]').value.trim();
    const email = form.querySelector('[name="email"]').value.trim();
    const phone = form.querySelector('[name="phone"]').value.trim();
    const message = form.querySelector('[name="message"]').value.trim();
    alert(`Thanks, ${name}! We received your enquiry. We'll reach out soon.`);
    // TODO: Connect to Formspree/Google Forms/backend
    form.reset();
  });
}
