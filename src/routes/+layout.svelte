<script lang="ts">
	import '../app.css';
	import type { Snippet } from 'svelte';

	let { children }: { children: Snippet } = $props();
</script>

<svelte:head>
	<title>Md. Rakibur Rahman Talukder — Software engineer</title>
	<meta
		name="description"
		content="Software engineer with a frontend focus, building thoughtful product experiences. Based in Dhaka, Bangladesh."
	/>
</svelte:head>

{@render children()}
