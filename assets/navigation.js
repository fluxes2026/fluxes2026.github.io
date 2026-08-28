document.querySelectorAll('.navbar-toggler[aria-controls]').forEach((button) => {
    button.addEventListener('click', () => {
        const target = document.getElementById(button.getAttribute('aria-controls'));
        if (!target) return;

        const isExpanded = target.classList.toggle('show');
        button.setAttribute('aria-expanded', String(isExpanded));
    });
});

const navbar = document.querySelector('.navbar');

if (navbar) {
    function updateNavbarColor() {
        const isScrolled = window.scrollY > 50;
        navbar.classList.toggle('navbar-dark', isScrolled);
        navbar.classList.toggle('bg-dark', isScrolled);
    }

    function adjustBodyPadding() {
        document.body.style.paddingTop = navbar.offsetHeight + 'px';
    }

    window.addEventListener('scroll', updateNavbarColor, { passive: true });
    window.addEventListener('load', adjustBodyPadding);
    window.addEventListener('resize', adjustBodyPadding);

    if ('ResizeObserver' in window) {
        new ResizeObserver(adjustBodyPadding).observe(navbar);
    }

    updateNavbarColor();
    adjustBodyPadding();
}
