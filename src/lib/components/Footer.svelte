<script lang="ts">
	import { identity } from '$lib/data/identity';

	const year = new Date().getFullYear();
</script>

<footer class="site-footer">
	<div class="inner container">
		<span class="copy">© {year} {identity.name} · {identity.location}</span>
		<nav class="links" aria-label="Footer navigation">
			<a href={identity.github} target="_blank" rel="noreferrer">GitHub</a>
			<a href={identity.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
			<a href={identity.devto} target="_blank" rel="noreferrer">Dev.to</a>
			<a href={identity.codewars} target="_blank" rel="noreferrer">Codewars</a>
		</nav>
	</div>
</footer>

<style>
	.site-footer {
		border-top: 0.5px solid var(--color-border);
	}
	.inner {
		display: flex;
		align-items: center;
		justify-content: space-between;
		flex-wrap: wrap;
		gap: 1rem;
		padding-top: 22px;
		padding-bottom: 22px;
	}
	.copy {
		font-size: 12px;
		color: var(--color-text-subtle);
	}
	.links {
		display: flex;
		gap: 14px;
	}
	.links a {
		font-size: 12px;
		color: var(--color-text-muted);
		text-decoration: none;
		transition: color var(--transition);
	}
	.links a:hover {
		color: var(--color-text);
	}
</style>
