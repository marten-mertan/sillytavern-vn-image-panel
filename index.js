(() => {
    'use strict';

    const PANEL_ID = 'vn-image-panel';
    const DEBOUNCE_MS = 150;
    let currentSrc = '';
    let timer = null;

    function getPanel() {
        let panel = document.getElementById(PANEL_ID);
        if (!panel) {
            panel = document.createElement('div');
            panel.id = PANEL_ID;
            document.body.appendChild(panel);
        }
        return panel;
    }

    function findLatestSrc() {
        const chat = document.getElementById('chat');
        if (!chat) return '';
        const imgs = chat.querySelectorAll('.mes .mes_block img');
        for (let i = imgs.length - 1; i >= 0; i--) {
            const img = imgs[i];
            if (img.closest('.avatar, .mes_buttons, .name_text, .ch_name')) continue;
            const src = img.getAttribute('src') || img.currentSrc;
            if (src) return src;
        }
        return '';
    }

    function update() {
        const panel = getPanel();
        const src = findLatestSrc();

        if (!src) {
            currentSrc = '';
            panel.classList.remove('vn-visible');
            panel.textContent = '';
            return;
        }
        if (src === currentSrc) {
            panel.classList.add('vn-visible');
            return;
        }

        currentSrc = src;
        const next = new Image();
        next.className = 'vn-img';
        next.onload = () => {
            if (src !== currentSrc) return;
            const olds = Array.from(panel.querySelectorAll('.vn-img'));
            panel.appendChild(next);
            panel.classList.add('vn-visible');
            requestAnimationFrame(() => next.classList.add('vn-in'));
            setTimeout(() => olds.forEach(el => el.remove()), 700);
        };
        next.src = src;
    }

    function schedule() {
        clearTimeout(timer);
        timer = setTimeout(update, DEBOUNCE_MS);
    }

    function init() {
        const chat = document.getElementById('chat');
        if (!chat) {
            setTimeout(init, 500);
            return;
        }
        getPanel();
        new MutationObserver(schedule).observe(chat, {
            childList: true,
            subtree: true,
            attributes: true,
            attributeFilter: ['src'],
        });
        update();
    }

    init();
})();
