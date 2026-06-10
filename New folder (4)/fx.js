/* =====================================================
   fx.js — premium micro-interactions
   • 3D tilt + cursor spotlight on cards
   • magnetic primary buttons
   Progressive enhancement: skips touch devices & reduced-motion.
===================================================== */
(function () {
    "use strict";

    var fine = window.matchMedia && window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduce) return;

    function ready(fn) {
        if (document.readyState !== "loading") fn();
        else document.addEventListener("DOMContentLoaded", fn);
    }

    ready(function () {

        /* ---------- 3D TILT + SPOTLIGHT ---------- */
        var cardSel = [
            ".stat-item", ".pillar-item", ".project-card", ".feature-card",
            ".value-card", ".team-member", ".bento-card", ".timeline-card",
            ".innovation-box", ".fv-card", ".vision-card", ".stat-box",
            ".as-item", ".focus-card", ".testimonial", ".process-step",
            ".timeline-content", ".showcase-gallery .photo-box",
            ".showcase-gallery .water-card", ".showcase-gallery .tech-card"
        ].join(",");

        var MAX = 7; // max tilt in degrees

        document.querySelectorAll(cardSel).forEach(function (card) {
            card.classList.add("fx-tilt");

            var glow = document.createElement("span");
            glow.className = "fx-glow";
            card.appendChild(glow);

            var rect = null, frame = null;

            card.addEventListener("pointerenter", function () {
                rect = card.getBoundingClientRect();
                card.style.transition = "transform 0.12s ease-out";
            });

            card.addEventListener("pointermove", function (e) {
                if (!rect) rect = card.getBoundingClientRect();
                var px = (e.clientX - rect.left) / rect.width;
                var py = (e.clientY - rect.top) / rect.height;

                card.style.setProperty("--mx", (px * 100) + "%");
                card.style.setProperty("--my", (py * 100) + "%");

                var rotY = (px - 0.5) * MAX * 2;
                var rotX = (0.5 - py) * MAX * 2;

                if (frame) cancelAnimationFrame(frame);
                frame = requestAnimationFrame(function () {
                    card.style.transform =
                        "perspective(900px) rotateX(" + rotX.toFixed(2) +
                        "deg) rotateY(" + rotY.toFixed(2) + "deg) translateY(-6px)";
                });
            });

            card.addEventListener("pointerleave", function () {
                rect = null;
                if (frame) cancelAnimationFrame(frame);
                card.style.transition = "transform 0.5s cubic-bezier(0.22,0.61,0.36,1)";
                card.style.transform = "";
            });
        });

        /* ---------- MAGNETIC BUTTONS ---------- */
        var magSel = ".btn-primary, #joinBtn, .btn-large, .filter-btn";
        document.querySelectorAll(magSel).forEach(function (btn) {
            btn.style.willChange = "transform";

            btn.addEventListener("pointermove", function (e) {
                var r = btn.getBoundingClientRect();
                var mx = e.clientX - (r.left + r.width / 2);
                var my = e.clientY - (r.top + r.height / 2);
                btn.style.transition = "transform 0.15s ease-out";
                btn.style.transform =
                    "translate(" + (mx * 0.22).toFixed(1) + "px," + (my * 0.34).toFixed(1) + "px)";
            });

            btn.addEventListener("pointerleave", function () {
                btn.style.transition = "transform 0.45s cubic-bezier(0.22,0.61,0.36,1)";
                btn.style.transform = "";
            });
        });
    });
})();
