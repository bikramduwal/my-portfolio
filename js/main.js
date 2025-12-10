// Theme Toggle Functionality
document.addEventListener('DOMContentLoaded', () => {
  const body = document.body;
  const themeToggle = document.getElementById('theme-toggle');
  const themeIcon = themeToggle?.querySelector('.theme-icon');
  const themeLabel = themeToggle?.querySelector('.theme-label');

  // Check for saved theme preference or default to system preference
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)');
  const savedTheme = localStorage.getItem('theme');
  const initialTheme = savedTheme || (prefersDark.matches ? 'dark' : 'light');

  // Function to set theme
  const setTheme = (theme) => {
    const isDark = theme === 'dark';
    body.classList.toggle('dark-theme', isDark);
    body.classList.toggle('light-theme', !isDark);
    
    // Update button icon and label
    if (themeIcon && themeLabel) {
      themeIcon.textContent = isDark ? '☀️' : '🌙';
      themeLabel.textContent = isDark ? 'Light' : 'Dark';
    }
    
    // Save preference to localStorage
    localStorage.setItem('theme', theme);
  };

  // Set initial theme
  setTheme(initialTheme);

  // Toggle theme on button click
  themeToggle?.addEventListener('click', () => {
    const nextTheme = body.classList.contains('dark-theme') ? 'light' : 'dark';
    setTheme(nextTheme);
  });
});

