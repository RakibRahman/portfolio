<script lang="ts">
	import Nav from '$lib/components/Nav.svelte';
	import Hero from '$lib/components/Hero.svelte';
	import Section from '$lib/components/Section.svelte';
	import RoleRow from '$lib/components/RoleRow.svelte';
	import CaseCard from '$lib/components/CaseCard.svelte';
	import SkillGroup from '$lib/components/SkillGroup.svelte';
	import LinkCard from '$lib/components/LinkCard.svelte';
	import Footer from '$lib/components/Footer.svelte';
	import { IconMail, IconBrandLinkedin, IconBrandGithub } from '@tabler/icons-svelte';
	import { experience } from '$lib/data/experience';
	import { work, earlierWork } from '$lib/data/work';
	import { skills } from '$lib/data/skills';
	import { practiceLinks } from '$lib/data/links';
	import { identity } from '$lib/data/identity';
</script>

<Nav />

<main id="top">
	<div class="container">
		<Hero />

		<Section id="experience" title="Experience" subtitle="2021 — present">
			{#each experience as item}
				<RoleRow {item} />
			{/each}
		</Section>

		<Section id="work" title="Selected work" subtitle="What I built and the impact it had">
			<div class="case-grid">
				{#each work as item}
					<CaseCard {item} />
				{/each}
			</div>

			<div class="earlier-work">
				<h3>Earlier work</h3>
				<ul>
					{#each earlierWork as item}
						<li>
							<div class="earlier-head">
								<span class="earlier-title">
									{#if item.link}
										<a href={item.link} target="_blank" rel="noreferrer">{item.title}</a>
									{:else}
										{item.title}
									{/if}
								</span>
								<span class="earlier-subtitle">{item.subtitle}</span>
							</div>
							<p>{item.description}</p>
						</li>
					{/each}
				</ul>
			</div>
		</Section>

		<Section id="skills" title="Technical skills">
			<div class="skills-grid">
				{#each skills as group}
					<SkillGroup {group} />
				{/each}
			</div>
		</Section>

		<Section id="projects" title="Projects &amp; writing">
			<div class="link-grid">
				{#each practiceLinks as link}
					<LinkCard {link} />
				{/each}
			</div>
		</Section>

		<section class="contact-section" aria-labelledby="contact-heading">
			<div class="contact-inner">
				<div class="contact-text">
					<h2 id="contact-heading">Contact</h2>
					<p>
						Open to software engineering roles in frontend, full-stack, and AI-enabled product
						development.
					</p>
				</div>
				<div class="contact-actions">
					<a href={`mailto:${identity.email}`} class="btn-filled">
						<IconMail size={15} />
						Email
					</a>
					<a href={identity.linkedin} target="_blank" rel="noreferrer" class="btn-outlined">
						<IconBrandLinkedin size={15} />
						LinkedIn
					</a>
					<a href={identity.github} target="_blank" rel="noreferrer" class="btn-outlined">
						<IconBrandGithub size={15} />
						GitHub
					</a>
				</div>
			</div>
		</section>
	</div>
</main>

<Footer />

<style>
	main {
		min-height: 100vh;
	}
	.case-grid {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 14px;
	}
	.skills-grid {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
		gap: 14px;
	}
	.link-grid {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 14px;
	}
	.earlier-work {
		margin-top: 28px;
	}
	.earlier-work h3 {
		margin: 0 0 4px;
		font-size: 15px;
		font-weight: 600;
	}
	.earlier-work ul {
		list-style: none;
		margin: 0;
		padding: 0;
	}
	.earlier-work li {
		display: grid;
		grid-template-columns: 240px minmax(0, 1fr);
		gap: 24px;
		padding: 14px 0;
		border-bottom: 0.5px solid var(--color-border);
	}
	.earlier-work li:last-child {
		border-bottom: none;
	}
	.earlier-head {
		display: flex;
		flex-direction: column;
		gap: 2px;
	}
	.earlier-title {
		font-size: 13px;
		font-weight: 600;
	}
	.earlier-title a {
		color: var(--color-accent);
		text-decoration: none;
	}
	.earlier-subtitle {
		font-size: 12px;
		color: var(--color-text-subtle);
	}
	.earlier-work p {
		margin: 0;
		font-size: 13px;
		line-height: 1.65;
		color: var(--color-text-muted);
	}
	.contact-section {
		padding-bottom: 96px;
	}
	.contact-inner {
		background: var(--color-surface);
		border: 0.5px solid var(--color-border);
		border-radius: var(--radius-card);
		padding: 36px 40px;
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 32px;
		flex-wrap: wrap;
	}
	.contact-text {
		display: flex;
		flex-direction: column;
		gap: 8px;
	}
	.contact-text h2 {
		margin: 0;
		font-size: 22px;
		font-weight: 600;
		letter-spacing: -0.01em;
	}
	.contact-text p {
		margin: 0;
		font-size: 14px;
		line-height: 1.6;
		color: var(--color-text-muted);
		max-width: 52ch;
	}
	.contact-actions {
		display: flex;
		flex-wrap: wrap;
		gap: 8px;
		flex-shrink: 0;
	}
	.btn-filled,
	.btn-outlined {
		display: inline-flex;
		align-items: center;
		gap: 6px;
		padding: 9px 15px;
		border-radius: 8px;
		font-size: 13px;
		font-weight: 500;
		text-decoration: none;
		min-height: 44px;
		transition: opacity var(--transition), background var(--transition);
	}
	.btn-filled {
		background: var(--color-accent);
		color: #fff;
	}
	.btn-filled:hover {
		opacity: 0.9;
	}
	.btn-outlined {
		border: 0.5px solid rgba(0, 0, 0, 0.18);
		color: var(--color-text);
	}
	.btn-outlined:hover {
		background: var(--color-bg-tertiary);
	}
	@media (max-width: 1024px) {
		.case-grid,
		.link-grid {
			grid-template-columns: 1fr;
		}
	}
	@media (max-width: 768px) {
		.earlier-work li {
			grid-template-columns: 1fr;
			gap: 6px;
		}
		.contact-inner {
			padding: 24px;
			flex-direction: column;
			align-items: flex-start;
		}
	}
</style>
