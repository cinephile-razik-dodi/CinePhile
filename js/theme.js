const button = document.querySelector('#theme');

function setTheme(theme) {
  document.documentElement.dataset.theme = theme;
  button.textContent = theme === 'dark' ? 'Thème clair' : 'Thème sombre';
  localStorage.setItem('theme', theme);
}

function changeTheme() {
  const theme = document.documentElement.dataset.theme;
  setTheme(theme === 'dark' ? 'light' : 'dark');
}

button.addEventListener('click', changeTheme);
setTheme(localStorage.getItem('theme') ?? 'dark');