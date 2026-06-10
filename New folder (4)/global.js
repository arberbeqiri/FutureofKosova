/* =========================================================
   global.js — site-wide features
   - Dark / Light mode
   - Albanian / English toggle
   - Live stats ticker
   - Public project showcase (localStorage)
   - Newsletter fix
   - Social share
   - PWA registration
   - Who's Online (simulated)
========================================================= */

// ---- PWA ----
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js').catch(() => { });
    });
}

// ---- Dark / Light Mode ----
(function () {
    const saved = localStorage.getItem('kf-theme') || 'dark';
    document.documentElement.setAttribute('data-theme', saved);
})();

window.toggleTheme = function () {
    const root = document.documentElement;
    const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    localStorage.setItem('kf-theme', next);
    const btn = document.getElementById('themeToggle');
    if (btn) btn.innerHTML = next === 'dark'
        ? '<i class="fa-solid fa-moon"></i>'
        : '<i class="fa-solid fa-sun"></i>';
};

// =========================================================
//  FULL-PAGE TRANSLATION ENGINE (English  ⇄  Albanian)
//  Walks every text node + placeholder, translates via a
//  built-in dictionary, with an automatic API fallback that
//  is cached in localStorage (instant next time).
// =========================================================

// Built-in Albanian dictionary for the site's common phrases.
const SQ_DICT = {
    // Nav
    "HOME": "BALLINA", "PROJECTS": "PROJEKTET", "ABOUT": "RRETH NESH",
    "EVENTS": "NGJARJET", "STARTUPS": "BIZNESET", "JOBS": "PUNË", "FUTURE": "E ARDHMJA",
    "Home": "Ballina", "Projects": "Projektet", "About": "Rreth Nesh", "Events": "Ngjarjet",
    "Startups": "Bizneset", "Jobs": "Punë", "Future": "E Ardhmja", "Explore": "Eksploro",
    "Join": "Bashkohu", "Join The Future": "Bashkohu me të Ardhmen", "Join the Future": "Bashkohu me të Ardhmen",
    "← Back to Home": "← Kthehu te Ballina", "Back to Home": "Kthehu te Ballina",
    // Hero / home
    "THE FUTURE IS NOW": "E ARDHMJA ËSHTË TANI",
    "BUILDING": "DUKE NDËRTUAR", "THE": "TË", "OF": "E", "KOSOVO": "KOSOVËS",
    "Kosovo is shaping a bold digital future powered by innovation, artificial intelligence, cybersecurity, smart infrastructure, and a new generation of creators ready to transform Europe.":
        "Kosova po formëson një të ardhme dixhitale të guximshme, të fuqizuar nga inovacioni, inteligjenca artificiale, siguria kibernetike, infrastruktura inteligjente dhe një gjeneratë e re krijuesish gati të transformojnë Evropën.",
    "EXPLORE PROJECTS": "SHIKO PROJEKTET", "WATCH VISION": "SHIKO VIZIONIN",
    "START YOUR JOURNEY": "FILLO UDHËTIMIN", "LEARN MORE": "MËSO MË SHUMË", "CONTACT US": "NA KONTAKTO",
    // Stats
    "Skilled People": "Njerëz të Kualifikuar", "Growing Startups": "Biznese në Rritje",
    "Green Energy Goal": "Qëllimi i Energjisë së Gjelbër", "Global Partners": "Partnerë Globalë",
    "The Pillars": "Shtyllat", "EDUCATION": "ARSIMI", "INNOVATION": "INOVACIONI",
    "TECHNOLOGY": "TEKNOLOGJIA", "SUSTAINABILITY": "QËNDRUESHMËRIA", "UNITY": "UNITETI", "PROSPERITY": "PROSPERITETI",
    "World-class learning for tomorrow's leaders": "Mësim botëror për liderët e së nesërmes",
    "Breakthrough ideas changing the world": "Ide novatore që ndryshojnë botën",
    "Digital transformation for all": "Transformim dixhital për të gjithë",
    "Green future for generations": "E ardhme e gjelbër për gjeneratat",
    "Stronger together, always": "Më të fortë së bashku, gjithmonë",
    "Economic growth for all": "Rritje ekonomike për të gjithë",
    "The Digital Rise Of Kosovo": "Ngritja Dixhitale e Kosovës",
    "OUR VISION": "VIZIONI YNË", "Our Vision": "Vizioni Ynë",
    "Why Kosovo Has Massive Potential": "Pse Kosova Ka Potencial të Madh",
    "Young Population": "Popullsi e Re", "Tech Education": "Arsim Teknologjik", "Startup Growth": "Rritja e Bizneseve",
    "JOIN": "BASHKOHU", "MOVEMENT": "LËVIZJE", "Be part of building the future of Kosovo": "Bëhu pjesë e ndërtimit të së ardhmes së Kosovës",
    // Focus / testimonials / FAQ (home)
    "Focus Areas": "Fushat e Fokusit", "Where We're Innovating": "Ku Po Inovojmë",
    "Six high-impact sectors driving Kosovo's transformation into a regional technology leader.":
        "Gjashtë sektorë me ndikim të lartë që e shndërrojnë Kosovën në lider rajonal të teknologjisë.",
    "Artificial Intelligence": "Inteligjenca Artificiale", "Cybersecurity": "Siguria Kibernetike",
    "Green Energy": "Energjia e Gjelbër", "FinTech": "FinTech", "HealthTech": "HealthTech", "EdTech": "EdTech",
    "Voices": "Zëra", "What People Say": "Çfarë Thonë Njerëzit",
    "Founders, students, and leaders building Kosovo's digital future.":
        "Themelues, studentë dhe liderë që po ndërtojnë të ardhmen dixhitale të Kosovës.",
    "Startup Founder": "Themelues Biznesi", "Software Engineer": "Inxhinier Softueri", "Tech Investor": "Investitor Teknologjik",
    "FAQ": "PYETJET", "Frequently Asked Questions": "Pyetjet e Bëra Shpesh",
    "Everything you need to know about the movement and how to get involved.":
        "Gjithçka që duhet të dini për lëvizjen dhe si të përfshiheni.",
    // Footer
    "Platform": "Platforma", "Resources": "Burimet", "Company": "Kompania",
    "Developers": "Zhvilluesit", "Leaderboard": "Tabela", "Community": "Komuniteti",
    "Innovation Hub": "Qendra e Inovacionit", "Documentation": "Dokumentacioni",
    "About Us": "Rreth Nesh", "Partners": "Partnerët", "Contact": "Kontakti", "Privacy Policy": "Politika e Privatësisë",
    "Subscribe": "Abonohu", "Enter your email": "Shkruani email-in tuaj",
    "© 2026 Kosovo Future. Designed for innovation, technology and entrepreneurship.":
        "© 2026 Kosovo Future. Projektuar për inovacion, teknologji dhe sipërmarrje.",
    "Building the next generation of innovators, startups, AI solutions, and digital leaders shaping Kosovo's future.":
        "Duke ndërtuar gjeneratën e ardhshme të inovatorëve, bizneseve, zgjidhjeve të AI-së dhe liderëve dixhitalë që formësojnë të ardhmen e Kosovës.",
    // About
    "Who We Are": "Kush Jemi Ne", "What We Do": "Çfarë Bëjmë", "Why Join Us?": "Pse të Bashkoheni?",
    "Our Vision For 2050": "Vizioni Ynë për 2050", "Our Journey": "Udhëtimi Ynë",
    "Our Core Values": "Vlerat Tona Themelore", "Leadership": "Udhëheqja",
    "Want to Get Involved?": "Dëshironi të Përfshiheni?", "Join us in building the future of Kosovo": "Bashkohu me ne në ndërtimin e së ardhmes së Kosovës",
    "Startups": "Bizneset", "Education": "Arsimi", "Sustainability": "Qëndrueshmëria",
    // Events
    "Community Events": "Ngjarjet e Komunitetit", "Kosovo Tech": "Teknologjia e Kosovës",
    "All Events": "Të Gjitha Ngjarjet", "Register Now": "Regjistrohu Tani", "Register →": "Regjistrohu →",
    "Hackathons": "Hakatonet", "Conferences": "Konferencat", "Meetups": "Takimet", "Workshops": "Punëtoritë",
    // Startups
    "Kosovo Ecosystem": "Ekosistemi i Kosovës", "Active Startups": "Biznese Aktive",
    "Total Funding": "Financimi Total", "Jobs Created": "Vende Pune të Krijuara", "Countries Reached": "Shtete të Arritura",
    "Search startups...": "Kërko biznese...", "Seed Stage": "Faza Seed", "Pre-Seed": "Pre-Seed", "Bootstrapped": "Vetëfinancuar",
    // Jobs
    "Tech Careers": "Karriera Teknologjike", "Job Board": "Tabela e Punëve",
    "Full-time": "Kohë e plotë", "Part-time": "Kohë e pjesshme", "Internship": "Praktikë", "Remote": "Në distancë",
    "Apply": "Apliko", "Showing": "Duke shfaqur", "jobs": "punë",
    // Future
    "Kosovo Vision 2050": "Vizioni i Kosovës 2050", "Flagship Future Projects": "Projektet Kryesore të së Ardhmes",
    "The Road Ahead": "Rruga Përpara", "AI Predicts Kosovo": "AI Parashikon Kosovën",
    // Dashboard
    "Overview": "Përmbledhje", "My Projects": "Projektet e Mia", "Messages": "Mesazhet",
    "Settings": "Cilësimet", "Analytics": "Analitika", "Upload Project": "Ngarko Projekt",
    "Sign Out": "Dil", "My Profile": "Profili Im", "Total Views": "Shikime Gjithsej", "Upvotes": "Vota",
    "Global Rank": "Renditja Globale", "Recent Activity": "Aktiviteti i Fundit", "Monthly Goal": "Qëllimi Mujor",
    "Live": "Live", "In Review": "Në Shqyrtim", "Draft": "Draft", "Good morning": "Mirëmëngjes",
    "Good afternoon": "Mirëdita", "Good evening": "Mirëmbrëma", "Welcome back": "Mirë se erdhe",
    "Share a New Project": "Ndaj një Projekt të Ri", "Project Name": "Emri i Projektit",
    "Your Name": "Emri Yt", "Description": "Përshkrimi", "Category": "Kategoria",
    // Sign in
    "Hello, Friend!": "Përshëndetje, Mik!", "Welcome Back!": "Mirë se u ktheve!",
    "Sign In": "Hyr", "Sign Up": "Regjistrohu", "SIGN IN": "HYR", "SIGN UP": "REGJISTROHU",
    "Username": "Përdoruesi", "Password": "Fjalëkalimi", "Email": "Email",
    "Forgot your password?": "Harruat fjalëkalimin?"
};

// lowercase fallback index
const DICT_LOWER = {};
Object.keys(SQ_DICT).forEach(k => { DICT_LOWER[k.toLowerCase()] = SQ_DICT[k]; });

// runtime API cache
let TR_CACHE = {};
try { TR_CACHE = JSON.parse(localStorage.getItem('kf-tr-cache') || '{}'); } catch (e) { TR_CACHE = {}; }

const TR_SKIP = '#langToggle,#themeToggle,.avatar,.t-avatar,.lb-av,.lb-name,#whoOnline,#liveTicker,.live-ticker-bar,.map-pin,#terminal-output,.terminal-input,.terminal-bar,.element,.s-brand,.logo,.brand,code,pre,script,style,textarea';
let TR_NODES = null;     // [{node, en}]
let TR_PH = null;        // [{el, en}] placeholders
let TR_BRAND = /^(Kosova|Kosovo|Kosovo Future|🇽🇰 Kosovo Future|KosovoFuture)$/;

function trHasLetters(s) { return /[a-zA-ZëçËÇ]/.test(s); }

function trCapture() {
    if (TR_NODES) return;
    TR_NODES = [];
    TR_PH = [];
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
        acceptNode(node) {
            const txt = node.nodeValue;
            if (!txt || !txt.trim() || !trHasLetters(txt)) return NodeFilter.FILTER_REJECT;
            const p = node.parentElement;
            if (!p || p.closest(TR_SKIP)) return NodeFilter.FILTER_REJECT;
            if (TR_BRAND.test(txt.trim())) return NodeFilter.FILTER_REJECT;
            return NodeFilter.FILTER_ACCEPT;
        }
    });
    let n;
    while ((n = walker.nextNode())) TR_NODES.push({ node: n, en: n.nodeValue });

    document.querySelectorAll('input[placeholder], textarea[placeholder]').forEach(el => {
        TR_PH.push({ el, en: el.getAttribute('placeholder') });
    });
}

function trNorm(text) { return text.trim().replace(/\s+/g, ' '); }

function trLookup(text) {
    const lead = text.match(/^\s*/)[0];
    const trail = text.match(/\s*$/)[0];
    const core = trNorm(text);
    if (!core) return null;
    let val = SQ_DICT[core];
    if (val === undefined) val = DICT_LOWER[core.toLowerCase()];
    if (val === undefined) val = TR_CACHE[core];
    if (val === undefined) return null;
    // preserve all-caps styling
    if (core === core.toUpperCase() && /[A-Z]/.test(core)) val = val.toUpperCase();
    return lead + val + trail;
}

async function trApiTranslate(strings) {
    // translate unknown strings via MyMemory (free), cache results
    let changed = false;
    for (const s of strings) {
        if (TR_CACHE[s] !== undefined) continue;
        try {
            const res = await fetch('https://api.mymemory.translated.net/get?q=' +
                encodeURIComponent(s) + '&langpair=en|sq');
            const data = await res.json();
            const out = data && data.responseData && data.responseData.translatedText;
            if (out && out.toLowerCase() !== s.toLowerCase()) {
                TR_CACHE[s] = out;
                DICT_LOWER[s.toLowerCase()] = out;
                changed = true;
                // live-apply to any matching node / placeholder
                TR_NODES.forEach(item => {
                    if (trNorm(item.en) === s) {
                        const lead = item.en.match(/^\s*/)[0], trail = item.en.match(/\s*$/)[0];
                        item.node.nodeValue = lead + out + trail;
                    }
                });
                TR_PH.forEach(item => {
                    if (trNorm(item.en) === s) item.el.setAttribute('placeholder', out);
                });
            }
        } catch (e) { /* offline / rate-limited — keep dictionary result */ }
        await new Promise(r => setTimeout(r, 120));
    }
    if (changed) {
        try { localStorage.setItem('kf-tr-cache', JSON.stringify(TR_CACHE)); } catch (e) { }
    }
}

window.applyLang = function (lang) {
    localStorage.setItem('kf-lang', lang);
    document.documentElement.lang = lang === 'sq' ? 'sq' : 'en';

    const langBtn = document.getElementById('langToggle');
    if (langBtn) langBtn.textContent = lang === 'sq' ? '🇬🇧 EN' : '🇽🇰 SQ';

    trCapture();

    if (lang === 'en') {
        TR_NODES.forEach(item => { item.node.nodeValue = item.en; });
        TR_PH.forEach(item => { item.el.setAttribute('placeholder', item.en); });
        return;
    }

    // Albanian: dictionary/cache pass first (instant)
    const missing = new Set();
    TR_NODES.forEach(item => {
        const tr = trLookup(item.en);
        if (tr !== null) item.node.nodeValue = tr;
        else { const c = trNorm(item.en); if (c.length <= 200) missing.add(c); }
    });
    TR_PH.forEach(item => {
        const tr = trLookup(item.en);
        if (tr !== null) item.el.setAttribute('placeholder', tr.trim());
        else missing.add(trNorm(item.en));
    });

    // API fallback for the long tail (cached for next time)
    if (missing.size) trApiTranslate([...missing]);
};

// keep old name working
window.setLang = window.applyLang;

window.toggleLang = function () {
    const current = localStorage.getItem('kf-lang') || 'en';
    applyLang(current === 'en' ? 'sq' : 'en');
};

// Apply saved language on load
document.addEventListener('DOMContentLoaded', () => {
    const saved = localStorage.getItem('kf-lang') || 'en';
    setLang(saved);

    // ---- Sync theme toggle icon with saved theme ----
    const themeBtn = document.getElementById('themeToggle');
    if (themeBtn) {
        const cur = document.documentElement.getAttribute('data-theme') || 'dark';
        themeBtn.innerHTML = cur === 'light'
            ? '<i class="fa-solid fa-sun"></i>'
            : '<i class="fa-solid fa-moon"></i>';
    }

    // ---- Live Stats Ticker (homepage only) ----
    const ticker = document.getElementById('liveTicker');
    if (ticker) {
        const items = [
            '🚀 New startup launched in Prishtina',
            '💡 AI project submitted by Elira H.',
            '🏆 Kosovo ranked #1 in Balkan innovation',
            '🌍 Partnership with EU Tech Hub signed',
            '🎓 500 students joined EduKOS this week',
            '⚡ Solar project funded in Peja',
            '🤖 NeuralKS reaches 10K users',
        ];
        let idx = 0;
        ticker.textContent = items[0];
        setInterval(() => {
            ticker.style.opacity = '0';
            setTimeout(() => {
                idx = (idx + 1) % items.length;
                ticker.textContent = items[idx];
                ticker.style.opacity = '1';
            }, 400);
        }, 3500);
    }

    // ---- Public Project Showcase ----
    // If on project page, inject localStorage projects into the grid
    const pubGrid = document.getElementById('publicProjects');
    if (pubGrid) {
        const projects = JSON.parse(localStorage.getItem('kf-projects') || '[]');
        if (projects.length) {
            projects.forEach(p => {
                const card = document.createElement('div');
                card.className = 'project-card reveal-on-scroll';
                card.innerHTML = `
                    <div class="card-image"><div class="image-overlay"></div><div class="image-icon">🚀</div>
                    <span class="category-tag">${p.category || 'Innovation'}</span></div>
                    <div class="card-content">
                        <h3 class="card-title">${p.name}</h3>
                        <p class="card-description">${(p.desc || '').substring(0, 120)}...</p>
                        <div class="card-meta">
                            <span class="meta-item">👤 ${p.author}</span>
                            <span class="meta-item">📅 ${p.date}</span>
                        </div>
                    </div>`;
                pubGrid.prepend(card);
            });
        }
    }

    // ---- Save project to localStorage on FormSubmit form ----
    const pForm = document.getElementById('projectForm');
    if (pForm) {
        pForm.addEventListener('submit', () => {
            const name = pForm.querySelector('[name="Project Name"]')?.value;
            const author = pForm.querySelector('[name="Submitted By"]')?.value;
            const desc = pForm.querySelector('[name="Description"]')?.value;
            const category = pForm.querySelector('[name="Category"]')?.value;
            if (name) {
                const projects = JSON.parse(localStorage.getItem('kf-projects') || '[]');
                projects.push({ name, author, desc, category, date: new Date().toLocaleDateString() });
                localStorage.setItem('kf-projects', JSON.stringify(projects));
            }
        });
    }

    // ---- Newsletter fix (wire footer form) ----
    document.querySelectorAll('.newsletter').forEach(form => {
        const btn = form.querySelector('button');
        const inp = form.querySelector('input[type="email"]');
        if (!btn || !inp) return;
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            if (!inp.value || !inp.value.includes('@')) {
                inp.style.borderColor = '#ff5470';
                setTimeout(() => inp.style.borderColor = '', 1500);
                return;
            }
            const emails = JSON.parse(localStorage.getItem('kf-newsletter') || '[]');
            if (!emails.includes(inp.value)) {
                emails.push(inp.value);
                localStorage.setItem('kf-newsletter', JSON.stringify(emails));
            }
            btn.textContent = '✓ Subscribed!';
            btn.style.background = '#34d399';
            inp.value = '';
            setTimeout(() => { btn.textContent = 'Subscribe'; btn.style.background = ''; }, 3000);
        });
    });

    // ---- Social Share ----
    document.querySelectorAll('.share-btn[data-platform]').forEach(btn => {
        btn.addEventListener('click', () => {
            const platform = btn.dataset.platform;
            const url = encodeURIComponent(window.location.href);
            const text = encodeURIComponent('Check out Kosovo Future — building the next generation of tech innovation! 🇽🇰');
            const urls = {
                twitter: `https://twitter.com/intent/tweet?text=${text}&url=${url}`,
                linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${url}`,
                facebook: `https://www.facebook.com/sharer/sharer.php?u=${url}`,
                copy: null
            };
            if (platform === 'copy') {
                navigator.clipboard.writeText(window.location.href).then(() => {
                    btn.innerHTML = '<i class="fa-solid fa-check"></i>';
                    setTimeout(() => btn.innerHTML = '<i class="fa-solid fa-link"></i>', 2000);
                });
            } else if (urls[platform]) {
                window.open(urls[platform], '_blank', 'width=600,height=400');
            }
        });
    });

    // ---- Who's Online (dashboard only) ----
    const onlineEl = document.getElementById('whoOnline');
    if (onlineEl) {
        const names = ['Arben K.', 'Elira H.', 'Drin B.', 'Rina M.', 'Fitim G.', 'Sara L.', 'Liridon A.'];
        function randomOnline() {
            const n = 3 + Math.floor(Math.random() * 5);
            onlineEl.textContent = `${n} members online now`;
        }
        randomOnline();
        setInterval(randomOnline, 8000);
    }
});
