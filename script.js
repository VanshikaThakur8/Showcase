// script.js — simple client-side auth demo using localStorage
(function () {
  // helpers
  function getUsers() {
    try {
      return JSON.parse(localStorage.getItem('users') || '[]');
    } catch (e) {
      return [];
    }
  }
  function saveUsers(users) {
    localStorage.setItem('users', JSON.stringify(users));
  }
  function setLoggedIn(user) {
    localStorage.setItem('loggedInUser', JSON.stringify({ name: user.name, email: user.email }));
  }
  function getLoggedIn() {
    try { return JSON.parse(localStorage.getItem('loggedInUser')); } catch { return null; }
  }

  // Show/hide password buttons
  document.querySelectorAll('[data-toggle-pwd]').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-toggle-pwd');
      const el = document.getElementById(id);
      if (!el) return;
      if (el.type === 'password') { el.type = 'text'; btn.textContent = 'Hide'; }
      else { el.type = 'password'; btn.textContent = 'Show'; }
    });
  });

  // Login form
  const loginForm = document.getElementById('loginForm');
  if (loginForm) {
    // if already logged in, redirect to home
    if (getLoggedIn()) { window.location.href = 'index.html'; }
    loginForm.addEventListener('submit', function (e) {
      e.preventDefault();
      const email = (document.getElementById('loginEmail').value || '').trim().toLowerCase();
      const password = document.getElementById('loginPassword').value || '';
      if (!email || !password) { alert('Please fill both fields.'); return; }

      const users = getUsers();
      const user = users.find(u => u.email === email && u.password === password);
      if (!user) {
        alert('Invalid credentials. If you do not have an account, please register.');
        return;
      }
      setLoggedIn(user);
      window.location.href = 'index.html';
    });
  }

  // Register form
  const registerForm = document.getElementById('registerForm');
  if (registerForm) {
    if (getLoggedIn()) { window.location.href = 'index.html'; }
    registerForm.addEventListener('submit', function (e) {
      e.preventDefault();
      const name = (document.getElementById('regName').value || '').trim();
      const email = (document.getElementById('regEmail').value || '').trim().toLowerCase();
      const password = document.getElementById('regPassword').value || '';
      const confirm = document.getElementById('regConfirm').value || '';

      if (!name || !email || !password || !confirm) { alert('Please fill all fields.'); return; }
      if (password.length < 6) { alert('Password must be at least 6 characters.'); return; }
      if (password !== confirm) { alert('Passwords do not match.'); return; }

      const users = getUsers();
      if (users.find(u => u.email === email)) { alert('Email already registered — please login.'); window.location.href = 'login.html'; return; }

      const newUser = { name, email, password };
      users.push(newUser);
      saveUsers(users);
      setLoggedIn(newUser);
      window.location.href = 'index.html';
    });
  }

  // Home page logic (protected)
  const welcomeName = document.getElementById('welcomeName');
  if (welcomeName) {
    const user = getLoggedIn();
    if (!user) { window.location.href = 'login.html'; }
    else {
      welcomeName.textContent = user.name || user.email;
      const avatar = document.getElementById('avatar');
      if (avatar) avatar.textContent = (user.name || user.email).charAt(0).toUpperCase();
      const userEmail = document.getElementById('userEmail');
      if (userEmail) userEmail.textContent = user.email;
      const logoutBtn = document.getElementById('logoutBtn');
      if (logoutBtn) logoutBtn.addEventListener('click', () => {
        localStorage.removeItem('loggedInUser');
        // optionally: keep users array intact
        window.location.href = 'login.html';
      });
    }
  }
})();