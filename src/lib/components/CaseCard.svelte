<script lang="ts">
	import type { WorkCase, ProjectContent } from '$lib/data/work';
	import Tag from '$lib/components/Tag.svelte';

	let { item }: { item: WorkCase } = $props();
</script>

{#snippet body(content: ProjectContent)}
	<p class="description">{content.description}</p>

	<ul class="points">
		{#each content.points as point}
			<li>{point}</li>
		{/each}
	</ul>

	{#if content.results?.length}
		<div class="results">
			{#if content.resultsNote}
				<p class="results-note">{content.resultsNote}</p>
			{/if}
			<dl>
				{#each content.results as r}
					<div class="result">
						<dt>{r.label}</dt>
						<dd>{r.value}</dd>
					</div>
				{/each}
			</dl>
		</div>
	{/if}

	<ul class="tags" aria-label="Technologies">
		{#each content.tech as t}
			<li><Tag label={t} /></li>
		{/each}
	</ul>
{/snippet}

<article class="case-card">
	<header>
		<h3>{item.title}</h3>
		<span class="company">{item.company}</span>
	</header>

	{@render body(item)}

	{#if item.subsection}
		<section class="subsection" aria-label={item.subsection.title}>
			<h4>{item.subsection.title}</h4>
			{@render body(item.subsection)}
		</section>
	{/if}
</article>

<style>
	.case-card {
		background: var(--color-surface);
		border: 0.5px solid var(--color-border);
		border-radius: var(--radius-card);
		padding: 28px 32px;
		display: flex;
		flex-direction: column;
		gap: 14px;
	}
	header {
		display: flex;
		align-items: baseline;
		gap: 10px;
		flex-wrap: wrap;
	}
	h3 {
		margin: 0;
		font-size: 17px;
		font-weight: 600;
		letter-spacing: -0.005em;
	}
	.company {
		font-size: 13px;
		color: var(--color-text-subtle);
	}
	.description {
		margin: 0;
		font-size: 15px;
		line-height: 1.6;
		color: var(--color-text);
		max-width: 68ch;
		text-wrap: pretty;
	}
	.points {
		margin: 0;
		padding-left: 18px;
		display: flex;
		flex-direction: column;
		gap: 6px;
		max-width: 72ch;
	}
	.points li {
		font-size: 14px;
		line-height: 1.6;
		color: var(--color-text-muted);
		text-wrap: pretty;
	}
	.points li::marker {
		color: var(--color-text-subtle);
	}
	.results {
		display: flex;
		flex-direction: column;
		gap: 6px;
	}
	.results-note {
		margin: 0;
		font-size: 13px;
		color: var(--color-text-muted);
	}
	dl {
		margin: 0;
		display: flex;
		flex-direction: column;
		gap: 4px;
		max-width: 72ch;
	}
	.result {
		display: flex;
		flex-wrap: wrap;
		gap: 2px 10px;
		font-size: 14px;
		line-height: 1.5;
	}
	dt {
		color: var(--color-text-muted);
	}
	dt::after {
		content: ':';
	}
	dd {
		margin: 0;
		font-weight: 600;
		color: var(--color-text);
		font-variant-numeric: tabular-nums;
	}
	.tags {
		list-style: none;
		margin: 2px 0 0;
		padding: 0;
		display: flex;
		flex-wrap: wrap;
		gap: 6px;
	}
	.subsection {
		margin-top: 8px;
		padding-top: 20px;
		border-top: 0.5px solid var(--color-border);
		display: flex;
		flex-direction: column;
		gap: 14px;
	}
	h4 {
		margin: 0;
		font-size: 15px;
		font-weight: 600;
	}
	@media (max-width: 640px) {
		.case-card {
			padding: 22px 20px;
		}
	}
</style>
