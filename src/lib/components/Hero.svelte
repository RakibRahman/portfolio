<script lang="ts">
	import { identity } from '$lib/data/identity';
	import {
		IconMail,
		IconBrandGithub,
		IconBrandLinkedin,
		IconArrowDown,
		IconDownload,
		IconPointFilled,
		IconMapPin
	} from '@tabler/icons-svelte';
</script>

<section class="hero">
	<div class="text-wrap">
		<span class="availability">
			<IconPointFilled size={13} />
			Open to new work
		</span>
		<div class="heading">
			<h1>{identity.name}</h1>
			<p class="role">{identity.role}</p>
		</div>
		<p class="summary">
			I build data-intensive web applications with React and TypeScript. Over the past five
			years, I've worked on analytics platforms, collaborative applications and AI-powered
			workflows, contributing across frontend and backend.
		</p>
		<p class="location">
			<IconMapPin size={15} aria-hidden="true" />
			{identity.location} · Open to remote roles
		</p>
		<div class="primary-actions">
			<a href="#work" class="link-filled">
				<IconArrowDown size={15} />
				View work
			</a>
			<a href={identity.resume} download="Rakibur_Rahman_Talukder_CV.pdf" class="link-outlined">
				<IconDownload size={15} />
				Download CV
			</a>
		</div>
		<ul class="profile-links" aria-label="Contact and profiles">
			<li>
				<a href={`mailto:${identity.email}`}>
					<IconMail size={15} aria-hidden="true" />
					Email
				</a>
			</li>
			<li>
				<a href={identity.github} target="_blank" rel="noreferrer">
					<IconBrandGithub size={15} aria-hidden="true" />
					GitHub
				</a>
			</li>
			<li>
				<a href={identity.linkedin} target="_blank" rel="noreferrer">
					<IconBrandLinkedin size={15} aria-hidden="true" />
					LinkedIn
				</a>
			</li>
		</ul>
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
	.heading {
		display: flex;
		flex-direction: column;
		gap: 6px;
	}
	.role {
		margin: 0;
		font-size: 18px;
		font-weight: 500;
		color: var(--color-accent);
	}
	.summary {
		margin: 0;
		font-size: 18px;
		line-height: 1.55;
		color: var(--color-text-muted);
		max-width: 56ch;
		text-wrap: pretty;
	}
	.location {
		margin: -6px 0 0;
		display: inline-flex;
		align-items: center;
		gap: 6px;
		font-size: 14px;
		color: var(--color-text-subtle);
	}
	.primary-actions {
		display: flex;
		flex-wrap: wrap;
		gap: 8px;
		padding-top: 4px;
	}
	.profile-links {
		list-style: none;
		margin: -4px 0 0;
		padding: 0;
		display: flex;
		flex-wrap: wrap;
		gap: 4px 18px;
	}
	.profile-links a {
		display: inline-flex;
		align-items: center;
		gap: 6px;
		padding: 4px 0;
		font-size: 13px;
		font-weight: 500;
		color: var(--color-text-muted);
		text-decoration: none;
		transition: color var(--transition);
	}
	.profile-links a:hover {
		color: var(--color-accent);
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
