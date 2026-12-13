// The same small set of images supplies the spotlight, the launcher and the quick switcher.
const picks = [
    ['emso', 'Generator testnih številk'],
    ['pdf', 'Združi strani PDF'],
    ['image-resizer', 'Prilagodi velikost slik'],
    ['jwt-generator', 'Ustvari in podpiši žeton']
];

const stage = `<span class="stage" aria-hidden="true">
    <i class="horizon"></i><i class="platform"></i><i class="halo"></i>
    <i class="quasar"></i><i class="quasar"></i><i class="quasar"></i>
</span>`;

export function spotlight(tools, artwork, arrow) {
    const slides = picks.map(([id, caption]) => {
        const tool = tools.find(item => item.id === id);
        return `<a class="feature" href="${tool.path}" data-route="${id}">
            <span class="feature-copy">
                <small><svg aria-hidden="true" viewBox="0 0 24 24"><path d="M10 1C11 9 12 11 20 12C12 13 11 15 10 23C9 15 8 13 0 12C8 11 9 9 10 1ZM20 0L21 4L25 5L21 6L20 10L19 6L15 5L19 4Z"/></svg>V ospredju</small>
                <strong>${tool.name}</strong><span>${caption}</span>
                <b>Odpri ${arrow}</b>
            </span>
            ${stage}${artwork(tool, 'feature-art', 220)}
        </a>`;
    });
    const dots = picks.map(([id], index) =>
        `<button type="button" aria-pressed="${index === 0}" aria-label="Prikaži ${tools.find(tool => tool.id === id).name}"></button>`
    );
    return `<div class="spotlight" role="region" aria-label="Izpostavljena orodja">
        <div class="feature-reel">${slides.join('')}</div>
        <div class="feature-dots" role="group" aria-label="Izberi izpostavljeno orodje">${dots.join('')}</div>
    </div>`;
}

export function quickSwitch(tools, artwork, escapeHtml) {
    return `<dialog id="quick-switch" aria-labelledby="quick-title">
        <div class="switch-grip">
            <h2 id="quick-title">Vsa orodja</h2>
            <button type="button" class="guide-close" aria-label="Zapri izbiro orodij" autofocus>×</button>
        </div>
        <div class="switch-grid">${tools.map(tool =>
            `<a data-route="${tool.id}" href="${tool.path}" aria-label="${escapeHtml(tool.title)}">${artwork(tool, 'switch-art', 84)}<strong>${escapeHtml(tool.name)}</strong></a>`
        ).join('')}</div>
    </dialog>`;
}
