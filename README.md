Demo: https://delavnica.kocmut.com/

Delavnica is a static, installable PWA. Its application files are cached for offline use, while selected and generated user files stay local unless the user explicitly saves or shares them through the operating system.

## Development

Install the exactly pinned dependencies once:

```powershell
npm install
```

Rebuild the committed HTML, CSS, browser bundles and content-hashed offline precache manifest after source changes:

```powershell
npm run build
```

Run build freshness and processing/controller checks:

```powershell
npm test
```

Install Chromium with `npx playwright install chromium`, then run browser regressions with `npm run test:browser`.

The production site has no remote runtime dependency or server component; GitHub Pages serves the checked static files. The pinned esbuild step bundles the UI modules, fflate 0.8.3 ZIP code and the lazy PDF controller. PDF scripts execute when the PDF tool is opened; their files and auxiliary assets are still precached for a first PDF visit while offline. Direct `file:` opening retains the classic PDF worker fallback.

## Adding a tool

1. Add display metadata to `assets/js/tool-registry.js`, including a filter group, related tool and promotional copy. Add a palette in `src/css/launcher.css`, a diagram in `src/html/illustrations.mjs`, and the two square transparent WebP assets described below.
2. Add its `data-panel` partial to `src/html/panels/`, preserving existing markup and CSS conventions.
3. Put processing in DOM-independent functions, either in `toolbox-core.js` or a small focused file when warranted. Wire controls in `src/ui/tools/` or the lazy `assets/js/pdf-merger.mjs` controller.
4. Add behavior tests, then run `npm run build` and `npm test`. Add a manifest shortcut only if the new tool needs an operating-system shortcut; these are intentionally curated separately.

Edit source files, not generated outputs:

- Shell and panels: `src/html/shell.html`, `src/html/panels/*.html`, `src/html/help.mjs` and `src/html/agents.html`.
- Browser UI: `src/ui/bootstrap.mjs`, router, shared helpers, tool controllers and mobile modules.
- Styles: `src/css/*.css`. The Igralnica shell and tool styles build on the responsive layouts. Accessibility and print rules load last. The assembly order is in `scripts/assemble-site.mjs`.
- PDF composition: `assets/js/pdf-composition.mjs`; thumbnail/workspace UI: `assets/js/pdf-merger.mjs`.
- Operations and schemas: `src/operations/`; controller integration and WebMCP: `src/ui/services.mjs`.
- Generated: root/tool/agent HTML, `robots.txt`, `sitemap.xml`, `llms.txt`, `tools.json`, `assets/css/toolbox.css`, `assets/js/toolbox-ui.js`, `assets/js/pdf-merger.js`, compatibility copies in `assets/v2/` and `assets/v3/`, the fflate license and `precache-manifest.js`. All are checked by `build:check`.

Browser checks cover the launcher and all nine tools at mobile, tablet and desktop widths. Windows CI compares the Igralnica visual references with pinned Chromium. The original full-page screenshots remain under `tests/browser/baseline-pages/`.
There is no plugin system or runtime framework.

## Artwork, motion and sound

The nine tools, trophy and star logo are original Blender scenes. They share a Cycles lighting rig in `scripts/art/studio.py`. Each prop has independent keyframed parts. The browser uses a transparent poster and a 42-frame, 24 fps WebP action. The service worker caches both for offline use. The posters, clips and PNG icons are checked in, so normal builds need only Node.

To edit or regenerate the art, use Blender 5.3 and a Python environment with Pillow and animated WebP support. From the repository root run these commands with Blender on your PATH.

```powershell
blender -b --factory-startup --python-exit-code 1 --python scripts/art/render.py -- save
blender -b --factory-startup --python-exit-code 1 --python scripts/art/render.py -- poster
blender -b --factory-startup --python-exit-code 1 --python scripts/art/render.py -- motion
python scripts/art/pack.py
npm run build
```

The optional `save` pass makes editable .blend files. Each Blender command accepts specific asset names after the mode, e.g. `-- draft emso vat` for two quick previews. Scenes and intermediate frames go to `scripts/art/output/`. The packer checks every motion frame for clipping, exports PNG install icons from the logo and writes `assets/igralnica/<id>.webp` and `<id>-action.webp`. The logo poster uses `mark.png`.

The installed app animates the mark on entry. Tapping or pressing a key skips it. Reduced motion and the pause button stop playback. `src/ui/sound.mjs` synthesizes short per-tool sounds locally on deliberate interactions. Muting stores only the mute preference.

Promotions link directly to other tools in the same app. The leaderboard awards one point for each tool view and an additional point for each click on its promotion. Scores live in the current document by default. Opting in stores only two counters per tool in this browser. Unchecking the option removes the saved scores. There is no remote scoreboard or third-party ad code.

## Correctness references

- Slovenian VAT uses weights 8, 7, 6, 5, 4, 3, 2: `11 - (sum % 11)` maps 10 to 0 and excludes 11. [FURS describes the eight-digit modulo 11 structure](https://www.fu.gov.si/davki_in_druge_dajatve/poslovanje_z_nami/vpis_v_davcni_register_in_davcna_stevilka), but that public page does not detail the edge cases. Those were independently corroborated against the [python-stdnum implementation](https://github.com/arthurdejong/python-stdnum/blob/master/stdnum/si/ddv.py), without adding that library. Explicit test vectors include `15012557` (sum 81), `10000020` (sum 12), and exclusion of every checksum for body `1000010` (sum 11).
- EMŠO is unchanged. Its different handling of remainders 0 and 1 agrees with [Article 4 of the official regulation](https://www.uradni-list.si/glasilo-uradni-list-rs/vsebina/1999-01-0345/). Regression tests cover both edges and the published example.
- JSON formatting validates syntax with the native parser, then formats original tokens. It preserves number spellings (including large integers, decimals, exponents, and negative zero), escaped strings, duplicate keys, and array order. Sorting changes only object-key order and retains equally named keys in their original order. Very deeply nested input can exceed the browser call stack; the UI reports the error without emitting partial output.
- Failed PDF thumbnails are terminal until an explicit user rotation requests another attempt. Clearing documents, removing their last page, and rejected imports release the PDF.js loading task (the bundled document proxy has no `destroy()` method).

## GitHub Pages deployment

`.github/workflows/pages.yml` runs `npm ci`, checks committed outputs, builds, runs `npm test`, installs pinned Chromium and runs `npm run test:browser` on pull requests and pushes to `master`. Only a successful check on `master` can upload and deploy the static site. `npm test` includes `build:check`, so stale committed build outputs fail instead of being silently rebuilt for deployment. Only runtime files are staged; tests and `node_modules` are excluded.

**One-time activation:** when publishing this workflow, set repository **Settings → Pages → Build and deployment → Source → GitHub Actions**. The earlier audit recorded GitHub's automatic `pages-build-deployment` branch workflow; live settings must be rechecked before release. Leaving that source enabled would retain a deployment path that bypasses the tests. Keep the existing custom domain and HTTPS settings. See [GitHub's custom Pages workflow instructions](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages).

## Local preview

Run `npm run preview` (or `serve.cmd`) and open `http://127.0.0.1:8765/`. This uses a zero-dependency static server with the same browser loading model and MIME types as GitHub Pages.

To use another port, run `npm run preview -- 8766` or `serve.cmd 8766`. Stop the server with `Ctrl+C`.

For browser regressions, open `/tests/mobile-navigation.html` on the preview server and click **Run checks**. The checks use real page layout and touch handlers in portrait, landscape, and tablet-sized iframes, verify registry navigation, and import/render a synthetic local PDF using the actual PDF engines. Use a fresh preview port after runtime edits to avoid testing an older service-worker cache; also check native finger swipes on a mobile device. `npm run test:browser` also runs this harness automatically, plus routing, AI operations, real-file artifacts, reduced-motion/orientation and offline upgrade tests. `npm test` runs the core, controller, discovery and offline-infrastructure regressions. Physical Android Chrome and iOS Safari checks remain a release step.

## Public pages and local agent API

The build emits `/`, `/emso/`, `/davcna-stevilka/`, `/jwt/`, `/json/`, `/sparkasse-csv-qif/`, `/pdf/`, `/xml/`, `/jwt-generator/`, `/image-resizer/` and English documentation at `/agents/`. Each tool entry has real HTML, metadata and navigation. The router preserves original hashes and root `file://` opening. Unknown paths remain missing pages. The launcher uses a responsive filterable grid. Tool navigation scrolls horizontally in a bottom dock on portrait phones and across the top on tablets. In short mobile landscape windows the tool rail scrolls vertically.

New HTML loads the expanded UI, registry and styles through generated `assets/v3/` compatibility paths; unchanged loaders retain `assets/v2/`. Original public asset URLs and v2 copies remain available. This prevents previous service workers (which ignore query strings) from combining new deep-link HTML with old scripts while existing tabs await an explicit update.

Read `/agents/` and `/tools.json` for the versioned schemas, limits, examples, error codes, local file lifecycle and bounded artifact reads. `window.DelavnicaAgent.execute(name, input, { signal })` and optional `document.modelContext.registerTool` registrations use the same adapter as manual controls. Runtime dependencies, files and processing remain local. Processing never triggers saving/sharing automatically.

API 1.1.0 adds `format_xml`, `generate_jwt` and `resize_images` while retaining existing operations and the JWT inspector. Processing lives in `src/processing/`; UI controllers use the shared session stores and cancellation. XML preserves original tokens, mixed content and preserved whitespace, and rejects DTD/entity declarations before parsing. JWT generation supports HS256/384/512 with guided claims and RFC 7518 minimum key sizes. Image batches use native oriented decoding and canvas encoding, preserve partial successes and create a local ZIP; animation and original metadata are not retained. See the generated help/catalog for byte and pixel limits.

App versions hash generated templates/bundles and runtime sources/assets after newline normalization. The precache separately hashes deployed runtime content. `scripts/stage-site.mjs` uses the precache allowlist to stage the site into a fresh `_site` directory in CI; `src/`, tests, build tooling and selected/generated user files are excluded.

See [implementation stages and release handoff](docs/implementation-stages.md) for verified checks and owner-dependent release steps. The prior-release upgrade fixtures under `tests/fixtures/previous-release/` are intentionally frozen at `5c369f3`; do not rebuild them.
