import svelte from '@anarkisti/eslint-config/svelte';

// Shared house preset (node base + eslint-plugin-svelte + TS parser wiring).
// Factory: it threads the Svelte config into the parser; runes mode mirrors
// vite.config.ts. See coding-style:svelte / the eslint-config repo.
export default [
	...svelte({ compilerOptions: { runes: true } }),
	{ ignores: ['dist/', 'build/', '.svelte-kit/'] }
];
