const form = document.querySelector('#audit-form');
const toast = document.querySelector('#toast');
const reveals = document.querySelectorAll('.reveal');

const showToast = (message) => {
  toast.textContent = message;
  toast.classList.add('show');
  window.setTimeout(() => toast.classList.remove('show'), 5200);
};

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

reveals.forEach((item) => observer.observe(item));

form.addEventListener('submit', (event) => {
  event.preventDefault();

  const data = Object.fromEntries(new FormData(form).entries());
  const subject = encodeURIComponent(`Website audit request: ${data.business || 'Local business'}`);
  const body = encodeURIComponent(
    `New website audit request\n\n` +
      `Business: ${data.business || ''}\n` +
      `Website: ${data.website || ''}\n` +
      `Service type: ${data.service || ''}\n` +
      `City / service area: ${data.area || ''}\n` +
      `Name: ${data.name || ''}\n` +
      `Contact: ${data.contact || ''}\n` +
      `Help requested: ${data.help || ''}\n\n` +
      `Notes:\n${data.notes || ''}`
  );

  const targetEmail = 'YOUR_EMAIL_HERE@example.com';
  window.location.href = `mailto:${targetEmail}?subject=${subject}&body=${body}`;
  showToast('Your email app should open with the audit request filled out. Replace YOUR_EMAIL_HERE in script.js before publishing.');
});
