// ========================================================
// FUTURE OF KOSOVO — interactions
// ========================================================

// --------------------------------------------------------
// 1. AI TERMINAL
// --------------------------------------------------------
const responses = {
    "prishtina": {
        text: "AI: Prishtina 2050 do të bëhet zemra teknologjike e Kosovës. Qyteti do të ketë shërbime qeveritare të fuqizuara nga AI, transport publik autonom dhe rrokaqiej të gjelbër inteligjentë.",
        image: "https://images.unsplash.com/photo-1623018035782-b269248df916?q=80&w=600&auto=format&fit=crop"
    },
    "prizren": {
        text: "AI: Prizren 2050 do të jetë kryeqyteti i turizmit inteligjent. Vizitorët do të eksplorojnë monumentet historike përmes realitetit të shtuar (AR) dhe udhërrëfyesve digjitalë.",
        image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?q=80&w=600&auto=format&fit=crop"
    },
    "peja": {
        text: "AI: Peja 2050 do të udhëheqë transformimin e gjelbër të Kosovës. Parqe të mëdha solare dhe eko-turizmi i avancuar në Rugovë do të fuqizojnë ekonominë e qëndrueshme.",
        image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=80&w=600&auto=format&fit=crop"
    },
    "gjilan": {
        text: "AI: Gjilan 2050 do të jetë qendra e robotikës dhe prodhimit të avancuar. Fabrikat e qytetit do të përdorin automatizimin e plotë dhe inteligjencën artificiale.",
        image: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?q=80&w=600&auto=format&fit=crop"
    },
    "ferizaj": {
        text: "AI: Ferizaj 2050 do të shërbejë si qendër kryesore e logjistikës dhe transportit inteligjent në Ballkan, me rrjete dërgesash autonome dhe trena ultra të shpejtë.",
        image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=600&auto=format&fit=crop"
    },
    "mitrovica": {
        text: "AI: Mitrovica 2050 do të jetë simbol i inovacionit industrial dhe bashkëpunimit teknologjik, duke hapur parqe të mëdha shkencore dhe laboratore të avancuara.",
        image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=600&auto=format&fit=crop"
    },
    "gjakova": {
        text: "AI: Gjakova 2050 do të njihet për industritë kreative, inovacionin dhe mbështetjen e jashtëzakonshme për startup-et e të rinjve në fushën e teknologjisë.",
        image: "https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?q=80&w=600&auto=format&fit=crop"
    },
    "kosovo": {
        text: "AI: Deri në vitin 2050, Kosova pritet të jetë lider i sipërmarrjes digjitale në Europën Juglindore. AI, siguria kibernetike dhe energjia e pastër do të transformojnë vendin.",
        image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=600&auto=format&fit=crop"
    }
};

function askAI() {
    const input = document.getElementById("userInput");
    const output = document.getElementById("terminal-output");

    if (!input || !output) return;

    const question = input.value.trim();
    if (question === "") return;

    output.innerHTML += `
        <div style="color: #fff; opacity: 0.8; margin-top: 15px; font-weight: bold;">
            > ${question}
        </div>
    `;

    let lowerQuestion = question.toLowerCase();
    let matchedKey = null;

    for (const key in responses) {
        if (lowerQuestion.includes(key)) {
            matchedKey = key;
            break;
        }
    }

    const aiLine = document.createElement("div");
    aiLine.className = "ai-line";
    aiLine.style.color = "#00ff66";
    aiLine.style.marginBottom = "10px";
    output.appendChild(aiLine);

    if (matchedKey) {
        const data = responses[matchedKey];
        typeText(data.text, aiLine, output, () => {
            const img = document.createElement("img");
            img.src = data.image;
            img.className = "terminal-img";
            output.appendChild(img);

            setTimeout(() => {
                output.scrollTop = output.scrollHeight;
            }, 50);
        });
    } else {
        typeText("AI: Nuk kam informacion specifik për këtë lokacion. Provo të shkruash Prishtina, Prizren, Peja, Gjilan, Ferizaj, Gjakova, Mitrovica ose Kosova.", aiLine, output);
    }

    input.value = "";
    output.scrollTop = output.scrollHeight;
}

function typeText(text, element, container, callback) {
    let i = 0;
    element.innerHTML = "";
    const typing = setInterval(() => {
        element.innerHTML += text.charAt(i);
        i++;
        container.scrollTop = container.scrollHeight;
        if (i >= text.length) {
            clearInterval(typing);
            if (callback) callback();
        }
    }, 15);
}

document.addEventListener("DOMContentLoaded", () => {
    const userInput = document.getElementById("userInput");
    if (userInput) {
        userInput.addEventListener("keypress", function (event) {
            if (event.key === "Enter") {
                askAI();
            }
        });
    }

    // Reveal roadmap steps on scroll
    const revealEls = document.querySelectorAll(".reveal-up");
    if (revealEls.length) {
        const io = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("in-view");
                    io.unobserve(entry.target);
                }
            });
        }, { threshold: 0.2 });
        revealEls.forEach((el) => io.observe(el));
    }
});

// --------------------------------------------------------
// 2. ANIMATED SHADER BACKGROUND + GSAP ENTRANCE
//    (guarded so the page still works if a CDN fails)
// --------------------------------------------------------
try {
    const root = document.documentElement;
    const toggle = document.getElementById("themeToggle");

    // Theme toggling itself is handled by global.js (toggleTheme()).
    // Here we only keep the shader background in sync with the active theme.
    function syncShaderTheme() {
        if (window.uniforms && uniforms.u_theme) {
            uniforms.u_theme.value = root.getAttribute("data-theme") === "light" ? 1.0 : 0.0;
        }
    }
    if (toggle) {
        toggle.addEventListener("click", () => {
            // run after global.js has flipped the attribute
            setTimeout(() => {
                if (typeof gsap !== 'undefined') {
                    gsap.fromTo("body", { opacity: 0.85 }, { opacity: 1, duration: 0.5 });
                }
                syncShaderTheme();
            }, 0);
        });
    }
    // initialise on load to match saved preference
    setTimeout(syncShaderTheme, 100);

    if (typeof gsap !== 'undefined') {
        gsap.from(".sidebar", { x: -50, opacity: 0, duration: 1.2, ease: "power4.out" });
        gsap.from(".hero-section", { y: 30, opacity: 0, duration: 1, delay: 0.2, ease: "power3.out" });
        gsap.from(".bento-card", { y: 50, opacity: 0, duration: 0.8, stagger: 0.1, delay: 0.4, ease: "back.out(1.2)" });
    }

    const canvas = document.getElementById("canvas-bg");
    if (canvas && typeof THREE !== 'undefined') {
        const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

        const scene = new THREE.Scene();
        const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

        window.uniforms = {
            u_time: { value: 0 },
            u_res: { value: new THREE.Vector2(window.innerWidth, window.innerHeight) },
            u_theme: { value: 0.0 }
        };

        const material = new THREE.ShaderMaterial({
            uniforms: uniforms,
            vertexShader: `
            varying vec2 vUv;
            void main() {
              vUv = uv;
              gl_Position = vec4(position, 1.0);
            }
          `,
            fragmentShader: `
            uniform float u_time;
            uniform vec2 u_res;
            uniform float u_theme;
            varying vec2 vUv;

            float random (in vec2 _st) {
                return fract(sin(dot(_st.xy, vec2(12.9898,78.233)))*43758.5453123);
            }

            float noise (in vec2 _st) {
                vec2 i = floor(_st);
                vec2 f = fract(_st);
                float a = random(i);
                float b = random(i + vec2(1.0, 0.0));
                float c = random(i + vec2(0.0, 1.0));
                float d = random(i + vec2(1.0, 1.0));
                vec2 u = f * f * (3.0 - 2.0 * f);
                return mix(a, b, u.x) + (c - a)* u.y * (1.0 - u.x) + (d - b) * u.x * u.y;
            }

            float fbm ( in vec2 _st) {
                float v = 0.0;
                float a = 0.5;
                vec2 shift = vec2(100.0);
                mat2 rot = mat2(cos(0.5), sin(0.5), -sin(0.5), cos(0.50));
                for (int i = 0; i < 5; ++i) {
                    v += a * noise(_st);
                    _st = rot * _st * 2.0 + shift;
                    a *= 0.5;
                }
                return v;
            }

            void main() {
                vec2 st = gl_FragCoord.xy/u_res.xy;
                st.x *= u_res.x/u_res.y;

                vec3 color = vec3(0.0);

                vec2 q = vec2(0.);
                q.x = fbm( st + 0.00*u_time);
                q.y = fbm( st + vec2(1.0));

                vec2 r = vec2(0.);
                r.x = fbm( st + 1.0*q + vec2(1.7,9.2)+ 0.15*u_time );
                r.y = fbm( st + 1.0*q + vec2(8.3,2.8)+ 0.126*u_time);

                float f = fbm(st+r);

                vec3 dark1 = vec3(0.02, 0.05, 0.12);
                vec3 dark2 = vec3(0.04, 0.09, 0.20);
                vec3 darkAccent = vec3(0.0, 0.55, 0.85);
                vec3 goldAccent = vec3(0.94, 0.71, 0.16);

                vec3 light1 = vec3(0.95, 0.95, 0.98);
                vec3 light2 = vec3(0.9, 0.92, 1.0);
                vec3 lightAccent = vec3(0.4, 0.6, 1.0);

                vec3 c1 = mix(dark1, light1, u_theme);
                vec3 c2 = mix(dark2, light2, u_theme);
                vec3 cAccent = mix(darkAccent, lightAccent, u_theme);

                color = mix(c1, c2, length(q));
                color = mix(color, cAccent, clamp(length(r) * 0.5, 0.0, 1.0));
                color = mix(color, goldAccent, pow(f, 3.0) * 0.25 * (1.0 - u_theme));

                gl_FragColor = vec4(color, 1.0);
            }
          `
        });

        const plane = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), material);
        scene.add(plane);

        function resize() {
            const w = window.innerWidth;
            const h = window.innerHeight;
            renderer.setSize(w, h);
            if (uniforms.u_res.value) uniforms.u_res.value.set(w, h);
        }
        window.addEventListener("resize", resize);
        resize();

        function animate(t) {
            requestAnimationFrame(animate);
            uniforms.u_time.value = t * 0.001;
            renderer.render(scene, camera);
        }
        animate(0);
    }
} catch (err) {
    console.warn("Three.js / GSAP failed to load, but the page still works.", err);
}
