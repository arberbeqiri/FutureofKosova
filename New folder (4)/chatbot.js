/* =========================================================
   chatbot.js — "Kosova AI" floating assistant (Google Gemini)
   ---------------------------------------------------------
   Static-site friendly: calls the Gemini REST API from the
   browser. Self-injects its widget + styles on every page.

   ⚠️  SECURITY: an API key placed in client-side code is
   visible to visitors. Restrict your key by HTTP referrer in
   Google Cloud Console, or proxy it through a serverless
   function for production. For a demo this is fine.
========================================================= */
(function () {
    "use strict";

    // ----- CONFIG ----------------------------------------------------------
    // Option 1: paste your key here.   Option 2: leave "" and the widget
    // will ask for it once and remember it in localStorage.
    // ⚠️ Never hardcode your API key here — it would be visible to every visitor.
    // Leave it empty; the widget asks for the key once and stores it in the
    // visitor's own browser (localStorage). For production, use a serverless proxy.
    const GEMINI_API_KEY = "";
    const MODEL = "gemini-2.5-flash";   // change to any model you have access to

    const SYSTEM_PROMPT =
        "You are 'Kosova AI', the friendly assistant for the Kosovo Future website — " +
        "a platform about Kosovo's technology, startups, innovation, events, jobs and digital future. " +
        "Answer clearly and concisely. You can reply in English or Albanian, matching the user's language. " +
        "If asked about the site, mention sections like Projects, Events, Startups, Jobs and the dashboard. " +
        "Keep answers helpful and a few sentences unless more detail is requested.";

    const getKey = () => GEMINI_API_KEY || localStorage.getItem("gemini-key") || "";

    // conversation history for multi-turn context
    const history = [];

    // ----- STYLES ----------------------------------------------------------
    const css = `
    #kfChatBtn{position:fixed;bottom:24px;right:24px;width:60px;height:60px;border-radius:50%;
        border:none;cursor:pointer;z-index:10000;display:grid;place-items:center;font-size:1.5rem;
        color:#060e1f;background:linear-gradient(135deg,#f0b429,#e07c00);
        box-shadow:0 10px 30px rgba(240,180,41,.45);transition:transform .3s ease,box-shadow .3s ease;}
    #kfChatBtn:hover{transform:translateY(-4px) scale(1.05);box-shadow:0 16px 38px rgba(240,180,41,.6);}
    #kfChatBtn.open{transform:rotate(90deg);}
    .scroll-top{bottom:100px !important;}

    #kfChat{position:fixed;bottom:96px;right:24px;width:380px;max-width:calc(100vw - 32px);
        height:540px;max-height:calc(100vh - 140px);z-index:10000;display:none;flex-direction:column;
        border-radius:20px;overflow:hidden;font-family:'Inter','Segoe UI',sans-serif;
        background:rgba(10,18,34,.96);border:1px solid rgba(255,255,255,.1);
        backdrop-filter:blur(20px);box-shadow:0 30px 70px rgba(0,0,0,.6);
        opacity:0;transform:translateY(20px) scale(.98);transition:opacity .25s ease,transform .25s ease;}
    #kfChat.show{display:flex;opacity:1;transform:none;}

    .kf-head{display:flex;align-items:center;gap:12px;padding:16px 18px;
        background:linear-gradient(135deg,rgba(240,180,41,.16),rgba(0,229,255,.08));
        border-bottom:1px solid rgba(255,255,255,.08);}
    .kf-ava{width:38px;height:38px;border-radius:50%;display:grid;place-items:center;flex-shrink:0;
        background:linear-gradient(135deg,#f0b429,#e07c00);color:#060e1f;font-size:1.05rem;}
    .kf-head h4{margin:0;font-family:'Space Grotesk',sans-serif;font-size:1rem;color:#f0f4ff;}
    .kf-head p{margin:0;font-size:.72rem;color:#34d399;display:flex;align-items:center;gap:5px;}
    .kf-head p::before{content:"";width:7px;height:7px;border-radius:50%;background:#34d399;box-shadow:0 0 8px #34d399;}
    .kf-x{margin-left:auto;background:none;border:none;color:#8fa6c8;font-size:1.2rem;cursor:pointer;line-height:1;}
    .kf-x:hover{color:#fff;}

    #kfMsgs{flex:1;overflow-y:auto;padding:18px;display:flex;flex-direction:column;gap:12px;}
    #kfMsgs::-webkit-scrollbar{width:6px;}
    #kfMsgs::-webkit-scrollbar-thumb{background:rgba(240,180,41,.4);border-radius:10px;}
    .kf-msg{max-width:85%;padding:11px 15px;border-radius:16px;font-size:.9rem;line-height:1.55;white-space:pre-wrap;word-wrap:break-word;}
    .kf-msg.bot{align-self:flex-start;background:rgba(255,255,255,.06);color:#e6edf8;border:1px solid rgba(255,255,255,.08);border-bottom-left-radius:5px;}
    .kf-msg.user{align-self:flex-end;background:linear-gradient(135deg,#f0b429,#e07c00);color:#060e1f;font-weight:500;border-bottom-right-radius:5px;}
    .kf-msg.note{align-self:center;background:rgba(0,229,255,.08);border:1px solid rgba(0,229,255,.25);color:#9fdcff;font-size:.8rem;text-align:center;max-width:100%;}
    .kf-msg b{font-weight:700;}
    .kf-typing{display:flex;gap:4px;align-self:flex-start;padding:14px 16px;background:rgba(255,255,255,.06);border-radius:16px;border-bottom-left-radius:5px;}
    .kf-typing span{width:7px;height:7px;border-radius:50%;background:#8fa6c8;animation:kfBlink 1.2s infinite;}
    .kf-typing span:nth-child(2){animation-delay:.2s;}
    .kf-typing span:nth-child(3){animation-delay:.4s;}
    @keyframes kfBlink{0%,60%,100%{opacity:.25;transform:translateY(0);}30%{opacity:1;transform:translateY(-4px);}}

    .kf-suggest{display:flex;flex-wrap:wrap;gap:7px;padding:0 18px 12px;}
    .kf-chip{font-size:.76rem;padding:7px 12px;border-radius:30px;cursor:pointer;
        background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.12);color:#9fb2cf;transition:all .2s;}
    .kf-chip:hover{border-color:#f0b429;color:#f0b429;}

    .kf-input{display:flex;gap:8px;padding:14px;border-top:1px solid rgba(255,255,255,.08);background:rgba(255,255,255,.02);}
    .kf-input input{flex:1;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.1);
        border-radius:24px;padding:12px 16px;color:#f0f4ff;font-family:inherit;font-size:.9rem;outline:none;}
    .kf-input input:focus{border-color:rgba(0,229,255,.45);}
    .kf-send{width:44px;height:44px;border-radius:50%;border:none;cursor:pointer;flex-shrink:0;
        background:linear-gradient(135deg,#f0b429,#e07c00);color:#060e1f;font-size:1rem;transition:transform .2s;}
    .kf-send:hover{transform:scale(1.08);}
    .kf-send:disabled{opacity:.5;cursor:wait;}

    [data-theme="light"] #kfChat{background:rgba(255,255,255,.97);border-color:rgba(0,0,0,.1);}
    [data-theme="light"] .kf-head h4{color:#0d1424;}
    [data-theme="light"] .kf-msg.bot{background:rgba(0,0,0,.04);color:#1a2438;border-color:rgba(0,0,0,.08);}
    [data-theme="light"] .kf-input input{background:rgba(0,0,0,.04);color:#0d1424;border-color:rgba(0,0,0,.12);}
    [data-theme="light"] .kf-chip{background:rgba(0,0,0,.04);color:#4a6080;}

    @media(max-width:480px){#kfChat{right:12px;left:12px;width:auto;bottom:88px;}#kfChatBtn{right:16px;bottom:16px;}}
    `;
    const styleEl = document.createElement("style");
    styleEl.textContent = css;
    document.head.appendChild(styleEl);

    // ----- WIDGET DOM ------------------------------------------------------
    const btn = document.createElement("button");
    btn.id = "kfChatBtn";
    btn.setAttribute("aria-label", "Open AI chat");
    btn.innerHTML = '<i class="fa-solid fa-robot"></i>';

    const panel = document.createElement("div");
    panel.id = "kfChat";
    panel.innerHTML = `
        <div class="kf-head">
            <div class="kf-ava"><i class="fa-solid fa-robot"></i></div>
            <div>
                <h4>Kosova AI</h4>
                <p>Online · powered by Gemini</p>
            </div>
            <button class="kf-x" aria-label="Close">&times;</button>
        </div>
        <div id="kfMsgs"></div>
        <div class="kf-suggest" id="kfSuggest">
            <span class="kf-chip">What is Kosovo Future?</span>
            <span class="kf-chip">Show me startups</span>
            <span class="kf-chip">Si të ngarkoj një projekt?</span>
        </div>
        <form class="kf-input" id="kfForm">
            <input type="text" id="kfInput" placeholder="Ask Kosova AI anything..." autocomplete="off">
            <button class="kf-send" type="submit" aria-label="Send"><i class="fa-solid fa-paper-plane"></i></button>
        </form>`;

    document.body.appendChild(btn);
    document.body.appendChild(panel);

    const msgs = panel.querySelector("#kfMsgs");
    const input = panel.querySelector("#kfInput");
    const form = panel.querySelector("#kfForm");
    const sendBtn = panel.querySelector(".kf-send");
    const suggest = panel.querySelector("#kfSuggest");

    // ----- HELPERS ---------------------------------------------------------
    function esc(s) {
        return s.replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
    }
    function format(s) {
        return esc(s).replace(/\*\*(.+?)\*\*/g, "<b>$1</b>").replace(/\n/g, "<br>");
    }
    function addMsg(text, who) {
        const d = document.createElement("div");
        d.className = "kf-msg " + who;
        d.innerHTML = who === "user" ? esc(text) : format(text);
        msgs.appendChild(d);
        msgs.scrollTop = msgs.scrollHeight;
        return d;
    }
    function typing(on) {
        let t = msgs.querySelector(".kf-typing");
        if (on && !t) {
            t = document.createElement("div");
            t.className = "kf-typing";
            t.innerHTML = "<span></span><span></span><span></span>";
            msgs.appendChild(t);
            msgs.scrollTop = msgs.scrollHeight;
        } else if (!on && t) { t.remove(); }
    }

    let greeted = false;
    function open() {
        panel.classList.add("show");
        btn.classList.add("open");
        btn.innerHTML = '<i class="fa-solid fa-xmark"></i>';
        if (!greeted) {
            greeted = true;
            addMsg("Hi! 👋 I'm Kosova AI. Ask me anything about Kosovo's tech scene, startups, events, or this platform.", "bot");
            if (!getKey()) {
                addMsg("⚙️ To chat, a Google Gemini API key is needed. Click the send button once and I'll ask you to paste it (stored only in your browser).", "note");
            }
        }
        setTimeout(() => input.focus(), 250);
    }
    function close() {
        panel.classList.remove("show");
        btn.classList.remove("open");
        btn.innerHTML = '<i class="fa-solid fa-robot"></i>';
    }
    btn.addEventListener("click", () => panel.classList.contains("show") ? close() : open());
    panel.querySelector(".kf-x").addEventListener("click", close);

    suggest.addEventListener("click", e => {
        if (e.target.classList.contains("kf-chip")) {
            input.value = e.target.textContent;
            form.requestSubmit();
        }
    });

    // ----- GEMINI CALL -----------------------------------------------------
    async function askGemini(prompt) {
        let key = getKey();
        if (!key) {
            key = window.prompt("Paste your Google Gemini API key (kept only in this browser):") || "";
            if (key) localStorage.setItem("gemini-key", key.trim());
            else { addMsg("No key entered — I can't reach Gemini without one. Get a free key at aistudio.google.com/apikey", "note"); return; }
            key = key.trim();
        }

        history.push({ role: "user", parts: [{ text: prompt }] });
        typing(true);
        sendBtn.disabled = true;

        try {
            const res = await fetch(
                `https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent?key=${encodeURIComponent(key)}`,
                {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({
                        systemInstruction: { parts: [{ text: SYSTEM_PROMPT }] },
                        contents: history,
                        generationConfig: { temperature: 0.7, maxOutputTokens: 800 }
                    })
                }
            );
            const data = await res.json();
            typing(false);

            if (!res.ok) {
                const m = (data && data.error && data.error.message) || ("HTTP " + res.status);
                addMsg("⚠️ " + m, "note");
                if (res.status === 400 || res.status === 403) {
                    localStorage.removeItem("gemini-key");
                    addMsg("That key was rejected — I cleared it. Try sending again to re-enter a valid key.", "note");
                }
                history.pop();
                return;
            }

            const parts = data?.candidates?.[0]?.content?.parts;
            const text = parts ? parts.map(p => p.text || "").join("").trim() : "";
            if (text) {
                history.push({ role: "model", parts: [{ text }] });
                addMsg(text, "bot");
            } else {
                addMsg("Hmm, I didn't get a response. Try rephrasing your question.", "note");
                history.pop();
            }
        } catch (err) {
            typing(false);
            addMsg("⚠️ Network error reaching Gemini. Check your connection and that your API key allows this site.", "note");
            history.pop();
        } finally {
            sendBtn.disabled = false;
        }
    }

    form.addEventListener("submit", e => {
        e.preventDefault();
        const text = input.value.trim();
        if (!text) return;
        addMsg(text, "user");
        input.value = "";
        suggest.style.display = "none";
        askGemini(text);
    });
})();
