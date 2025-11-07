const form = document.getElementById('loginForm');
const errorMsg = document.getElementById('errorMsg');
const loginBtn = document.getElementById('loginBtn');

form.addEventListener('submit', async (event) => {
  event.preventDefault();

  // Disable button while loading
  loginBtn.disabled = true;
  loginBtn.textContent = 'Logging in...';
  errorMsg.textContent = '';

  const email = document.getElementById('email').value.trim();
  const password = document.getElementById('password').value.trim();

  try {
    const response = await fetch('https://jsonplaceholder.typicode.com/users', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.message || 'Invalid credentials');
    }

    const data = await response.json();

    // Save token to localStorage
    localStorage.setItem('authToken', data.token);

    // Redirect to dashboard
    window.location.href = 'dashboard.html';
  } catch (error) {
    errorMsg.textContent = error.message;
  } finally {
    loginBtn.disabled = false;
    loginBtn.textContent = 'Login';
  }
});
