document.addEventListener('DOMContentLoaded', () => {
    const loadingIcon = document.getElementById('loadingIcon');
    if (!loadingIcon) return;

    let touchY = null;

    document.body.addEventListener('touchstart', (event) => {
        touchY = event.touches[0]?.screenY ?? null;
    }, { passive: true });

    document.body.addEventListener('touchmove', (event) => {
        const screenY = event.touches[0]?.screenY;
        if (touchY === null || screenY === undefined || loadingIcon.classList.contains('loading')) return;

        if (screenY - touchY > 120 && window.scrollY < 50) {
            loadingIcon.classList.add('loading');
            setTimeout(() => loadingIcon.classList.remove('loading'), 2000);
        }
    }, { passive: true });

    document.body.addEventListener('touchend', () => {
        touchY = null;
        if (!loadingIcon.classList.contains('loading')) {
            loadingIcon.style.top = '-100px';
        }
    }, { passive: true });
}, { once: true });
