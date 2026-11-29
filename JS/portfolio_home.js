// CAROUSEL
(function () {
    var section = document.getElementById("Carousel-slider");
    var stage = document.querySelector(".Carousel-slider");
    if (!section || !stage) return;
 
    var items = Array.prototype.slice.call(stage.querySelectorAll(".slider-item"));
    var prevBtn = section.querySelector(".carousel-arrow-left");
    var nextBtn = section.querySelector(".carousel-arrow-right");
    var heartsBox = section.querySelector(".carousel-hearts");
    var count = items.length;
    var hearts = [];
 
    // start on the card marked is-active in the HTML (or the first one)
    var current = Math.max(0, items.findIndex(function (el) { return el.classList.contains("is-active"); }));
 
    // one heart per card
    if (heartsBox) {
        items.forEach(function (item, i) {
            var img = item.querySelector("img");
            var heart = document.createElement("button");
            heart.type = "button";
            heart.className = "carousel-heart";
            heart.setAttribute("aria-label", "Show " + (img && img.alt ? img.alt : "project " + (i + 1)));
            heart.addEventListener("click", function () { goTo(i); });
            heartsBox.appendChild(heart);
            hearts.push(heart);
        });
    }
 
    // Shortest signed distance from the centre card, so the carousel loops forever
    function offset(i) {
        var d = (i - current) % count;
        if (d > count / 2) d -= count;
        if (d < -count / 2) d += count;
        return Math.max(-3, Math.min(3, d));
    }
 
    function render() {
        items.forEach(function (item, i) {
            var pos = offset(i);
            item.setAttribute("data-pos", pos);
            item.classList.toggle("is-active", i === current);
            item.setAttribute("aria-hidden", Math.abs(pos) > 2 ? "true" : "false");
            item.tabIndex = Math.abs(pos) > 2 ? -1 : 0;
        });
        hearts.forEach(function (heart, i) {
            heart.classList.toggle("is-active", i === current);
        });
    }
 
    function goTo(i) {
        current = ((i % count) + count) % count;
        render();
    }
 
    if (prevBtn) prevBtn.addEventListener("click", function () { goTo(current - 1); });
    if (nextBtn) nextBtn.addEventListener("click", function () { goTo(current + 1); });
 
    // Clicking a side card brings it to the centre; clicking the centre card opens its page
    items.forEach(function (item, i) {
        item.addEventListener("click", function (e) {
            if (swiped) { e.preventDefault(); return; }
            if (i !== current) { e.preventDefault(); goTo(i); }
        });
    });
 
    // Keyboard: left / right arrows while focus is inside the carousel
    section.addEventListener("keydown", function (e) {
        if (e.key === "ArrowLeft") { goTo(current - 1); }
        if (e.key === "ArrowRight") { goTo(current + 1); }
    });
 
    // Swipe / drag
    var startX = null;
    var swiped = false;
    stage.addEventListener("pointerdown", function (e) { startX = e.clientX; swiped = false; });
    stage.addEventListener("pointerup", function (e) {
        if (startX === null) return;
        var dx = e.clientX - startX;
        startX = null;
        if (Math.abs(dx) > 50) {
            swiped = true;
            goTo(current + (dx < 0 ? 1 : -1));
            setTimeout(function () { swiped = false; }, 0);
        }
    });
    stage.addEventListener("pointercancel", function () { startX = null; });
    stage.addEventListener("dragstart", function (e) { e.preventDefault(); });
 
    render();
})();
 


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


// LOADING PAGE
document.addEventListener("DOMContentLoaded", () => {
    const overlay = document.getElementById("gif-transition"); 
    const gifImg = document.getElementById("transition-img"); 
    if (!overlay || !gifImg) return; 

    const gifSrc = gifImg.getAttribute("src");
    const gifDuration = 4000; 
    let navTimer = null;
    
    function hideOverlay() {
        clearTimeout(navTimer);
        navTimer = null;
        overlay.classList.remove("active");
        gifImg.removeAttribute("src");   // stop the gif from looping
    }

    document.querySelectorAll(".transition-link").forEach(link => {
        link.addEventListener("click", (e) => {
            if (link.classList.contains("slider-item") && !link.classList.contains("is-active")) return;
            if (e.defaultPrevented) return;

            e.preventDefault(); 
            if (navTimer) return;

            const targetUrl = link.href;      
            gifImg.src = `${gifSrc}?t=${new Date().getTime()}`;
            overlay.classList.add("active"); 

            // transition to target page
            navTimer = setTimeout(() => {
                window.location.href = targetUrl; 
            }, gifDuration); 
        });
    });

    // HIDE LOADING GIF
    window.addEventListener("pageshow", (e) => {
        if (e.persisted || overlay.classList.contains("active")) hideOverlay();
    });
});


// ALWAYS START AT THE TOP
if ("scrollRestoration" in history) {
    history.scrollRestoration = "manual"; // gets rid of last position the users were in
}

function scrollToTop() {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
}
scrollToTop();
window.addEventListener("pageshow", scrollToTop);

if (location.hash) {
    history.replaceState(null, "", location.pathname + location.search);
}
