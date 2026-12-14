import { readFile } from 'node:fs/promises';
import tools from '../assets/js/tool-registry.js';
import { help } from '../src/html/help.mjs';
import { backdrop } from '../src/html/illustrations.mjs';
import { spotlight, quickSwitch } from '../src/html/mobile.mjs';
import { structuredData, PUBLIC_ORIGIN } from '../src/metadata.mjs';
import { OPERATIONS, API_VERSION, LIMITS, ERROR_CODES } from '../src/operations/catalog.mjs';

export const cssSources = [
    'shared', 'desktop-tablet', 'mobile-landscape', 'standalone', 'mobile-standalone',
    'help', 'new-tools', 'igralnica', 'launcher', 'igralnica-tools', 'league', 'igralnica-motion',
    'igralnica-launcher-motion', 'igralnica-workspace-motion', 'phone-launcher', 'phone-tools', 'phone-dock',
    'valley-motion', 'prop-motion', 'accessibility-print'
];
const read = async path => (await readFile(new URL('../' + path, import.meta.url), 'utf8')).replaceAll('\r\n', '\n');
export const escapeHtml = value => String(value).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

function artwork(tool, className, size) {
    return `<img class="${className}" src="assets/igralnica/${tool.id}.webp" width="${size}" height="${size}" alt="">`;
}

export function navigation() {
    return tools.map(tool => `<a class="tool-nav-link" href="${tool.path}" data-route="${tool.id}" aria-label="${escapeHtml(tool.title)}"><i class="dock-light" aria-hidden="true"></i>${artwork(tool, 'nav-art', 42)}<span class="nav-label"><strong>${escapeHtml(tool.name)}</strong><small>${escapeHtml(tool.subtitle)}</small></span></a>`).join('');
}

const arrow = '<svg aria-hidden="true" viewBox="0 0 24 24" width="22" height="22"><path d="M4 12h16m-7-7 7 7-7 7"/></svg>';
const orbit = '<span class="orbit" aria-hidden="true"><i></i><i></i><i></i></span>';
export function cards() {
    return tools.map(tool => `<a class="tool-card" href="${tool.path}" data-route="${tool.id}" data-group="${tool.group}" aria-label="${escapeHtml(tool.title)}">
        ${orbit}${artwork(tool, 'card-art', 320)}
        <span class="card-label"><strong class="card-title">${escapeHtml(tool.name)}</strong><small>${escapeHtml(tool.caption)}</small></span>
        <span class="card-arrow">${arrow}</span>
        <span class="crown" hidden title="Prvo mesto na lestvici">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 17 2 6l6 4 4-7 4 7 6-4-2 11ZM5 19h14v2H5Z"/></svg> #1
        </span>
    </a>`).join('');
}

function promotion(tool) {
    const rival = tools.find(item => item.id === tool.rival);
    return `<aside class="promo" aria-label="Oglas za drugo orodje">
        <a data-route="${rival.id}" href="${rival.path}">
            ${artwork(rival, 'promo-art', 60)}
            <span class="promo-copy"><small>Oglas</small><strong>${escapeHtml(rival.name)}</strong> <span>${escapeHtml(rival.pitch)}</span></span>
            <span class="promo-action">Preizkusi ${arrow}</span>
        </a>
        <button type="button" class="promo-next" aria-label="Naslednji oglas" title="Naslednji oglas" hidden>
            <svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18"><path d="M20 5v6h-6M4 19v-6h6M5 8a8 8 0 0 1 14-1l1 4M4 13l1 4a8 8 0 0 0 14-1"/></svg>
        </button>
    </aside>`;
}

function helpHtml(id) {
    const articles = help[id].map(([title, body]) =>
        `<div class="reference-copy"><h3>${escapeHtml(title)}</h3><p>${escapeHtml(body)}</p></div>`
    ).join('');
    const links = '<div class="reference-copy"><a href="agents/">Navodila za agente (English)</a> · <a href="./" data-route="overview">Vsa orodja</a></div>';
    const content = `<div class="reference-content">${articles}${links}</div>`;
    if (id === 'overview') {
        return `<details class="tray-guide"><summary id="overview-help">O Delavnici</summary><section class="reference-panel tool-help" aria-labelledby="overview-help">${content}</section></details>`;
    }
    return `<section class="reference-panel tool-help" aria-labelledby="${id}-help"><h2 class="panel-label" id="${id}-help">UPORABA IN POMOČ</h2>${content}</section>`;
}

export async function assembleSite() {
    const panels = await Promise.all(['overview', ...tools.map(t => t.id)].map(async id => {
        const tool = tools.find(item => item.id === id);
        let panel = await read(`src/html/panels/${id}.html`);
        if (tool) panel = panel.replace('<div class="tool-header">', '<div class="tool-header">' + backdrop(id) + artwork(tool, 'tool-art', 160))
            .replace(/(<\/h1>\s*<\/div>\s*<p>.*?<\/p>\s*<\/div>)/s, '$1\n' + promotion(tool));
        const explanation = helpHtml(id);
        if (id === 'emso' || id === 'vat') {
            // Expand the existing reference section, after its original content.
            return panel.replace('            </section>', explanation.replace(/^<section[^>]+>/, '<div class="tool-help">').replace(/<\/section>$/, '</div>') + '\n            </section>');
        }
        return panel.replace(/        <\/section>\s*$/, explanation + '\n        </section>\n');
    }));
    let html = (await read('src/html/shell.html')).replace('{{PANELS}}', panels.join('\n').trimEnd()).replace('{{TOOL_COUNTS}}', `--tool-count:${tools.length};--tool-route-count:${tools.length + 1}`);
    html = html.replace('</nav>', '<div class="tool-strip">' + navigation() + '</div></nav>')
        .replace('{{SPOTLIGHT}}', spotlight(tools, artwork, arrow))
        .replace('{{QUICK_SWITCH}}', quickSwitch(tools, artwork, escapeHtml))
        .replace('<span id="tool-count"></span>', `<span id="tool-count">${String(tools.length).padStart(2, '0')}</span>`)
        .replace('<div class="overview-grid" aria-label="Razpoložljiva orodja"></div>', `<div class="overview-grid" aria-label="Razpoložljiva orodja">${cards()}</div>`);
    const outputs = new Map([['assets/css/toolbox.css', (await Promise.all(cssSources.map(name => read(`src/css/${name}.css`)))).join('')]]);
    for (const page of [tools.overview, ...tools]) {
        let entry = html.replace(/<section class="tool-panel[^>]*data-panel="([^"]+)"[^>]*>/g, (tag, id) => tag.replace(/ hidden/g, ''));
        entry = entry.replace(/<section class="tool-panel[^>]*data-panel="([^"]+)"[^>]*>/g, (tag, id) => id === page.id ? tag : tag.slice(0, -1) + ' hidden>');
        entry = entry.replace('<title>Delavnica</title>', '<title>' + escapeHtml(page.pageTitle) + '</title>');
        entry = entry.replace(/(<meta name="description" content=")[^"]*/, '$1' + escapeHtml(page.description));
        entry = entry.replace(/(<meta property="og:title" content=")[^"]*/, '$1' + escapeHtml(page.pageTitle));
        entry = entry.replace(/(<meta property="og:description" content=")[^"]*/, '$1' + escapeHtml(page.description));
        entry = entry.replaceAll('https://delavnica.kocmut.com/', 'https://delavnica.kocmut.com/' + page.path);
        entry = entry.replace('</head>', '<script id="app-structured-data" type="application/ld+json">' + JSON.stringify(structuredData(page)).replaceAll('<', '\\u003c') + '</script>\n</head>');
        entry = entry.replace(/href="#overview"/g, 'href="./" data-route="overview"');
        entry = entry.replaceAll('data-route="overview" data-route="overview"', 'data-route="overview"');
        entry = entry.replace(/<a([^>]*data-route="([^"]+)"[^>]*)>/g, (tag, attributes, id) => id === page.id ? '<a' + attributes + ' aria-current="page">' : tag);
        if (page.id !== 'overview') entry = entry.replace('id="mobile-info-hint"', 'id="mobile-info-hint" hidden');
        if (page.path) entry = entry.replace(/(href|src)="(?!#|[a-z]+:|\/)([^"]+)"/g, '$1="../$2"');
        outputs.set(page.path + 'index.html', entry);
    }
    const operationDocs = OPERATIONS.map(operation => `<section id="${operation.name}"><h2><code>${operation.name}</code></h2><p>${escapeHtml(operation.description)}</p><p>${operation.tool ? `<a href="../${tools.find(tool => tool.id === operation.tool).path}">Open workspace</a> · ` : ''}${operation.readOnly ? 'Reads local session state.' : 'Updates the visible workspace.'}</p><h3>Example input</h3><pre>${escapeHtml(JSON.stringify(operation.example, null, 2))}</pre><details><summary>Input schema and defaults</summary><pre>${escapeHtml(JSON.stringify(operation.inputSchema, null, 2))}</pre></details></section>`).join('\n');
    outputs.set('agents/index.html', (await read('src/html/agents.html')).replace('{{API_VERSION}}', API_VERSION).replace('{{OPERATIONS}}', operationDocs).replace('{{ERROR_CODES}}', ERROR_CODES.map(code => `<code>${code}</code>`).join(', ')));
    outputs.set('tools.json', JSON.stringify({ apiVersion: API_VERSION, appVersion: '__DELAVNICA_APP_VERSION__', documentation: PUBLIC_ORIGIN + 'agents/', pages: [tools.overview, ...tools].map(page => ({ id: page.id, url: PUBLIC_ORIGIN + page.path, title: page.pageTitle, description: page.description })), limits: LIMITS, errorCodes: ERROR_CODES, operations: OPERATIONS }, null, 2) + '\n');
    outputs.set('robots.txt', 'User-agent: *\nAllow: /\n\nSitemap: ' + PUBLIC_ORIGIN + 'sitemap.xml\n');
    outputs.set('sitemap.xml', '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + ['', ...tools.map(tool => tool.path), 'agents/', 'zasebnost.html'].map(path => '  <url><loc>' + PUBLIC_ORIGIN + path + '</loc></url>').join('\n') + '\n</urlset>\n');
    outputs.set('llms.txt', '# Delavnica\n\nStatic, browser-local tools. No remote processing API. Agent/provider privacy is separate from site-local processing.\n\n- [Agent guide](' + PUBLIC_ORIGIN + 'agents/)\n- [Versioned schemas and catalog](' + PUBLIC_ORIGIN + 'tools.json)\n' + tools.map(tool => `- [${tool.title}](${PUBLIC_ORIGIN}${tool.path})`).join('\n') + '\n');
    return outputs;
}
