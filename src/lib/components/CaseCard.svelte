<script lang="ts">
	import type { WorkCase } from '$lib/data/work';
	import Tag from '$lib/components/Tag.svelte';
	import {
		IconLayoutBoard,
		IconDragDrop,
		IconShoppingCart,
		IconReportAnalytics,
		IconTarget,
		IconSparkles
	} from '@tabler/icons-svelte';

	let { item }: { item: WorkCase } = $props();

	const iconMap: Record<string, typeof IconLayoutBoard> = {
		'layout-board': IconLayoutBoard,
		'drag-drop': IconDragDrop,
		'shopping-cart': IconShoppingCart,
		'report-analytics': IconReportAnalytics,
		target: IconTarget,
		sparkles: IconSparkles
	};

	const Icon = $derived(iconMap[item.iconKey] ?? IconLayoutBoard);
</script>

<article class="case-card">
	<div class="card-top">
		<div class="title-block">
			<h3>{item.title}</h3>
			<span class="subtitle">{item.subtitle}</span>
		</div>
		<span class="icon-badge" aria-hidden="true">
			<Icon size={17} />
		</span>
	</div>

	{#each item.narrative as para}
		<p>{para}</p>
	{/each}

	{#if item.metrics}
		{#if item.metricsHeading}
			<h4 class="metrics-heading">{item.metricsHeading}</h4>
		{/if}
		<div class="metrics-grid">
			{#each item.metrics as m}
				<div class="metric">
					<span class="metric-value">{m.value}</span>
					<span class="metric-label">{m.label}</span>
				</div>
			{/each}
		</div>
	{/if}

	<div class="card-footer">
		<div class="tags">
			{#each item.tech as t}
				<Tag label={t} />
			{/each}
		</div>
		{#if item.link}
			<a href={item.link} target="_blank" rel="noreferrer" class="ext-link">View &#8594;</a>
		{/if}
	</div>
</article>

<style>
	.case-card {
		background: var(--color-surface);
		border: 0.5px solid var(--color-border);
		border-radius: var(--radius-card);
		padding: 22px;
		display: flex;
		flex-direction: column;
		gap: 14px;
		transition: border-color var(--transition), box-shadow var(--transition);
	}
	.case-card:hover {
		border-color: rgba(0, 0, 0, 0.18);
		box-shadow: 0 1px 3px rgba(0, 0, 0, 0.08);
	}
	.card-top {
		display: flex;
		align-items: flex-start;
		justify-content: space-between;
		gap: 12px;
	}
	.title-block {
		display: flex;
		flex-direction: column;
		gap: 3px;
	}
	.case-card h3 {
		margin: 0;
		font-size: 15px;
		font-weight: 600;
	}
	.subtitle {
		font-size: 12px;
		color: var(--color-text-subtle);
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
	.case-card p {
		margin: 0;
		font-size: 13px;
		line-height: 1.65;
		color: var(--color-text-muted);
		text-wrap: pretty;
	}
	.metrics-heading {
		margin: 4px 0 -6px;
		font-size: 11px;
		font-weight: 600;
		letter-spacing: 0.04em;
		text-transform: uppercase;
		color: var(--color-text-subtle);
	}
	.metrics-grid {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 8px;
	}
	.metric {
		padding: 10px 12px;
		border-radius: 8px;
		background: var(--color-bg);
		display: flex;
		flex-direction: column;
		gap: 2px;
	}
	.metric-value {
		font-size: 15px;
		font-weight: 600;
	}
	.metric-label {
		font-size: 11px;
		color: var(--color-text-subtle);
	}
	.card-footer {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 8px;
		flex-wrap: wrap;
		margin-top: auto;
	}
	.tags {
		display: flex;
		flex-wrap: wrap;
		gap: 6px;
	}
	.ext-link {
		font-size: 12px;
		font-weight: 600;
		color: var(--color-accent);
		text-decoration: none;
		white-space: nowrap;
		flex-shrink: 0;
		transition: opacity var(--transition);
	}
	.ext-link:hover {
		opacity: 0.75;
	}
</style>
