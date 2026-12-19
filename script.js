document.addEventListener('DOMContentLoaded', function () {

    // Same query as the "STATIC HERO GATE" block in style.css: phones and
    // reduced-motion visitors get the still hero, so the scroll effect is skipped.
    const staticHero = window.matchMedia('(max-width: 760px), (prefers-reduced-motion: reduce)');

    initNavbar();
    initHeroScroll();
    initReveals();

    // 1. Nav: frosted once you leave the top, hides on scroll down, returns on scroll up
    function initNavbar() {
        const nav = document.getElementById('navbar');
        if (!nav) return;
        let lastY = window.scrollY;
        window.addEventListener('scroll', () => {
            const y = window.scrollY;
            nav.classList.toggle('scrolled', y > 20);
            nav.classList.toggle('hidden', y > 200 && y > lastY);
            lastY = y;
        }, { passive: true });
        nav.addEventListener('focusin', () => nav.classList.remove('hidden'));
    }

    // 2. Hero: turn the scroll position inside the hero into a number from 0 to 1 (--p).
    //    CSS uses --p to move each layer at its own speed (parallax).
    function initHeroScroll() {
        const hero = document.querySelector('.hero');
        if (!hero) return;
        let ticking = false;

        function update() {
            ticking = false;
            if (staticHero.matches) {
                hero.style.setProperty('--p', 0);
                hero.classList.add('at-end');
                return;
            }
            const scrollable = hero.offsetHeight - window.innerHeight;
            const passed = -hero.getBoundingClientRect().top;
            const p = Math.min(1, Math.max(0, passed / scrollable));
            hero.style.setProperty('--p', p.toFixed(4));
            // Middle text beat: fully visible at p = 0.5, gone by about 0.35 and 0.65
            hero.style.setProperty('--b2', Math.max(0, 1 - Math.abs(p - 0.5) * 6.5).toFixed(3));
            // Buttons in the last text beat only become clickable once they are visible
            hero.classList.toggle('at-end', p > 0.78);
        }

        function onScroll() {
            if (!ticking) { ticking = true; requestAnimationFrame(update); }
        }

        window.addEventListener('scroll', onScroll, { passive: true });
        window.addEventListener('resize', onScroll, { passive: true });
        staticHero.addEventListener('change', onScroll);
        update();
    }

    // 3. Sections fade up as they come into view
    function initReveals() {
        const items = document.querySelectorAll('.reveal');
        if (!('IntersectionObserver' in window)) {
            items.forEach(el => el.classList.add('visible'));
            return;
        }
        const io = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    io.unobserve(entry.target);
                }
            });
        }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
        items.forEach(el => io.observe(el));
    }
});
