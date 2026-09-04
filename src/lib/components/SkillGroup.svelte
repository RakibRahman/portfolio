<script lang="ts">
	import type { SkillGroup as SkillGroupData } from '$lib/data/skills';
	import Tag from '$lib/components/Tag.svelte';

	let { group }: { group: SkillGroupData } = $props();
</script>

<div class="skill-card">
	<span class="group-label">{group.label}</span>
	<div class="tags">
		{#each group.items as item}
			<Tag label={item} />
		{/each}
	</div>
</div>

<style>
	.skill-card {
		background: var(--color-surface);
		border: 0.5px solid var(--color-border);
		border-radius: var(--radius-card);
		padding: 20px 22px;
		display: flex;
		flex-direction: column;
		gap: 12px;
	}
	.group-label {
		font-size: 13px;
		font-weight: 600;
	}
	.tags {
		display: flex;
		flex-wrap: wrap;
		gap: 6px;
	}
</style>
