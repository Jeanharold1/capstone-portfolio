const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');
const themeButton = document.getElementById('themeButton');

if (menuToggle && navLinks) {
  menuToggle.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
  });
}

if (themeButton) {
  themeButton.addEventListener('click', () => {
    document.body.classList.toggle('dark');
    const darkModeOn = document.body.classList.contains('dark');
    themeButton.textContent = darkModeOn ? 'Switch to Light' : 'Toggle Theme';
  });
}
