<script lang="ts">
	import Tag from '$lib/components/Tag.svelte';
	import type { ExperienceEntry } from '$lib/data/experience';

	let { item }: { item: ExperienceEntry } = $props();
</script>

<article class="role-row">
	<div class="meta">
		<span class="company">{item.company}</span>
		<span class="date">{item.dates}</span>
		<span class="location">{item.location}</span>
	</div>
	<div class="details">
		<span class="title">{item.title}</span>
		<p>{item.description}</p>
		<div class="tags">
			{#each item.tags as tag}
				<Tag label={tag} />
			{/each}
		</div>
	</div>
</article>

<style>
	.role-row {
		display: grid;
		grid-template-columns: 180px minmax(0, 1fr);
		gap: 32px;
		padding: 26px 0;
		border-bottom: 0.5px solid var(--color-border);
	}
	.role-row:last-child {
		border-bottom: none;
	}
	.meta {
		display: flex;
		flex-direction: column;
		gap: 4px;
	}
	.company {
		font-size: 14px;
		font-weight: 600;
	}
	.date,
	.location {
		font-size: 12px;
		color: var(--color-text-subtle);
	}
	.details {
		display: flex;
		flex-direction: column;
		gap: 12px;
	}
	.title {
		font-size: 15px;
		font-weight: 500;
	}
	.details p {
		margin: 0;
		font-size: 14px;
		line-height: 1.6;
		color: var(--color-text-muted);
		max-width: 62ch;
		text-wrap: pretty;
	}
	.tags {
		display: flex;
		flex-wrap: wrap;
		gap: 6px;
	}
	@media (max-width: 640px) {
		.role-row {
			grid-template-columns: 1fr;
			gap: 12px;
		}
	}
</style>
