// ==========================================
// FUTURE OF KOSOVO - ADVANCED SCRIPT.JS
// ==========================================

// Wait for DOM





document.addEventListener("DOMContentLoaded", () => {

    // ==========================================
    // CUSTOM CURSOR
    // ==========================================
    const cursor = document.querySelector(".cursor");
    const cursorTrail = document.querySelector(".cursor-trail");







    document.addEventListener("mousemove", (e) => {
        if (cursor) {
            cursor.style.left = e.clientX + "px";
            cursor.style.top = e.clientY + "px";
        }

        setTimeout(() => {
            if (cursorTrail) {
                cursorTrail.style.left = e.clientX + "px";
                cursorTrail.style.top = e.clientY + "px";
            }
        }, 80);
    });

    // Cursor hover effect
    const hoverElements = document.querySelectorAll(
        "a, button, .project-card, .pillar-item, .value-card, .team-member"
    );

    hoverElements.forEach((el) => {
        el.addEventListener("mouseenter", () => {
            if (cursor) {
                cursor.style.transform = "translate(-50%, -50%) scale(1.8)";
                cursor.style.borderColor = "#00d4ff";
            }
        });

        el.addEventListener("mouseleave", () => {
            if (cursor) {
                cursor.style.transform = "translate(-50%, -50%) scale(1)";
                cursor.style.borderColor = "#d4a574";
            }
        });
    });

    // ==========================================
    // NAVBAR SCROLL EFFECT
    // ==========================================
    const navbar = document.querySelector(".navbar");

    window.addEventListener("scroll", () => {
        // Toggle a class only — CSS handles the look (so it stays theme-aware)
        if (navbar) navbar.classList.toggle("scrolled", window.scrollY > 50);
    });

    // ==========================================
    // MOBILE MENU
    // ==========================================
    const hamburger = document.querySelector(".hamburger");
    const navMenu = document.querySelector(".nav-menu");

    if (hamburger && navMenu) {
        hamburger.addEventListener("click", () => {
            navMenu.classList.toggle("active");
            hamburger.classList.toggle("active");
        });
    }

    // ==========================================
    // REVEAL ON SCROLL
    // ==========================================
    const revealElements = document.querySelectorAll(".reveal-on-scroll");

    const revealOnScroll = () => {
        const windowHeight = window.innerHeight;

        revealElements.forEach((el) => {
            const elementTop = el.getBoundingClientRect().top;
            const revealPoint = 120;

            if (elementTop < windowHeight - revealPoint) {
                el.classList.add("active");
                el.classList.add("visible");
            }
        });
    };

    window.addEventListener("scroll", revealOnScroll);
    revealOnScroll();

    // ==========================================
    // COUNTER ANIMATION
    // ==========================================
    const counters = document.querySelectorAll(".stat-number");

    const animateCounter = (counter) => {
        const target = counter.getAttribute("data-target");

        if (!target) return;

        let numericTarget = parseInt(target.replace(/\D/g, ""));
        let count = 0;

        const updateCounter = () => {
            const increment = numericTarget / 100;

            if (count < numericTarget) {
                count += increment;

                if (target.includes("M")) {
                    counter.innerText = (count / 1000000).toFixed(1) + "M";
                } else {
                    counter.innerText = Math.floor(count);
                }

                requestAnimationFrame(updateCounter);
            } else {
                counter.innerText = target;
            }
        };

        updateCounter();
    };

    const counterObserver = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    animateCounter(entry.target);
                    counterObserver.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.5 }
    );

    counters.forEach((counter) => {
        counterObserver.observe(counter);
    });

    // ==========================================
    // PROJECT FILTER
    // ==========================================
    const filterButtons = document.querySelectorAll(".filter-btn");
    const projectCards = document.querySelectorAll(".project-card");

    filterButtons.forEach((btn) => {
        btn.addEventListener("click", () => {

            filterButtons.forEach((b) => b.classList.remove("active"));
            btn.classList.add("active");

            const filter = btn.dataset.filter;

            projectCards.forEach((card) => {

                if (
                    filter === "all" ||
                    card.dataset.category === filter
                ) {
                    card.style.display = "block";

                    setTimeout(() => {
                        card.style.opacity = "1";
                        card.style.transform = "translateY(0)";
                    }, 100);

                } else {
                    card.style.opacity = "0";
                    card.style.transform = "translateY(30px)";

                    setTimeout(() => {
                        card.style.display = "none";
                    }, 300);
                }
            });
        });
    });

    // ==========================================
    // PARALLAX EFFECT
    // ==========================================
    window.addEventListener("scroll", () => {

        const scrolled = window.pageYOffset;

        const gradients = document.querySelectorAll(
            ".gradient-1, .gradient-2, .gradient-3"
        );

        gradients.forEach((gradient, index) => {
            const speed = (index + 1) * 0.15;
            gradient.style.transform =
                `translateY(${scrolled * speed}px)`;
        });
    });

    // ==========================================
    // HERO TITLE ANIMATION
    // ==========================================
    const titleWords = document.querySelectorAll(".title-word");

    titleWords.forEach((word) => {

        word.addEventListener("mouseenter", () => {
            word.style.transform = "translateY(-10px)";
            word.style.color = "#00d4ff";
        });

        word.addEventListener("mouseleave", () => {
            word.style.transform = "translateY(0)";

            if (word.classList.contains("gold")) {
                word.style.color = "#d4a574";
            } else {
                word.style.color = "#ffffff";
            }
        });
    });

    // ==========================================
    // SVG ROTATION
    // ==========================================
    const rotatingGroup = document.querySelector(".rotating-group");

    let rotation = 0;

    function rotateSVG() {
        rotation += 0.2;

        if (rotatingGroup) {
            rotatingGroup.style.transform =
                `rotate(${rotation}deg)`;
            rotatingGroup.style.transformOrigin = "center";
        }

        requestAnimationFrame(rotateSVG);
    }

    rotateSVG();

    // ==========================================
    // FLOATING SHAPES ANIMATION
    // ==========================================
    const floatingShapes = document.querySelectorAll(".floating-shape");

    floatingShapes.forEach((shape, index) => {

        let position = 0;

        setInterval(() => {
            position += 0.5;

            shape.style.transform =
                `translateY(${Math.sin(position) * 20}px)
                 translateX(${Math.cos(position) * 10}px)`;
        }, 30 + index * 10);
    });

    // ==========================================
    // BUTTON RIPPLE EFFECT
    // ==========================================
    const buttons = document.querySelectorAll(".btn, .cta-btn");

    buttons.forEach((button) => {

        button.addEventListener("click", function (e) {

            const ripple = document.createElement("span");

            ripple.classList.add("ripple");

            const rect = button.getBoundingClientRect();

            const size = Math.max(rect.width, rect.height);

            ripple.style.width = ripple.style.height =
                size + "px";

            ripple.style.left =
                e.clientX - rect.left - size / 2 + "px";

            ripple.style.top =
                e.clientY - rect.top - size / 2 + "px";

            this.appendChild(ripple);

            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
    });

    // ==========================================
    // SCROLL TO TOP
    // ==========================================
    const scrollTopBtn = document.getElementById("scrollTop");

    if (scrollTopBtn) {
        window.addEventListener("scroll", () => {
            if (window.scrollY > 400) {
                scrollTopBtn.classList.add("visible");
            } else {
                scrollTopBtn.classList.remove("visible");
            }
        });

        scrollTopBtn.addEventListener("click", () => {
            window.scrollTo({ top: 0, behavior: "smooth" });
        });
    }

    // ==========================================
    // SCROLL PROGRESS BAR
    // ==========================================
    const progressBar = document.createElement("div");

    progressBar.style.position = "fixed";
    progressBar.style.top = "0";
    progressBar.style.left = "0";
    progressBar.style.height = "4px";
    progressBar.style.width = "0%";
    progressBar.style.background =
        "linear-gradient(90deg,#d4a574,#00d4ff)";
    progressBar.style.zIndex = "99999";

    document.body.appendChild(progressBar);

    window.addEventListener("scroll", () => {

        const scrollTop =
            document.documentElement.scrollTop;

        const scrollHeight =
            document.documentElement.scrollHeight -
            document.documentElement.clientHeight;

        const progress =
            (scrollTop / scrollHeight) * 100;

        progressBar.style.width = progress + "%";
    });

});

// ==========================================
// EXTRA CSS FROM JS
// ==========================================
const style = document.createElement("style");

style.innerHTML = `

.reveal-on-scroll {
    opacity: 0;
    transform: translateY(60px);
    transition: all 1s ease;
}

.reveal-on-scroll.active {
    opacity: 1;
    transform: translateY(0);
}

.nav-menu.active {
    display: flex !important;
    position: absolute;
    top: 72px;
    right: 16px;
    left: 16px;
    flex-direction: column;
    align-items: stretch;
    gap: 0.4rem;
    background: rgba(8,14,30,0.98);
    backdrop-filter: blur(20px);
    padding: 1.25rem;
    border-radius: 18px;
    border: 1px solid rgba(240,180,41,0.2);
    box-shadow: 0 20px 50px rgba(0,0,0,0.5);
    max-height: 80vh;
    overflow-y: auto;
    z-index: 1001;
}
.nav-menu.active li { width: 100%; }
.nav-menu.active .nav-link { padding: 12px 14px; border-radius: 10px; }
.nav-menu.active .nav-link:hover { background: rgba(255,255,255,0.06); }
.nav-menu.active .nav-icon-btn { width: 100%; padding: 12px; }
.nav-menu.active .cta-btn { text-align: center; margin-top: 6px; }

.ripple {
    position: absolute;
    border-radius: 50%;
    transform: scale(0);
    animation: ripple-animation 0.6s linear;
    background: rgba(255,255,255,0.5);
}

@keyframes ripple-animation {
    to {
        transform: scale(4);
        opacity: 0;
    }
}

.project-card,
.pillar-item,
.value-card,
.team-member {
    transition: all 0.4s ease;
}

.project-card:hover,
.pillar-item:hover,
.value-card:hover,
.team-member:hover {
    transform: translateY(-10px);
}

@media(max-width: 1024px) {
    .nav-menu { display: none; }
    .hamburger { display: flex; }
}

@media(max-width: 900px) {
    .hero {
        grid-template-columns: 1fr;
        text-align: center;
    }
    .hero-visual { display: none; }
    .hero-actions { justify-content: center; }
    .hero-description { margin-left: auto; margin-right: auto; }
}

@media(max-width: 768px) {
    .projects-container,
    .pillars-grid,
    .values-grid,
    .team-grid {
        grid-template-columns: 1fr !important;
    }
}

`;


// Inject runtime styles immediately — independent of the optional logo animation
document.head.appendChild(style);

// Animated SVG logo — only runs if GSAP and the logo SVG are present
(function () {
    const stage = document.querySelector('.stage');
    const col = document.querySelector('.col');
    const box = document.querySelector('.box');
    if (typeof gsap === 'undefined' || !stage || !col || !box) return;

    for (let i = 0; i < 9; i++) {
        const b = box.cloneNode(true);
        col.append(b);
    }

    gsap.set('.box', { y: (i) => i * 10 });

    for (let i = 0; i <= 9; i++) {
        const c = col.cloneNode(true);
        gsap.set(c, { x: 10 * i, attr: { class: 'col col' + i } });
        gsap.set(c.querySelectorAll('.box'), { attr: { class: 'box' + i } });
        stage.append(c);
    }

    col.remove();

    const tl = gsap.timeline();
    tl.to('.col', {
        duration: 1.5, y: 11, ease: 'sine.inOut',
        stagger: { amount: 3, repeat: -1, yoyo: true }
    }, 0);

    for (let i = 0; i <= 9; i++) {
        tl.add(
            gsap.fromTo('.box' + i + ' *',
                { y: (j) => gsap.utils.interpolate(77, -77, j / 10), transformOrigin: '50%', scale: 0.133 },
                { y: (j) => gsap.utils.interpolate(i, -i, j / 10), scale: 0.8, duration: 1, ease: 'sine', repeat: -1, yoyo: true, yoyoEase: 'sine.in' }
            ),
            i / 10
        );
    }

    tl.play(50);
})();
