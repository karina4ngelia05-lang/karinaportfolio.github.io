(() => {
    // Gallery initialization code
    const box = document.getElementById("lightbox");
    if (!box) return;

    const imgEl = box.querySelector(".lb-img");
    const titleEl = box.querySelector(".lb-title");
    const descEl = box.querySelector(".lb-desc");
    // Every clickable image in the gallery has a data-title and data-desc attribute
    const items = [...document.querySelectorAll(".win-open")];
    let current = 0; 

    // POPUP
    function show(i) {
        current = (i + items.length) % items.length;
        const btn = items[current];
        const thumb = btn.querySelector("img");

        imgEl.src = btn.dataset.full || thumb.src;
        imgEl.alt = thumb.alt;
        titleEl.textContent = btn.dataset.title || thumb.alt;
        descEl.textContent = btn.dataset.desc || "";
    }

    // OPEN
    items.forEach((btn, i) => {
        btn.addEventListener("click", () => {
            show(i);
            box.showModal(); //puts the lightbox in front of the page and activates the dimmed background
        });
    });

    // CLOSE
    box.querySelector(".lb-close").addEventListener("click", () => box.close());

    // NAVIGATION
    box.querySelector(".lb-prev").addEventListener("click", () => {
        show(current - 1);
    });
    box.querySelector(".lb-next").addEventListener("click", () => {
        show(current + 1);
    });

    // CLICK OUTSIDE TO CLOSE
    box.addEventListener("click", (e) => {
        if (e.target === box) box.close();
    });
})();