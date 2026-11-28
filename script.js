// Menú móvil
const toggle = document.querySelector('.tabs__toggle');
const nav = document.getElementById('tabs-nav');
toggle.addEventListener('click', () => {
  const open = nav.classList.toggle('is-open');
  toggle.setAttribute('aria-expanded', String(open));
  toggle.textContent = open ? 'Cerrar' : 'Menú';
});
nav.addEventListener('click', (e) => {
  if (e.target.closest('a') && nav.classList.contains('is-open')) toggle.click();
});

// Pestaña activa según la sección visible
const links = [...nav.querySelectorAll('a')];
const sections = links.map((a) => document.querySelector(a.getAttribute('href'))).filter(Boolean);
const io = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    links.forEach((a) => a.removeAttribute('aria-current'));
    const link = links.find((a) => a.getAttribute('href') === '#' + entry.target.id);
    if (link) link.setAttribute('aria-current', 'true');
  });
}, { rootMargin: '-40% 0px -55% 0px' });
sections.forEach((s) => io.observe(s));
