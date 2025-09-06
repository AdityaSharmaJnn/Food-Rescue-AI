(() => {
  const YEAR = document.getElementById('year');
  if (YEAR) YEAR.textContent = String(new Date().getFullYear());

  const root = document.documentElement;
  const stored = localStorage.getItem('theme') || 'light';
  setTheme(stored);

  const themeToggle = document.getElementById('themeToggle');
  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const next = root.classList.contains('dark') ? (root.classList.contains('forest') ? 'light' : 'forest') : 'dark';
      setTheme(next);
      localStorage.setItem('theme', next);
    });
  }

  function setTheme(name) {
    root.classList.remove('dark', 'forest');
    if (name === 'dark') root.classList.add('dark');
    if (name === 'forest') root.classList.add('forest');
  }

  // Mobile nav toggle
  const mobileToggle = document.getElementById('mobileToggle');
  const mainNav = document.getElementById('mainNav');
  mobileToggle && mobileToggle.addEventListener('click', () => {
    mainNav.classList.toggle('hidden');
  });

  // Smooth scroll for same-page anchors
  document.querySelectorAll('a[href^="#"]').forEach(a=>{
    a.addEventListener('click', (e)=>{
      const href = a.getAttribute('href');
      if (!href || href === '#') return;
      const el = document.querySelector(href);
      if (el) { e.preventDefault(); el.scrollIntoView({behavior:'smooth',block:'start'}); }
    });
  });

  // Accessibility: close mobile nav on outside click
  document.addEventListener('click', (e) => {
    if (!mainNav || !mobileToggle) return;
    if (mainNav.classList.contains('hidden')) return;
    if (!mainNav.contains(e.target) && !mobileToggle.contains(e.target)) {
      mainNav.classList.add('hidden');
    }
  });
})();
