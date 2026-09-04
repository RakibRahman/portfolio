export type WorkCase = {
	title: string;
	context: string;
	contribution: string;
	outcome: string;
	tech: string[];
	link?: string;
};

export const work: WorkCase[] = [
	{
		title: 'IdeaScale Whiteboard',
		context: 'Collaborative product planning canvas for teams working through complex workflows and idea generation.',
		contribution:
			'Improved the frontend structure and interaction model for a large shared canvas, focusing on responsiveness, performance, and accessibility in high-frequency editing flows.',
		outcome:
			'Worked on reducing frontend overhead and improving usability while preserving collaborative interactions across dense boards and repeated state updates.',
		tech: ['React', 'TypeScript', 'Performance', 'Accessibility'],
		link: 'https://ideascale.com'
	},
	{
		title: 'Prolific Cloud',
		context: 'No-code website building product with configurable blocks and drag-and-drop composition.',
		contribution:
			'Shaped reusable UI primitives and state patterns that made rich builder interactions more predictable for both users and developers.',
		outcome:
			'Helped deliver a more maintainable builder experience with clearer component boundaries and smoother editing workflows.',
		tech: ['React', 'Redux', 'State Management', 'UI Architecture'],
		link: 'https://www.prolific.com'
	},
	{
		title: 'Gift Your Town',
		context: 'E-commerce storefront migration and storefront experience optimization for local gifting commerce.',
		contribution:
			'Contributed to replatforming the storefront experience with a stronger frontend foundation and cleaner data integrations.',
		outcome:
			'Supported the migration to a more scalable frontend stack while maintaining storefront reliability and faster iteration cycles.',
		tech: ['Next.js', 'REST', 'E-commerce', 'Frontend'],
		link: 'https://giftyourtown.com'
	},
	{
		title: 'Ticket Management System',
		context: 'Operational dashboard and internal workflow tooling for monitoring issues, service health, and reporting.',
		contribution:
			'Built dashboards and reporting surfaces using data-rich interactions, caching strategies, and tests that improved confidence for repeated workflows.',
		outcome:
			'Improved visibility into operational workflows and supported a more reliable experience for team decision-making.',
		tech: ['Charts', 'Caching', 'Testing', 'Dashboarding'],
		link: undefined
	}
];
