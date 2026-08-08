document.addEventListener('DOMContentLoaded', () => {
    const container = document.getElementById('faq-list');
    if (!container) return;

    // Select only direct children that represent FAQ items
    const items = Array.from(container.querySelectorAll(':scope > div'));

    function closeItem(item) {
        const btn = item.querySelector('.faq-question');
        const answer = item.querySelector('.faq-answer');
        const icon = item.querySelector('.faq-icon');
        if (!btn || !answer) return;
        btn.setAttribute('aria-expanded', 'false');
        // collapse smoothly
        answer.style.maxHeight = '0px';
        if (icon) icon.textContent = '+';
    }

    function openItem(item) {
        const btn = item.querySelector('.faq-question');
        const answer = item.querySelector('.faq-answer');
        const icon = item.querySelector('.faq-icon');
        if (!btn || !answer) return;
        // close others
        items.forEach(i => {
            if (i !== item) closeItem(i);
        });
        btn.setAttribute('aria-expanded', 'true');
        // set to scrollHeight to animate open
        answer.style.maxHeight = answer.scrollHeight + 'px';
        if (icon) icon.textContent = '−';
    }

    // initialize
    items.forEach(item => {
        const btn = item.querySelector('.faq-question');
        const answer = item.querySelector('.faq-answer');
        if (!btn || !answer) return;

        // ensure collapsed initially
        answer.style.maxHeight = '0px';
        btn.setAttribute('aria-expanded', 'false');

        btn.addEventListener('click', () => {
            const expanded = btn.getAttribute('aria-expanded') === 'true';
            if (expanded) closeItem(item); else openItem(item);
        });

        btn.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                btn.click();
            }
        });
    });

    // Update open maxHeight on resize
    window.addEventListener('resize', () => {
        const opened = items.find(i => i.querySelector('.faq-question').getAttribute('aria-expanded') === 'true');
        if (opened) {
            const ans = opened.querySelector('.faq-answer');
            if (ans) ans.style.maxHeight = ans.scrollHeight + 'px';
        }
    });
});
