(() => {
  const applyTheme = () => {
    const stored = localStorage.getItem('theme');
    const theme = stored || (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
    document.documentElement.classList.toggle('dark', theme === 'dark');
  };
  applyTheme();
  document.addEventListener('astro:after-swap', applyTheme);
})();
