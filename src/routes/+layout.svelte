<script lang="ts">
	import '../app.css';
	import type { Snippet } from 'svelte';

	let { children }: { children: Snippet } = $props();

	const title = 'Md. Rakibur Rahman Talukder — Software engineer';
	const description =
		'Software engineer building data-intensive React and TypeScript applications, with Kotlin/PostgreSQL backend work and LLM-powered features. Based in Dhaka, Bangladesh.';
</script>

<svelte:head>
	<title>{title}</title>
	<meta name="description" content={description} />
	<meta property="og:type" content="website" />
	<meta property="og:title" content={title} />
	<meta property="og:description" content={description} />
	<meta name="twitter:card" content="summary" />
	<meta name="twitter:title" content={title} />
	<meta name="twitter:description" content={description} />
</svelte:head>

{@render children()}
