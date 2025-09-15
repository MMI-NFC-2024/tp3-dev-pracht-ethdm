import { renderers } from './renderers.mjs';
import { s as serverEntrypointModule } from './chunks/_@astrojs-ssr-adapter_CvSoi7hX.mjs';
import { manifest } from './manifest_xNA6Elyd.mjs';
import { createExports } from '@astrojs/netlify/ssr-function.js';

const serverIslandMap = new Map();;

const _page0 = () => import('./pages/single-page-anchors.astro.mjs');
const _page1 = () => import('./pages/species/adelie.astro.mjs');
const _page2 = () => import('./pages/species/chinstrap.astro.mjs');
const _page3 = () => import('./pages/species/gentoo.astro.mjs');
const _page4 = () => import('./pages/test-iframe.astro.mjs');
const _page5 = () => import('./pages/index.astro.mjs');
const pageMap = new Map([
    ["src/pages/single-page-anchors.astro", _page0],
    ["src/pages/species/Adelie.astro", _page1],
    ["src/pages/species/Chinstrap.astro", _page2],
    ["src/pages/species/Gentoo.astro", _page3],
    ["src/pages/test-iframe.astro", _page4],
    ["src/pages/index.astro", _page5]
]);

const _manifest = Object.assign(manifest, {
    pageMap,
    serverIslandMap,
    renderers,
    actions: () => import('./_noop-actions.mjs'),
    middleware: () => import('./_noop-middleware.mjs')
});
const _args = {
    "middlewareSecret": "ed143a49-8424-4a74-a7e5-a4085c69ab15"
};
const _exports = createExports(_manifest, _args);
const __astrojsSsrVirtualEntry = _exports.default;
const _start = 'start';
if (Object.prototype.hasOwnProperty.call(serverEntrypointModule, _start)) {
	serverEntrypointModule[_start](_manifest, _args);
}

export { __astrojsSsrVirtualEntry as default, pageMap };
