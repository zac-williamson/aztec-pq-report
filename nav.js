(function () {
  const root = document.documentElement;
  if (localStorage.getItem('aztec_pq_spec_theme') === 'dark') {
    root.setAttribute('data-theme', 'dark');
  }
  const toggle = document.getElementById('themeToggle');
  if (toggle) {
    toggle.addEventListener('click', function () {
      const isDark = root.getAttribute('data-theme') === 'dark';
      if (isDark) {
        root.removeAttribute('data-theme');
        localStorage.setItem('aztec_pq_spec_theme', 'light');
      } else {
        root.setAttribute('data-theme', 'dark');
        localStorage.setItem('aztec_pq_spec_theme', 'dark');
      }
    });
  }

  const subLinks = document.querySelectorAll('.sidebar a.sub-link');
  const sections = Array.from(subLinks)
    .map(function (a) { return document.querySelector(a.getAttribute('href')); })
    .filter(Boolean);

  if (sections.length > 0) {
    window.addEventListener('scroll', function () {
      const pos = window.scrollY + 120;
      let current = sections[0];
      sections.forEach(function (sec) {
        if (sec.offsetTop <= pos) current = sec;
      });
      subLinks.forEach(function (a) {
        a.classList.toggle('active', current && a.getAttribute('href') === '#' + current.id);
      });
    }, { passive: true });
  }
})();
