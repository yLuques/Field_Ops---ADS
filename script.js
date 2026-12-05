const toggle = document.querySelector('.menu-toggle');
const menu = document.querySelector('.menu-links');
const links = document.querySelectorAll('.menu-links a');

function closeMenu() {
toggle.classList.remove('open');
menu.classList.remove('open');
toggle.setAttribute('aria-expanded', 'false');
toggle.setAttribute('aria-label', 'Abrir menu');
}

toggle.addEventListener('click', () => {
const isOpen = toggle.classList.toggle('open');
menu.classList.toggle('open', isOpen);
toggle.setAttribute('aria-expanded', String(isOpen));
toggle.setAttribute('aria-label', isOpen ? 'Fechar menu' : 'Abrir menu');
});

links.forEach((link) => {
link.addEventListener('click', () => {
links.forEach((item) => item.classList.remove('active'));
link.classList.add('active');
closeMenu();
});
});

window.addEventListener('resize', () => {
if (window.innerWidth > 900) closeMenu();
});