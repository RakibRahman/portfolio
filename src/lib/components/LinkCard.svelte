<script lang="ts">
	import type { LinkCard as LinkCardData } from '$lib/data/links';
	import { IconBuildingBank, IconTerminal2, IconArticle } from '@tabler/icons-svelte';

	let { link }: { link: LinkCardData } = $props();

	const iconMap: Record<string, typeof IconArticle> = {
		'building-bank': IconBuildingBank,
		'terminal-2': IconTerminal2,
		article: IconArticle
	};

	const Icon = $derived(iconMap[link.iconKey] ?? IconArticle);
</script>

<a href={link.url} class="link-card" target="_blank" rel="noreferrer">
	<span class="icon-badge" aria-hidden="true">
		<Icon size={17} />
	</span>
	<span class="card-title">{link.title}</span>
	<span class="card-desc">{link.description}</span>
	<span class="cta">{link.cta}</span>
</a>

<style>
	.link-card {
		background: var(--color-surface);
		border: 0.5px solid var(--color-border);
		border-radius: var(--radius-card);
		padding: 20px 22px;
		display: flex;
		flex-direction: column;
		gap: 10px;
		color: var(--color-text);
		text-decoration: none;
		transition: border-color var(--transition), box-shadow var(--transition);
	}
	.link-card:hover {
		border-color: rgba(0, 0, 0, 0.18);
		box-shadow: 0 1px 3px rgba(0, 0, 0, 0.08);
	}
	.icon-badge {
		width: 34px;
		height: 34px;
		flex-shrink: 0;
		border-radius: 8px;
		background: var(--color-bg-info);
		color: var(--color-accent);
		display: flex;
		align-items: center;
		justify-content: center;
	}
	.card-title {
		font-size: 14px;
		font-weight: 600;
	}
	.card-desc {
		font-size: 13px;
		line-height: 1.6;
		color: var(--color-text-muted);
	}
	.cta {
		font-size: 12px;
		color: var(--color-accent);
		margin-top: auto;
	}
</style>
