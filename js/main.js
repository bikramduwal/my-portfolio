// Theme Toggle & Mobile Navigation
document.addEventListener('DOMContentLoaded', () => {
  const body = document.body;
  const themeToggle = document.getElementById('theme-toggle');
  const themeIcon = themeToggle?.querySelector('.theme-icon');
  const themeLabel = themeToggle?.querySelector('.theme-label');
  const navToggle = document.getElementById('nav-toggle');
  const navLinks = document.getElementById('nav-links');
  const navAnchors = navLinks?.querySelectorAll('a') || [];

  // ===== THEME TOGGLE =====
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

  // ===== MOBILE NAVIGATION =====
  // Toggle mobile menu
  navToggle?.addEventListener('click', () => {
    const isOpen = navLinks?.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
  });

  // Close mobile menu when clicking a link
  navAnchors.forEach((link) => {
    link.addEventListener('click', () => {
      navLinks?.classList.remove('open');
      navToggle?.setAttribute('aria-expanded', 'false');
    });
  });

  // Close mobile menu when clicking outside
  document.addEventListener('click', (e) => {
    if (!navToggle?.contains(e.target) && !navLinks?.contains(e.target)) {
      navLinks?.classList.remove('open');
      navToggle?.setAttribute('aria-expanded', 'false');
    }
  });

  // ===== SCROLL REVEAL ANIMATIONS =====
  // Intersection Observer for scroll animations
  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          // Stop observing once animated
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.2 }
  );

  // Observe all elements with reveal-on-scroll class
  document.querySelectorAll('.reveal-on-scroll').forEach((element) => {
    observer.observe(element);
  });
});

