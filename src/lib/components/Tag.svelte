<script lang="ts">
	let { label }: { label: string } = $props();
</script>

<span class="tag">{label}</span>

<style>
	.tag {
		display: inline-flex;
		align-items: center;
		padding: 3px 9px;
		border-radius: 20px;
		background: var(--color-tag-bg);
		color: var(--color-text-muted);
		font-size: 12px;
		line-height: 1;
	}
</style>
