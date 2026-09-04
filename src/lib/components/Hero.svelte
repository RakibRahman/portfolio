<script lang="ts">
	import { identity } from '$lib/data/identity';
	import { IconMail, IconBrandGithub, IconBrandLinkedin, IconPencil, IconPointFilled } from '@tabler/icons-svelte';
</script>

<section class="hero" id="top">
	<div class="text-wrap">
		<span class="availability">
			<IconPointFilled size={13} />
			Open to new work
		</span>
		<h1>{identity.name}</h1>
		<p class="summary">
			I'm a software engineer in Dhaka. For about five years I've been building web apps in React
			and TypeScript, mostly the kind where performance and accessibility actually matter. These days
			I write Kotlin on the server too, I'm learning Go in my own time, and Claude Code and Codex
			handle a fair bit of the grunt work.
		</p>
		<div class="profile-links">
			<a href={`mailto:${identity.email}`} class="link-filled">
				<IconMail size={15} />
				{identity.email}
			</a>
			<a href={identity.github} target="_blank" rel="noreferrer" class="link-outlined">
				<IconBrandGithub size={15} />
				GitHub
			</a>
			<a href={identity.linkedin} target="_blank" rel="noreferrer" class="link-outlined">
				<IconBrandLinkedin size={15} />
				LinkedIn
			</a>
			<a href={identity.devto} target="_blank" rel="noreferrer" class="link-outlined">
				<IconPencil size={15} />
				Writing
			</a>
		</div>
	</div>
	<div class="portrait-wrap">
		<img src="/images/portrait.jpg" alt="Portrait of Md. Rakibur Rahman Talukder" />
	</div>
</section>

<style>
	.hero {
		display: grid;
		grid-template-columns: minmax(0, 1fr) auto;
		gap: 56px;
		align-items: center;
		padding: 88px 0 72px;
	}
	.text-wrap {
		display: flex;
		flex-direction: column;
		gap: 20px;
		align-items: flex-start;
	}
	.availability {
		display: inline-flex;
		align-items: center;
		gap: 6px;
		padding: 4px 10px;
		border-radius: 20px;
		background: #e8f2ea;
		color: #1e6b3a;
		font-size: 12px;
		font-weight: 500;
	}
	.hero h1 {
		margin: 0;
		font-size: 44px;
		line-height: 1.12;
		font-weight: 600;
		letter-spacing: -0.022em;
		max-width: 15ch;
		text-wrap: pretty;
	}
	.summary {
		margin: 0;
		font-size: 18px;
		line-height: 1.55;
		color: var(--color-text-muted);
		max-width: 56ch;
		text-wrap: pretty;
	}
	.profile-links {
		display: flex;
		flex-wrap: wrap;
		gap: 8px;
		padding-top: 4px;
	}
	.link-filled,
	.link-outlined {
		display: inline-flex;
		align-items: center;
		gap: 6px;
		padding: 8px 14px;
		border-radius: 8px;
		font-size: 13px;
		font-weight: 500;
		text-decoration: none;
		transition: opacity var(--transition);
	}
	.link-filled {
		background: var(--color-accent);
		color: #fff;
	}
	.link-filled:hover {
		opacity: 0.9;
	}
	.link-outlined {
		border: 0.5px solid rgba(0, 0, 0, 0.18);
		color: var(--color-text);
	}
	.link-outlined:hover {
		background: var(--color-bg-tertiary);
	}
	.portrait-wrap {
		width: 220px;
		height: 260px;
		flex-shrink: 0;
		border-radius: 12px;
		overflow: hidden;
	}
	.portrait-wrap img {
		display: block;
		width: 100%;
		height: 100%;
		object-fit: cover;
	}
	@media (max-width: 768px) {
		.hero {
			grid-template-columns: 1fr;
			gap: 2rem;
			padding: 48px 0 48px;
		}
		.portrait-wrap {
			width: 160px;
			height: 190px;
		}
		.hero h1 {
			font-size: 36px;
		}
		.summary {
			font-size: 16px;
		}
	}
	@media (max-width: 480px) {
		.hero h1 {
			font-size: 32px;
		}
	}
</style>
