(function () {
    const root = document.documentElement;
    const navToggle = document.querySelector('.nav__toggle');
    const navList = document.querySelector('.nav__list');
    const themeToggle = document.querySelector('.theme-toggle');
    const themeIcon = document.querySelector('.theme-toggle__icon');
    const yearEl = document.getElementById('year');

    const storedTheme = window.localStorage.getItem('kamel-theme');
    const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;

    function setTheme(mode) {
        if (mode === 'dark') {
            root.classList.add('dark');
            themeIcon.textContent = '☾';
        } else {
            root.classList.remove('dark');
            themeIcon.textContent = '☀';
        }
        window.localStorage.setItem('kamel-theme', mode);
    }

    if (storedTheme) {
        setTheme(storedTheme);
    } else if (prefersDark) {
        setTheme('dark');
    }

    if (navToggle && navList) {
        navToggle.addEventListener('click', function () {
            const isOpen = navList.classList.toggle('is-open');
            navToggle.setAttribute('aria-expanded', String(isOpen));
        });

        navList.addEventListener('click', function (event) {
            if (event.target.tagName === 'A' && navList.classList.contains('is-open')) {
                navList.classList.remove('is-open');
                navToggle.setAttribute('aria-expanded', 'false');
            }
        });
    }

    if (themeToggle) {
        themeToggle.addEventListener('click', function () {
            const isDark = root.classList.toggle('dark');
            setTheme(isDark ? 'dark' : 'light');
        });
    }

    if (yearEl) {
        yearEl.textContent = new Date().getFullYear();
    }
})();
