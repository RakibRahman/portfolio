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
		location: 'Dhaka',
		description:
			'Built and shipped three new report types (Snapshot, Journey, and Stage History) in the Reporting app. Designed and shipped a UI revamp for the Outcomes app — cleaner navigation, search, and a less cluttered layout. Also handle Kotlin backend work across products.',
		tags: ['React', 'TypeScript', 'React Query', 'Vite', 'Kotlin · Micronaut']
	},
	{
		company: 'Prolific InfoTech',
		title: 'Front-end Developer',
		dates: 'Dec 2021 — Jan 2024',
		location: 'Dhaka',
		description:
			'Worked on three products: a no-code website builder, an e-commerce storefront and an internal ticket system. Also spent a good chunk of time mentoring interns on HTML, CSS and JavaScript.',
		tags: ['React', 'Next.js', 'Redux Toolkit', 'Jest · RTL']
	}
];
