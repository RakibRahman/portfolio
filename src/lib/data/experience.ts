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
		dates: 'Feb 2024 — Present',
		location: 'Dhaka, Bangladesh',
		description:
			'I work across product, frontend architecture, and implementation to ship reliable collaboration experiences at scale, with a focus on performance and accessible UI patterns.',
		tags: ['React', 'TypeScript', 'UX', 'Performance', 'Accessibility']
	},
	{
		company: 'Prolific InfoTech',
		title: 'Front-end Developer',
		dates: 'Dec 2021 — Jan 2024',
		location: 'Dhaka, Bangladesh',
		description:
			'Built customer-facing application interfaces, contributed to no-code product workflows, and improved the developer experience for dashboard-heavy systems and configurable UI features.',
		tags: ['React', 'Redux', 'REST', 'Components', 'UI Systems']
	}
];
