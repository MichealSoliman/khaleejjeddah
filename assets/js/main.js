/**
 * Khaleej Jeddah - shared behaviour for every page:
 * mobile menu, services menus, FAQ accordions, sidebar highlight, scroll-to-top.
 * Open/closed state lives in aria-expanded; the matching CSS is at the end of src/input.css.
 */
(function () {
    'use strict';

    function byId(id) { return document.getElementById(id); }
    function isOpen(btn) { return btn.getAttribute('aria-expanded') === 'true'; }
    function setOpen(btn, open) { btn.setAttribute('aria-expanded', open ? 'true' : 'false'); }

    function initMobileMenu() {
        var btn = byId('menu-btn');
        var menu = byId('mobile-menu');
        if (!btn || !menu) return;

        function toggle(open) {
            menu.classList.toggle('hidden', !open);
            setOpen(btn, open);
            btn.setAttribute('aria-label', open ? 'إغلاق القائمة' : 'فتح القائمة');
            var icon = btn.querySelector('i');
            if (icon) {
                icon.classList.toggle('fa-bars', !open);
                icon.classList.toggle('fa-times', open);
            }
        }

        btn.setAttribute('aria-controls', 'mobile-menu');
        setOpen(btn, false);
        btn.addEventListener('click', function () { toggle(!isOpen(btn)); });
        menu.addEventListener('click', function (e) { if (e.target.closest('a')) toggle(false); });
        document.addEventListener('keydown', function (e) {
            if (e.key === 'Escape' && isOpen(btn)) { toggle(false); btn.focus(); }
        });

        var servicesBtn = byId('mobile-services-btn');
        var services = byId('mobile-services-dropdown');
        if (servicesBtn && services) {
            servicesBtn.addEventListener('click', function () {
                var open = !isOpen(servicesBtn);
                services.classList.toggle('hidden', !open);
                setOpen(servicesBtn, open);
            });
        }
    }

    // Hover and keyboard focus are handled in CSS; this adds click / tap for the button version.
    function initDesktopServices() {
        var btn = byId('desktop-services-btn');
        if (!btn) return;
        btn.addEventListener('click', function () { setOpen(btn, !isOpen(btn)); });
        document.addEventListener('click', function (e) { if (!btn.parentElement.contains(e.target)) setOpen(btn, false); });
        document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setOpen(btn, false); });
    }

    // One answer open at a time. The answer is always the element right after its button.
    function initFaq() {
        var toggles = Array.prototype.slice.call(document.querySelectorAll('.faq-toggle, .faq-question'));
        toggles.forEach(function (btn) {
            setOpen(btn, false);
            btn.addEventListener('click', function () {
                var open = !isOpen(btn);
                toggles.forEach(function (other) { setOpen(other, false); });
                setOpen(btn, open);
            });
        });
    }

    function initSidebarHighlight() {
        var items = Array.prototype.slice.call(document.querySelectorAll('.nav-item[href^="#"]'));
        var pairs = items.map(function (a) { return [a, byId(a.getAttribute('href').slice(1))]; })
            .filter(function (p) { return p[1]; });
        if (!pairs.length) return;
        var waiting = false;
        function update() {
            waiting = false;
            var current = null;
            pairs.forEach(function (p) { if (p[1].getBoundingClientRect().top <= 140) current = p[0]; });
            pairs.forEach(function (p) { p[0].classList.toggle('active', p[0] === (current || pairs[0][0])); });
        }
        window.addEventListener('scroll', function () {
            if (!waiting) { waiting = true; window.requestAnimationFrame(update); }
        }, { passive: true });
    }

    function initScrollTop() {
        var btn = byId('scroll-top');
        if (!btn) return;
        window.addEventListener('scroll', function () {
            var show = window.scrollY > 500;
            btn.classList.toggle('opacity-0', !show);
            btn.classList.toggle('invisible', !show);
        }, { passive: true });
        btn.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: 'smooth' }); });
    }

    function init() {
        initMobileMenu();
        initDesktopServices();
        initFaq();
        initSidebarHighlight();
        initScrollTop();
    }

    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
    else init();
})();
