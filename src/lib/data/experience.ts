export type ExperienceEntry = {
	company: string;
	title: string;
	dates: string;
	location: string;
	description: string;
	links?: { label: string; url: string }[];
	tags: string[];
};

export const experience: ExperienceEntry[] = [
	{
		company: 'IdeaScale',
		title: 'Software Engineer',
		dates: 'February 2024 – Present',
		location: 'Dhaka, Bangladesh',
		description:
			'Frontend and backend work on Reporting V2, Outcomes and Whiteboard (see Selected work), across React applications and Kotlin APIs. Also contributed to the shared design system.',
		tags: ['React', 'TypeScript', 'Kotlin', 'PostgreSQL', 'LLM integration']
	},
	{
		company: 'Prolific InfoTech',
		title: 'Frontend Developer',
		dates: 'December 2021 – January 2024',
		location: 'Dhaka, Bangladesh',
		description:
			'Developed a no-code website builder at Prolific Cloud, migrated the Gift Your Town storefront to Next.js, and built analytics dashboards for an internal ticket management system.',
		links: [{ label: 'Gift Your Town', url: 'https://giftyourtown.com' }],
		tags: ['React', 'Next.js', 'Redux Toolkit', 'Jest · RTL']
	}
];
