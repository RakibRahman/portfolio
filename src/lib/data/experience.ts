export type ExperienceEntry = {
	company: string;
	title: string;
	dates: string;
	location: string;
	description: string;
	tags: string[];
};

export const experience: ExperienceEntry[] = [
	{
		company: 'IdeaScale',
		title: 'Software Engineer',
		dates: 'February 2024 – Present',
		location: 'Dhaka, Bangladesh',
		description:
			'Owned the end-to-end development of most Reporting V2 and Outcomes features, from requirements and technical planning through implementation and delivery. Contributed to frontend architecture, backend APIs, AI integration, performance optimization, and data accuracy. Previously worked extensively on the collaborative Whiteboard platform, and contributed to the shared design system.',
		tags: ['React', 'TypeScript', 'Kotlin', 'PostgreSQL', 'LLM integration']
	},
	{
		company: 'Prolific InfoTech',
		title: 'Frontend Developer',
		dates: 'December 2021 – January 2024',
		location: 'Dhaka, Bangladesh',
		description:
			'Developed a no-code website builder, migrated an e-commerce storefront to Next.js, and built analytics dashboards for an internal ticket management system.',
		tags: ['React', 'Next.js', 'Redux Toolkit', 'Jest · RTL']
	}
];
