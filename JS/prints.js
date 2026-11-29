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


// POP UP WORKS
(() => {
    const box = document.getElementById('lightbox');
    if (!box) return;                       // stops quietly if the popup isn't on the page

    const imgEl   = box.querySelector('.lb-img');
    const titleEl = box.querySelector('.lb-title');
    const countEl = box.querySelector('.lb-count');
    const descEl  = box.querySelector('.lb-desc');
    const lbPrev  = box.querySelector('.lb-prev');
    const lbNext  = box.querySelector('.lb-next');
    const stage   = box.querySelector('.lb-stage');
    const items   = [...document.querySelectorAll('.print-item')];

    imgEl.draggable = false;                

    let pages = [];                         
    let page  = 0;
    
    // SHOWING CURRENT MAGAZINE PAGE
        function render() {
        imgEl.src = pages[page];

        const multi = pages.length > 1;
        countEl.textContent = multi ? `${page + 1} / ${pages.length}` : '';
        lbPrev.hidden = lbNext.hidden = !multi;      // posters have one image, so no arrows
        lbPrev.disabled = page === 0;                // grey out at the first page
        lbNext.disabled = page === pages.length - 1; // grey out at the last page

        // load the neighbouring pages quietly so turning feels instant
        [page - 1, page + 1].forEach(i => {
            if (pages[i]) new Image().src = pages[i];
        });
    }

    // FLIP PAGES
        function turn(step) {
        const target = page + step;
        if (target < 0 || target >= pages.length) return;   // don't go past either end
        page = target;
        render();
    }
        items.forEach(btn => {
        btn.addEventListener('click', () => {
            const thumb = btn.querySelector('img');
            const d = btn.dataset;

            pages = d.folder
                ? Array.from({ length: Number(d.count) }, (_, i) =>
                      `${d.folder}/${String(i + 1).padStart(2, '0')}.${d.ext || 'jpg'}`)
                : [d.full || thumb.src];

            page = 0;                                   // always start on the cover
            imgEl.alt = thumb.alt;
            titleEl.textContent = d.title || thumb.alt;
            descEl.textContent  = d.desc || '';
            render();
            box.showModal();                            // in front of the page, with the dimmed background
        });
    });
        lbPrev.addEventListener('click', () => turn(-1));
    lbNext.addEventListener('click', () => turn(1));

    box.querySelector('.lb-close').addEventListener('click', () => box.close());
    box.addEventListener('click', (e) => { if (e.target === box) box.close(); });   // click the dark area

})();