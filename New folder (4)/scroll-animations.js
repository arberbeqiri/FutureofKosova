/* =====================================================
   Tasteful scroll-reveal — progressive enhancement.
   - No dependencies, uses IntersectionObserver.
   - Respects prefers-reduced-motion (then does nothing).
   - Only hides elements once tagged, so it's safe if JS fails.
===================================================== */
(function () {
    "use strict";

    if (!("IntersectionObserver" in window)) return;
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    function init() {
        var root = document.documentElement;
        root.classList.add("js-reveal");

        // Don't double-animate elements that already have an entrance animation
        var SKIP = ["reveal", "reveal-on-scroll", "animate-scale-in", "animate-fade-in-up", "title-word"];

        function tag(el, dir, delay) {
            if (!el) return;
            for (var i = 0; i < SKIP.length; i++) {
                if (el.classList.contains(SKIP[i])) return;
            }
            el.classList.add("reveal");
            if (dir && dir !== "up") el.classList.add("reveal-" + dir);
            if (delay) el.style.setProperty("--reveal-delay", delay + "ms");
        }

        function tagAll(selector, dir) {
            document.querySelectorAll(selector).forEach(function (el) { tag(el, dir, 0); });
        }

        // Stagger children inside a container so a grid "cascades" in
        function tagGrid(parentSel, childSel, dir) {
            document.querySelectorAll(parentSel).forEach(function (parent) {
                Array.prototype.forEach.call(parent.querySelectorAll(childSel), function (child, i) {
                    tag(child, dir, Math.min(i, 7) * 85);
                });
            });
        }

        /* ---- Headings & text blocks (gentle fade-up) ---- */
        tagAll(".section-title", "up");
        tagAll(".video-title", "up");
        tagAll(".innovation-section > h2", "up");
        tagAll(".section-head", "up");
        tagAll(".future-text", "left");
        tagAll(".about-section > h2", "up");
        tagAll(".about-section > p", "up");
        tagAll(".about-section .section-text", "up");
        tagAll(".about-col", "left");
        tagAll(".upload-section", "up");
        tagAll(".section-head-center", "up");

        /* ---- Staggered grids & lists ---- */
        tagGrid(".future-visual-cards", ".fv-card", "up");
        tagGrid(".innovation-grid", ".innovation-box", "up");
        tagGrid(".timeline-grid", ".timeline-card", "up");
        tagGrid(".features-grid", ".feature-card", "up");
        tagGrid(".about-stats", ".as-item", "up");
        tagGrid(".benefits-grid", ".benefit", "up");
        tagGrid(".focus-grid", ".focus-card", "up");
        tagGrid(".testimonials-grid", ".testimonial", "up");
        tagGrid(".faq-list", ".faq-item", "up");
        tagGrid(".process-grid", ".process-step", "up");
        tagGrid(".partners-grid", ".partner", "up");
        tagGrid(".join-list", "li", "left");
        tagGrid(".grid-container", ".bento-card", "up");
        tagGrid(".cards", ".card", "up");
        tagGrid(".footer-container", ".footer-brand, .footer-column", "up");

        /* ---- Observe ---- */
        var io = new IntersectionObserver(function (entries) {
            entries.forEach(function (e) {
                if (e.isIntersecting) {
                    e.target.classList.add("reveal--in");
                    io.unobserve(e.target);
                }
            });
        }, { threshold: 0.12, rootMargin: "0px 0px -8% 0px" });

        document.querySelectorAll(".reveal").forEach(function (el) { io.observe(el); });
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", init);
    } else {
        init();
    }
})();
