/* Active nav on scroll */
const sections = document.querySelectorAll('section[id]');
const links    = document.querySelectorAll('.nav-links a');
const scrollBtn = document.getElementById('scrollTop');

window.addEventListener('scroll', () => {
  let cur = '';
  sections.forEach(s => {
    if (window.scrollY >= s.offsetTop - 80) cur = s.id;
  });
  links.forEach(a => {
    a.classList.toggle('active', a.getAttribute('href') === '#' + cur);
  });
  scrollBtn.classList.toggle('visible', window.scrollY > 400);
});

scrollBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));