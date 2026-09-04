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
			'Major contributor to the Reporting app — helped build three new report types (Snapshot, Journey, and Stage History) from scratch. Also proposed and prototyped a UI revamp of the Outcomes app — cleaner navigation, search, and a less cluttered layout — and demoed it to the team. Pick up Kotlin backend work as needed.',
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
