const login = document.querySelector('#login');
const app = document.querySelector('#app');
const form = document.querySelector('#login-form');
const today = document.querySelector('#today');
today.textContent = new Intl.DateTimeFormat(undefined, { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' }).format(new Date());
// UI preview only: real authentication must be implemented on a server before patient data is connected.
form.addEventListener('submit', (event) => {
  event.preventDefault();
  login.classList.add('hidden');
  app.classList.remove('hidden');
});
document.querySelector('#logout').addEventListener('click', () => {
  app.classList.add('hidden');
  login.classList.remove('hidden');
  form.reset();
});
document.querySelector('#refresh').addEventListener('click', () => location.reload());
