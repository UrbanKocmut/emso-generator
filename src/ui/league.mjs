import { currentRoute, routeUrl } from './router.mjs';
import tools from '../../assets/js/tool-registry.js';

const storageKey = 'delavnica.league.v1';

function scoresFrom(data) {
    const count = n => Number.isSafeInteger(n) && n >= 0 ? n : 0;
    return Object.fromEntries(tools.map(({ id }) =>
        [id, { views: count(data?.[id]?.views), clicks: count(data?.[id]?.clicks) }]
    ));
}

export function initLeague() {
    const dialog = document.getElementById('league');
    const save = document.getElementById('league-persist');
    const note = dialog.querySelector('.league-note');
    const defaultNote = note.textContent;
    const body = dialog.querySelector('tbody');
    const crowns = [...document.querySelectorAll('.tool-card .crown')];
    let scores = scoresFrom(null);
    const art = id => new URL('assets/igralnica/' + id + '.webp', window.DelavnicaRoot).href;
    const total = id => scores[id].views + scores[id].clicks;

    function award() {
        const best = Math.max(...tools.map(tool => total(tool.id)));
        for (const crown of crowns) {
            const card = crown.closest('.tool-card');
            crown.hidden = !best || total(card.dataset.route) !== best;
            if (crown.hidden) card.removeAttribute('aria-description');
            else card.setAttribute('aria-description', crown.title);
        }
    }

    function sync(data) {
        save.checked = Boolean(data);
        if (data) scores = scoresFrom(JSON.parse(data));
        award();
        note.textContent = save.checked ? 'Za izbris shranjene lestvice odznači to možnost.' : defaultNote;
    }

    function unavailable() {
        save.disabled = true;
        save.checked = false;
        note.textContent = 'Shranjevanje ni na voljo. Igra poteka le v tem zavihku.';
    }

    try { sync(localStorage.getItem(storageKey)); } catch { unavailable(); }
    function persist() {
        try {
            if (save.checked) localStorage.setItem(storageKey, JSON.stringify(scores));
            else localStorage.removeItem(storageKey);
            sync(localStorage.getItem(storageKey));
        } catch { unavailable(); }
    }
    save.addEventListener('change', persist);
    window.addEventListener('storage', event => {
        if (event.key !== storageKey && event.key !== null) return;
        try { sync(event.newValue); } catch { unavailable(); }
        if (dialog.open) standings();
    });

    function point(id, kind) {
        scores[id][kind]++;
        if (save.checked) persist();
        else award();
    }

    function standings() {
        const sorted = [...tools].sort((a,b) => total(b.id) - total(a.id));
        body.replaceChildren();
        let rank = 1;
        sorted.forEach(({ id, name, title }, index) => {
            if (index && total(id) < total(sorted[index - 1].id)) rank = index + 1;
            const row = body.insertRow();
            row.style.setProperty('--place', index);
            if (rank === 1 && total(id)) row.className = 'winner';
            const link = document.createElement('a');
            link.dataset.route = id;
            link.dataset.rank = total(id) ? rank : '–';
            link.href = routeUrl(id);
            link.title = title;
            const image = new Image(32,32);
            image.alt = '';
            image.src = art(id);
            link.append(image, name);
            row.insertCell().append(link);
            for (const n of [scores[id].views, scores[id].clicks, total(id)]) row.insertCell().textContent = n;
        });
    }

    for (const button of document.querySelectorAll('.league-button')) {
        button.hidden = false;
        button.addEventListener('click', () => {
            standings();
            dialog.showModal();
        });
    }
    dialog.addEventListener('click', event => {
        if (event.target.closest('a')) dialog.close();
    });

    // Lead with a related task. On repeat visits, give each other tool a turn.
    const panels = new Map();
    for (const tool of tools) {
        const promotion = document.querySelector(`[data-panel="${tool.id}"] .promo`);
        const link = promotion.querySelector('a');
        const next = promotion.querySelector('button');
        const others = tools.filter(candidate => candidate !== tool);
        let turn = others.findIndex(other => other.id === tool.rival);
        function rotate() {
            const candidate = others[turn++ % others.length];
            link.href = routeUrl(candidate.id);
            link.dataset.route = candidate.id;
            link.querySelector('img').src = art(candidate.id);
            link.querySelector('strong').textContent = candidate.name;
            link.querySelector('.promo-copy span').textContent = candidate.pitch;
        }
        next.hidden = false;
        next.addEventListener('click', rotate);
        link.addEventListener('click', () => point(link.dataset.route, 'clicks'));
        link.addEventListener('auxclick', event => {
            if (event.button === 1) point(link.dataset.route, 'clicks');
        });
        // Stage the next promotion only after leaving the workspace. Its copy
        // and image must already match when a swipe exposes this panel again.
        rotate();
        panels.set(tool.id, rotate);
    }
    function visit(id) {
        if (dialog.open) dialog.close();
        if (!panels.has(id)) return;
        point(id, 'views');
    }
    visit(currentRoute());
    window.addEventListener('delavnica:routechange', ({ detail }) => {
        panels.get(detail.previous)?.();
        visit(detail.route);
    });
}
