// VIEWPORT ERROR
function showBlueScreen(){
    const MAX_WIDTH = 900;

// BLUE SCREEN OF DEATH STYLING WITH CSS
    const style = document.createElement('style');
    style.textContent = `
        .bsod { display: none; }

        @media (max-width: ${MAX_WIDTH}px) {
            body > :not(.bsod) { display: none !important; }

            .bsod {
                display: flex;
                position: fixed;
                inset: 0;
                z-index: 99999;
                overflow: auto;
                background: #0078d7;
                color: #fff;
                font-family: "Segoe UI", "Helvetica Neue", Arial, sans-serif;
            }
            .bsod-inner { margin: auto; width: min(100%, 640px); padding: 8vw 7vw; }
            .bsod-face  { font-size: clamp(72px, 24vw, 150px); line-height: 1; margin: 0 0 4vw; }
            .bsod p     { margin: 0 0 1.2em; font-size: clamp(16px, 4.6vw, 26px); line-height: 1.35; }
            .bsod .bsod-small { font-size: clamp(12px, 3.2vw, 16px); line-height: 1.5; margin-bottom: 0.4em; }
            .bsod-skip {
                margin-top: 1.4em; padding: 8px 14px;
                border: 2px solid #fff; background: transparent; color: #fff;
                font: inherit; font-size: clamp(13px, 3.4vw, 16px);
            }
            .bsod-skip:active { background: #fff; color: #0078d7; }
        }
    `;
    document.head.appendChild(style);

    // BLUE SCREEN 
    const el = document.createElement('div'); 
    el.className = 'bsod';
    el.innerHTML = `
        <div class="bsod-inner">
            <div class="bsod-face">:(</div>
            <p>The portfolio ran into a problem. This portfolio was designed for laptops and
               desktops, so it needs to restart on a bigger device. :)</p>
            <p><span class="bsod-num">0</span>% complete</p>
            <p class="bsod-small">For the full experience, visit this portfolio on a computer or desktop.</p>
            <p class="bsod-small">Stop code: SCREEN_TOO_SMALL<br></p>
            <button class="bsod-skip" type="button">Continue anyway</button>
        </div>`;
    document.body.prepend(el); 

    /* IF THE USERS WANT TO CONTINUE ANYWAYS */ 
    el.querySelector('.bsod-skip').addEventListener('click', function() {
        style.remove();
        el.remove();
    });

    const mq = window.matchMedia(`(max-width: ${MAX_WIDTH}px)`);
    const num = el.querySelector('.bsod-num');

    // PERCENTAGE COUNT
    let n = 0; 
    setInterval(function () {
        if (!mq.matches) return; 

        const step = Math.ceil(Math.random() * 6);

        if (n >= 100) {
            n = 0;
        }else{
            n = n + step; 
            if (n > 100) {
                n = 100;
            }
        }

        num.textContent = n;
    }, 600); 
}

showBlueScreen(); 




// SCROLL REVEAL ANIMATION

document.addEventListener("DOMContentLoaded", function () {
    const revealElements = document.querySelectorAll(".reveal");

    const observer = new IntersectionObserver((entries, obs) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("is-visible");
                obs.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.15,
        rootMargin: "0px 0px -40px 0px"
    });

    revealElements.forEach(el => observer.observe(el));
});



// TYPEWRITER + SCROLL REVEAL
document.addEventListener("DOMContentLoaded", () => {
    const TYPE_SPEED = 60; // ms per letter

    // Split each heading into hidden letters. Words stay together so wrapping looks normal.
    document.querySelectorAll(".typewriter").forEach(el => {
        const text = el.textContent.trim();
        el.setAttribute("aria-label", text);
        el.textContent = "";

        const words = text.split(/\s+/);
        words.forEach((word, i) => {
            const w = document.createElement("span");
            w.className = "tw-word";
            w.setAttribute("aria-hidden", "true");
            Array.from(word).forEach(ch => {
                const c = document.createElement("span");
                c.className = "tw-char";
                c.textContent = ch;
                w.appendChild(c);
            });
            el.appendChild(w);
            if (i < words.length - 1) el.appendChild(document.createTextNode(" "));
        });
    });

    function typeIn(el) {
        const chars = el.querySelectorAll(".tw-char");
        const delay = Number(el.dataset.delay) || 0;
        let i = 0;

        function tick() {
            if (i > 0) chars[i - 1].classList.remove("is-current");
            if (i === chars.length) return;

            chars[i].classList.add("is-typed", "is-current");
            i++;

            if (i === chars.length) {
                const last = chars[i - 1];
                setTimeout(() => last.classList.remove("is-current"), 1200);
            } else {
                setTimeout(tick, TYPE_SPEED);
            }
        }
        setTimeout(tick, delay);
    }

    const observer = new IntersectionObserver((entries, obs) => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            const el = entry.target;
            if (el.classList.contains("typewriter")) typeIn(el);
            else el.classList.add("is-visible");
            obs.unobserve(el);
        });
    }, { threshold: 0.15, rootMargin: "0px 0px -40px 0px" });

    document.querySelectorAll(".reveal, .typewriter").forEach(el => observer.observe(el));
});


// CAROUSEL SLIDER
(function() {
    var section = document.getElementById("Carousel-slider");
    if (!section) return;
    var stage = section.querySelector(".Carousel-slider");
    if (!stage) return;
    var items = Array.prototype.slice.call(stage.querySelectorAll(".slider-item"));
    var prevBtn = section.querySelector(".carousel-arrow-left");
    var nextBtn = section.querySelector(".carousel-arrow-right");
    var counter = section.querySelector(".slide-counter");
    var count = items.length;
    var current = 0;

    function render() {
        items.forEach((item, i) => {
            var active = (i === current);
            item.classList.toggle("is-active", active);
            item.setAttribute("aria-hidden", !active);
        });
        if (counter) counter.textContent = (current + 1) + " / " + count;
    }

    // wraps around: after the last image comes the first
    function goTo(i) {
        current = ((i % count) + count) % count;
        render();
    }

    if (prevBtn) prevBtn.addEventListener("click", function () { goTo(current - 1); });
    if (nextBtn) nextBtn.addEventListener("click", function () { goTo(current + 1); });

    // keyboard: left / right arrows while focus is inside the slideshow
    section.addEventListener("keydown", function (e) {
        if (e.key === "ArrowLeft") goTo(current - 1);
        if (e.key === "ArrowRight") goTo(current + 1);
    });

        // swipe / drag
    var startX = null;
    stage.addEventListener("pointerdown", function (e) { startX = e.clientX; });
    stage.addEventListener("pointerup", function (e) {
        if (startX === null) return;
        var dx = e.clientX - startX;
        startX = null;
        if (Math.abs(dx) > 50) goTo(current + (dx < 0 ? 1 : -1));
    });
    stage.addEventListener("pointercancel", function () { startX = null; });
    stage.addEventListener("dragstart", function (e) { e.preventDefault(); });

    section.classList.add("js-ready");
    render();
})();


// LOADING PAGE
document.addEventListener("DOMContentLoaded", () => {
    const overlay = document.getElementById("gif-transition"); 
    const gifImg = document.getElementById("transition-img"); 
    const gifSrc = gifImg.getAttribute("src"); 

    const gifDuration = 4000; 

    document.querySelectorAll(".transition-link").forEach(link => {
        link.addEventListener("click", (e) => {
            e.preventDefault(); 
            const targetUrl = link.href; 

            gifImg.src = '';
            gifImg.src = `${gifSrc}?t=${new Date().getTime()}`;

            overlay.classList.add("active"); 

            // transition to target page
            setTimeout(() => {
                window.location.href = targetUrl; 
            }, gifDuration); 
        });
    });
});