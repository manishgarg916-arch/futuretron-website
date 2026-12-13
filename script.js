const CONTACT_EMAIL = 'ADD_OFFICIAL_EMAIL_HERE'; // Replace before launch
const toggle=document.querySelector('.menu-toggle');
const nav=document.querySelector('.nav');
toggle?.addEventListener('click',()=>{const open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));});
nav?.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>{nav.classList.remove('open');toggle?.setAttribute('aria-expanded','false');}));
document.getElementById('year').textContent=new Date().getFullYear();
const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target);}}),{threshold:.12});
document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));
document.getElementById('enquiry-form')?.addEventListener('submit',e=>{e.preventDefault();const data=new FormData(e.currentTarget);if(CONTACT_EMAIL==='ADD_OFFICIAL_EMAIL_HERE'){document.getElementById('form-note').textContent='The enquiry form is designed. Add your official business email in script.js to activate email enquiries.';return;}const subject=encodeURIComponent('Website enquiry - '+data.get('interest'));const body=encodeURIComponent(`Name: ${data.get('name')}\nEmail: ${data.get('email')}\nCompany: ${data.get('company')||'Not provided'}\nInterested in: ${data.get('interest')}\n\nMessage:\n${data.get('message')||'Not provided'}`);window.location.href=`mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;document.getElementById('form-note').textContent='Your email app should open with the enquiry prepared. Please send it to complete your enquiry.';});
