/* ==========================================================================
   RoofRunner — Vanilla JS
   Handles: mobile nav, FAQ accordion, fade-in animations, sticky call bar,
            current page highlighting, quote form stub.
   ========================================================================== */

(function () {
    "use strict";

    function ready(fn) {
        if (document.readyState !== "loading") fn();
        else document.addEventListener("DOMContentLoaded", fn);
    }
    function $(sel, scope) { return (scope || document).querySelector(sel); }
    function $$(sel, scope) { return Array.from((scope || document).querySelectorAll(sel)); }

    /* ----------------------------------------------------------------------
       Mobile navigation
    ---------------------------------------------------------------------- */
    function initNav() {
        var toggle  = $(".nav-toggle");
        var menu    = $(".nav-menu");
        var overlay = $(".nav-overlay");
        if (!toggle || !menu) return;

        function open() {
            toggle.setAttribute("aria-expanded", "true");
            menu.classList.add("is-open");
            if (overlay) overlay.classList.add("is-open");
            document.body.style.overflow = "hidden";
        }
        function close() {
            toggle.setAttribute("aria-expanded", "false");
            menu.classList.remove("is-open");
            if (overlay) overlay.classList.remove("is-open");
            document.body.style.overflow = "";
        }
        function toggleMenu() {
            if (menu.classList.contains("is-open")) close(); else open();
        }

        toggle.addEventListener("click", toggleMenu);
        if (overlay) overlay.addEventListener("click", close);

        document.addEventListener("keydown", function (e) {
            if (e.key === "Escape" && menu.classList.contains("is-open")) close();
        });

        $$(".nav-menu a").forEach(function (link) {
            link.addEventListener("click", function () {
                if (window.innerWidth < 1024) close();
            });
        });

        window.addEventListener("resize", function () {
            if (window.innerWidth >= 1024 && menu.classList.contains("is-open")) close();
        });
    }

    /* ----------------------------------------------------------------------
       FAQ — click-anywhere card to toggle
    ---------------------------------------------------------------------- */
    function initFaq() {
        $$(".faq-item").forEach(function (item) {
            item.setAttribute("role", "button");
            item.setAttribute("tabindex", "0");
            item.setAttribute("aria-expanded", "false");

            function toggle() {
                var open = item.classList.toggle("open");
                item.setAttribute("aria-expanded", open ? "true" : "false");
            }

            item.addEventListener("click", toggle);
            item.addEventListener("keydown", function (e) {
                if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    toggle();
                }
            });
        });
    }

    /* ----------------------------------------------------------------------
       Scroll-triggered fade-in
    ---------------------------------------------------------------------- */
    function initFadeIn() {
        var items = $$(".fadein");
        if (!items.length || !("IntersectionObserver" in window)) {
            items.forEach(function (el) { el.classList.add("vis"); });
            return;
        }

        var obs = new IntersectionObserver(function (entries) {
            entries.forEach(function (e) {
                if (e.isIntersecting) {
                    e.target.classList.add("vis");
                    obs.unobserve(e.target);
                }
            });
        }, { threshold: 0.12 });

        items.forEach(function (el, i) {
            el.style.transitionDelay = (i % 4) * 0.08 + "s";
            obs.observe(el);
        });
    }

    /* ----------------------------------------------------------------------
       Sticky mobile call bar — visible after scrolling past hero
    ---------------------------------------------------------------------- */
    function initCallBar() {
        var bar  = $(".call-bar");
        var hero = $(".hero, .page-hero");
        if (!bar) return;

        function trigger() {
            return hero ? hero.offsetTop + hero.offsetHeight : 400;
        }

        function onScroll() {
            if (window.innerWidth >= 1024) {
                bar.classList.remove("is-visible");
                return;
            }
            if (window.scrollY > trigger()) bar.classList.add("is-visible");
            else bar.classList.remove("is-visible");
        }

        window.addEventListener("scroll", onScroll, { passive: true });
        window.addEventListener("resize", onScroll);
        onScroll();
    }

    /* ----------------------------------------------------------------------
       Highlight current page in nav
    ---------------------------------------------------------------------- */
    function initActiveLink() {
        var path = window.location.pathname.split("/").pop() || "index.html";
        $$(".nav-menu a").forEach(function (link) {
            var href = link.getAttribute("href");
            if (!href || link.classList.contains("btn-nav-call")) return;
            var leaf = href.split("/").pop();
            if (leaf === path || (path === "" && leaf === "index.html")) {
                link.classList.add("is-active");
                link.setAttribute("aria-current", "page");
            }
        });
    }

    /* ----------------------------------------------------------------------
       Quote form stub (no backend yet)
    ---------------------------------------------------------------------- */
    function initQuoteForm() {
        $$(".quote-card form, .quote-card").forEach(function (root) {
            var submit = root.querySelector(".btn-submit");
            if (!submit) return;
            submit.addEventListener("click", function (e) {
                if (root.tagName !== "FORM") e.preventDefault();
                alert("Thanks! We will be in touch within 1 business hour.\n\nFor immediate service, call [INSERT PHONE NUMBER].");
            });
        });
    }

    /* ----------------------------------------------------------------------
       Year auto-fill
    ---------------------------------------------------------------------- */
    function initYear() {
        var y = $("#year");
        if (y) y.textContent = new Date().getFullYear();
    }

    ready(function () {
        initNav();
        initFaq();
        initFadeIn();
        initCallBar();
        initActiveLink();
        initQuoteForm();
        initYear();
    });
})();
