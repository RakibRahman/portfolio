<script lang="ts">
	const navItems = [
		{ label: 'Work', href: '#work' },
		{ label: 'Experience', href: '#experience' },
		{ label: 'Projects', href: '#projects' },
		{ label: 'Skills', href: '#skills' }
	];
</script>

<header class="site-header">
	<div class="inner container">
		<a class="brand" href="#top" aria-label="Back to top">
			<img class="brand-icon" src="/rakib-lettermark.svg" alt="" width="26" height="26" />
			<span class="brand-name">Rakibur Rahman</span>
		</a>
		<nav class="nav" aria-label="Primary navigation">
			{#each navItems as item}
				<a href={item.href}>{item.label}</a>
			{/each}
			<a class="cta" href="#contact">Contact</a>
		</nav>
	</div>
</header>

<style>
	.site-header {
		position: sticky;
		top: 0;
		z-index: 20;
		background: rgba(248, 247, 244, 0.92);
		border-bottom: 0.5px solid var(--color-border);
	}
	.inner {
		height: 56px;
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 1.5rem;
	}
	.brand {
		display: flex;
		align-items: center;
		gap: 9px;
		text-decoration: none;
		color: var(--color-text);
		flex-shrink: 0;
	}
	.brand-icon {
		display: block;
		width: 26px;
		height: 26px;
		flex-shrink: 0;
	}
	.brand-name {
		font-size: 15px;
		font-weight: 600;
		letter-spacing: -0.01em;
	}
	.nav {
		display: flex;
		align-items: center;
		gap: 4px;
	}
	.nav a {
		padding: 6px 10px;
		border-radius: 6px;
		font-size: 13px;
		font-weight: 500;
		color: var(--color-text-muted);
		text-decoration: none;
		transition: background var(--transition), color var(--transition);
	}
	.nav a:hover,
	.nav a:focus-visible {
		background: var(--color-bg-tertiary);
		color: var(--color-text);
	}
	.cta {
		margin-left: 8px;
		padding: 7px 13px !important;
		border-radius: 8px !important;
		background: var(--color-accent) !important;
		color: #fff !important;
		font-weight: 500;
	}
	.cta:hover,
	.cta:focus-visible {
		background: var(--color-accent) !important;
		opacity: 0.88;
		color: #fff !important;
	}
	@media (max-width: 640px) {
		.brand-name {
			display: none;
		}
		.nav a:not(.cta) {
			font-size: 12px;
			padding: 5px 7px;
		}
	}
	@media (max-width: 480px) {
		.nav a:not(.cta) {
			display: none;
		}
	}
</style>
