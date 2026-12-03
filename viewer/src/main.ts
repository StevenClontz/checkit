import App from './App.svelte';

// Chrome removed the native XSLTProcessor. xslt-polyfill installs a
// libxslt/Wasm implementation on window; wait for its Wasm module to load
// before mounting, since utils call XSLTProcessor synchronously.
(async () => {
	await import('xslt-polyfill');
	await (window as any).xsltPolyfillReady();
	new App({
		target: document.getElementById("app"),
		props: {}
	});
})();
