(function () {
    "use strict";

    // Spinner
    var spinner = function () {
        var el = document.getElementById('spinner');
        if (el) el.classList.remove('show');
    };
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', spinner);
    } else {
        spinner();
    }

    // Initiate WOW.js if available
    if (typeof WOW !== 'undefined') {
        try { new WOW().init(); } catch (e) { /* no-op */ }
    }

    // Sticky Navbar
    var stickyNav = function () {
        var st = document.querySelector('.sticky-top');
        if (!st) return;
        if (window.scrollY > 300) {
            st.classList.add('shadow-sm');
            st.style.top = '0px';
        } else {
            st.classList.remove('shadow-sm');
            st.style.top = '-100px';
        }
    };
    window.addEventListener('scroll', stickyNav, { passive: true });
    stickyNav();

    // Back to top button
    var backToTop = document.querySelector('.back-to-top');
    var toggleBackToTop = function () {
        if (!backToTop) return;
        if (window.scrollY > 300) {
            backToTop.style.display = 'inline-flex';
            backToTop.style.opacity = '1';
        } else {
            backToTop.style.opacity = '0';
            backToTop.style.display = 'none';
        }
    };
    window.addEventListener('scroll', toggleBackToTop, { passive: true });
    toggleBackToTop();
    if (backToTop) {
        backToTop.addEventListener('click', function (e) {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }
})();
