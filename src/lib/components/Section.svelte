<script lang="ts">
	import type { Snippet } from 'svelte';

	let {
		title,
		subtitle,
		id,
		children
	}: {
		title: string;
		subtitle?: string;
		id: string;
		children: Snippet;
	} = $props();
</script>

<section class="section" {id}>
	<div class="section-header">
		<h2>{title}</h2>
		{#if subtitle}<span class="subtitle">{subtitle}</span>{/if}
	</div>
	{@render children()}
</section>

<style>
	.section {
		scroll-margin-top: 72px;
		padding-bottom: 80px;
	}
	.section-header {
		display: flex;
		align-items: baseline;
		justify-content: space-between;
		gap: 16px;
		padding-bottom: 22px;
		border-bottom: 0.5px solid var(--color-border);
		margin-bottom: 22px;
	}
	.section-header h2 {
		margin: 0;
		font-size: 22px;
		font-weight: 600;
		letter-spacing: -0.01em;
	}
	.subtitle {
		font-size: 12px;
		color: var(--color-text-subtle);
		white-space: nowrap;
		flex-shrink: 0;
	}
</style>
