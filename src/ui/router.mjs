import { byId } from './shared.mjs';
import { structuredData } from '../metadata.mjs';
import tools from '../../assets/js/tool-registry.js';

const TOOL_ROUTES = tools.map(function (tool) { return tool.id; });
export const ROUTE_SEQUENCE = ["overview"].concat(TOOL_ROUTES);
const ROUTES = new Set(ROUTE_SEQUENCE);
const ROUTE_TITLES = Object.fromEntries(tools.map(function (tool) {
    return [tool.id, tool.pageTitle];
}));
ROUTE_TITLES.overview = tools.overview.pageTitle;
let renderedRoute = "";
const root = new URL(window.DelavnicaRoot);
const fileMode = window.location.protocol === "file:";
const pages = [tools.overview, ...tools];
export function currentRoute() {
    const hash = window.location.hash.slice(1).toLowerCase();
    if (ROUTES.has(hash)) return hash;
    const relative = window.location.pathname.slice(root.pathname.length).replace(/index\.html$/, "");
    return pages.find(page => page.path === relative)?.id || "overview";
}
export function routeUrl(route) {
    return fileMode ? new URL("index.html#" + route, root).href : new URL(pages.find(page => page.id === route).path, root).href;
}
export function navigate(route, { replace = false, resetScroll = true, swipe = false } = {}) {
    if (!ROUTES.has(route)) throw new Error("Unknown tool route.");
    const url = routeUrl(route);
    if (window.location.href !== url) window.history[replace ? "replaceState" : "pushState"](null, "", url);
    renderRoute({ swipe, resetScroll });
}
export function initToolNavigation() {
    document.documentElement.style.setProperty("--tool-route-count", String(ROUTE_SEQUENCE.length));
    document.documentElement.style.setProperty("--tool-count", String(tools.length));
    document.querySelectorAll("[data-route]").forEach(link => { link.href = routeUrl(link.dataset.route); });
    // Deep links and root entries share one document while history changes its URL.
    document.querySelectorAll("img[src]").forEach(image => { image.src = image.src; });
    document.querySelectorAll('link[rel="manifest"], link[rel="icon"], link[rel="apple-touch-icon"], a[href]:not([data-route]):not([href^="#"])').forEach(link => {
        link.href = link.href;
    });
}

function centerActiveToolLink(swipe = false) {
    const activeLink = document.querySelector(".tool-nav-link[aria-current='page']");
    const sidebar = activeLink?.closest(".sidebar");
    if (!sidebar) return;
    const strip = activeLink.closest('.tool-strip');
    const rail = strip?.clientWidth ? strip : sidebar;
    const clipped = activeLink.offsetLeft < rail.scrollLeft - 1 ||
        activeLink.offsetLeft + activeLink.offsetWidth > rail.scrollLeft + rail.clientWidth + 1;
    if (swipe === true && clipped && strip?.clientWidth) {
        // Follow an adjacent swipe by one slot, without recentering the entire dock.
        const start = activeLink.offsetLeft - 1;
        const end = activeLink.offsetLeft + activeLink.offsetWidth + 1 - strip.clientWidth;
        const animate = !matchMedia('(prefers-reduced-motion: reduce)').matches &&
            document.documentElement.dataset.motion !== 'paused';
        strip.scrollTo({ left: start < strip.scrollLeft ? start : end, behavior: animate ? 'smooth' : 'instant' });
    } else if (rail.scrollWidth > rail.clientWidth && (!strip?.clientWidth || clipped)) {
        const left = activeLink.offsetLeft - (rail.clientWidth - activeLink.offsetWidth) / 2;
        const step = strip?.clientWidth ? activeLink.offsetWidth + parseFloat(getComputedStyle(strip).columnGap) : 1;
        rail.scrollLeft = Math.round(left / step) * step;
    }
    if (sidebar.scrollHeight > sidebar.clientHeight) {
        sidebar.scrollTop = activeLink.offsetTop - (sidebar.clientHeight - activeLink.offsetHeight) / 2;
    }
}

export function renderRoute({ swipe = false, resetScroll = false } = {}) {
    const route = currentRoute();
    const previous = renderedRoute;
    if (previous) window.dispatchEvent(new CustomEvent("delavnica:willnavigate", {
        detail: { route, previous, swipe }
    }));
    document.querySelectorAll("[data-panel]").forEach(function (panel) {
        panel.hidden = panel.dataset.panel !== route;
    });
    byId("mobile-info-hint").hidden = route !== "overview";

    document.querySelectorAll("[data-route]").forEach(function (link) {
        if (link.dataset.route === route) {
            link.setAttribute("aria-current", "page");
        } else {
            link.removeAttribute("aria-current");
        }
    });

    document.title = ROUTE_TITLES[route];
    if (route === "pdf") {
        window.DelavnicaPdfLoader.load();
    }

    if (resetScroll) {
        // Settle the viewport before measuring art or emitting the first route frame.
        document.documentElement.classList.add("is-route-scroll-resetting");
        window.scrollTo({ top: 0, left: 0, behavior: "instant" });
        requestAnimationFrame(() => document.documentElement.classList.remove("is-route-scroll-resetting"));
    }
    centerActiveToolLink(swipe);
    const changed = renderedRoute !== route;
    renderedRoute = route;
    const metadata = pages.find(page => page.id === route);
    document.querySelector('meta[name="description"]').content = metadata.description;
    document.querySelector('link[rel="canonical"]').href = "https://delavnica.kocmut.com/" + metadata.path;
    document.querySelector('meta[property="og:title"]').content = document.title;
    document.querySelector('meta[property="og:description"]').content = metadata.description;
    document.querySelector('meta[property="og:url"]').content = "https://delavnica.kocmut.com/" + metadata.path;
    document.getElementById('app-structured-data').textContent = JSON.stringify(structuredData(metadata));
    if (changed) window.dispatchEvent(new CustomEvent("delavnica:routechange", { detail: { route, previous, swipe } }));
}

export function initRouter() {
    function fromLocation() {
        const alias = window.location.hash.slice(1).toLowerCase();
        if (!fileMode && ROUTES.has(alias)) {
            navigate(alias, { replace: true, resetScroll: false });
        } else if (currentRoute() !== renderedRoute) renderRoute();
    }
    document.addEventListener("click", event => {
        const link = event.target.closest("a[data-route]");
        if (!link || event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || link.hasAttribute("download") || (link.target && link.target !== "_self")) return;
        event.preventDefault();
        navigate(link.dataset.route);
    });
    window.addEventListener("popstate", fromLocation);
    window.addEventListener("hashchange", fromLocation);
    fromLocation();
    // The bundled font can widen the tab strip after the initial route is visible.
    document.fonts.ready.then(centerActiveToolLink);
    // On phones, adding PDF pages gives the export action a slot beside the dock.
    const layout = new ResizeObserver(centerActiveToolLink);
    layout.observe(document.querySelector('.sidebar'));
    const strip = document.querySelector('.tool-strip');
    if (strip) layout.observe(strip);
}
