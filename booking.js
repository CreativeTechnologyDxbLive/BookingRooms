const VALID_USERNAME = 'tdra';
const VALID_PASSWORD = 'tdra@2026';
const AUTH_KEY = 'tdra-admin-authenticated';

const loginPanel = document.getElementById('login-panel');
const roomsPanel = document.getElementById('rooms-panel');
const loginForm = document.getElementById('login-form');
const loginError = document.getElementById('login-error');
const logoutButton = document.getElementById('logout-button');
const passwordInput = document.getElementById('password');
const togglePassword = document.getElementById('toggle-password');

function showRooms() {
  loginPanel.hidden = true;
  roomsPanel.hidden = false;
}

function showLogin() {
  loginPanel.hidden = false;
  roomsPanel.hidden = true;
}

if (sessionStorage.getItem(AUTH_KEY) === 'true') showRooms();

togglePassword.addEventListener('click', () => {
  const isPassword = passwordInput.type === 'password';
  passwordInput.type = isPassword ? 'text' : 'password';
  togglePassword.textContent = isPassword ? 'Hide' : 'Show';
  togglePassword.setAttribute('aria-label', isPassword ? 'Hide password' : 'Show password');
});

loginForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const username = document.getElementById('username').value.trim();
  const password = document.getElementById('password').value;

  if (username === VALID_USERNAME && password === VALID_PASSWORD) {
    sessionStorage.setItem(AUTH_KEY, 'true');
    loginError.hidden = true;
    loginForm.reset();
    showRooms();
  } else {
    loginError.hidden = false;
  }
});

logoutButton.addEventListener('click', () => {
  sessionStorage.removeItem(AUTH_KEY);
  showLogin();
});
