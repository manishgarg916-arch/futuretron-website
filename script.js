// Add the official business email before launch to activate the enquiry mail link.
const CONTACT_EMAIL = 'ADD_OFFICIAL_EMAIL_HERE';

const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');

toggle?.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('open');
  toggle.setAttribute('aria-expanded', String(isOpen));
  toggle.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
});

nav?.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    nav.classList.remove('open');
    toggle?.setAttribute('aria-expanded', 'false');
    toggle?.setAttribute('aria-label', 'Open navigation');
  });
});

const year = document.getElementById('year');
if (year) year.textContent = new Date().getFullYear();

const form = document.getElementById('enquiry-form');
form?.addEventListener('submit', (event) => {
  event.preventDefault();
  const note = document.getElementById('form-note');
  if (CONTACT_EMAIL === 'ADD_OFFICIAL_EMAIL_HERE') {
    note.textContent = 'The enquiry form is ready. The website owner needs to add the official business email in script.js before enquiries can be sent.';
    return;
  }
  const data = new FormData(form);
  const subject = encodeURIComponent('Website enquiry - ' + data.get('interest'));
  const body = encodeURIComponent(
    'Name: ' + data.get('name') + '\n' +
    'Email: ' + data.get('email') + '\n' +
    'Company: ' + (data.get('company') || 'Not provided') + '\n' +
    'Interested in: ' + data.get('interest') + '\n\n' +
    'Message:\n' + (data.get('message') || 'Not provided')
  );
  window.location.href = 'mailto:' + CONTACT_EMAIL + '?subject=' + subject + '&body=' + body;
  note.textContent = 'Your email application should open with the enquiry prepared. Send the email to complete your enquiry.';
});