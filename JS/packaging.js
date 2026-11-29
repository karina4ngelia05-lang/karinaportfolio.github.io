(() => {
    const modal = document.getElementById('lightbox');
    if (!modal) return;

    const titleEl = modal.querySelector('.lb-title');
    const descEl = modal.querySelector('.lb-desc');
    const img = modal.querySelector('.lb-img');
    const counter = modal.querySelector('.lb-count');

    let slides = [];
    let index = 0;

    // show the current slide
    function show() {
        img.src = slides[index];
        img.alt = `${titleEl.textContent}, page ${index + 1} of ${slides.length}`;
        counter.textContent = `${index + 1} / ${slides.length}`;
    }

    // wraps around: after the last image comes the first
    function go(step) {
        index = (index + step + slides.length) % slides.length;
        show();
    }

    // each project button fills the popup from its data attributes
    document.querySelectorAll('.win-open').forEach(btn => {
        btn.addEventListener('click', () => {
            slides = (btn.dataset.full || '')
                .split(',')
                .map(s => s.trim())
                .filter(Boolean);
            if (!slides.length) return;

            index = 0;
            titleEl.textContent = btn.dataset.title;
            descEl.textContent = btn.dataset.desc;
            show();
            modal.showModal();
        });
    });

    modal.querySelector('.lb-prev').addEventListener('click', () => go(-1));
    modal.querySelector('.lb-next').addEventListener('click', () => go(1));

    // keyboard arrows while the popup is open (Esc closes it by default)
    modal.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowLeft') go(-1);
        if (e.key === 'ArrowRight') go(1);
    });

    // close popup
    modal.querySelector('.lb-close').addEventListener('click', () => modal.close());
    modal.addEventListener('click', (e) => {
        if (e.target === modal) modal.close();   // click outside the window
    });
    modal.addEventListener('close', () => {
        img.removeAttribute('src');
    });
})();