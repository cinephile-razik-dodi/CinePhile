//Gestion du basculement entre le mode sombre et le mode clair

const button = document.querySelector('#theme');

function setTheme(theme) {
  const isDark = theme === 'dark';

  document.documentElement.dataset.theme = theme;
  button.textContent = isDark ? '☀️' : '🌙';
  button.setAttribute('aria-label', isDark ? 'Activer le thème clair' : 'Activer le thème sombre');
  localStorage.setItem('theme', theme);
}

function changeTheme() {
  const theme = document.documentElement.dataset.theme;
  setTheme(theme === 'dark' ? 'light' : 'dark');
}

button.addEventListener('click', changeTheme);
setTheme(localStorage.getItem('theme') ?? 'dark');
